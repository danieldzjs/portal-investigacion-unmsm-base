#!/usr/bin/env bash
# =====================================================================
# Reporte del Tracker (rol ágil) - Portal de Investigación UNMSM
# Audita que cada commit del sprint:
#   1) siga Conventional Commits  tipo(ámbito): descripción
#   2) referencie una historia [US-nn] o una tarea técnica [SCM-nn]
#   3) si es feat/fix de una historia, que esa historia tenga pruebas
#      asociadas (commit que toque tests/ o features/ con el mismo tag)
# Uso: scripts/tracker_report.sh [rango]   (por defecto: baseline-sprint1..HEAD)
# Sale con código 1 si algún commit no cumple (sirve como puerta de calidad).
# =====================================================================
set -uo pipefail

RANGO="${1:-baseline-sprint1..HEAD}"
CC_REGEX='^(feat|fix|test|refactor|chore|docs|ci|build|perf|style|merge|revert)(\([a-z0-9_-]+\))?!?: .+'
TAG_REGEX='\[(US|SCM)-[0-9]+\]'

# Historias que tienen al menos un commit que toca pruebas
declare -A HISTORIA_CON_PRUEBAS=()
while read -r sha; do
  msg=$(git log -1 --format=%s "$sha")
  tag=$(grep -oE '\[US-[0-9]+\]' <<<"$msg" | head -1 | tr -d '[]')
  [[ -z "$tag" ]] && continue
  if git show --name-only --format= "$sha" | grep -qE '^(tests|features)/'; then
    HISTORIA_CON_PRUEBAS["$tag"]=1
  fi
done < <(git rev-list "$RANGO")

printf '\n=== REPORTE DEL TRACKER | rango: %s | %s ===\n' "$RANGO" "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
printf '%-8s %-10s %-9s %-8s %-7s %s\n' "SHA" "TIPO" "REF" "PRUEBAS" "ESTADO" "MENSAJE"
printf '%.0s-' {1..100}; echo

total=0; fallos=0
while IFS=$'\t' read -r sha msg; do
  total=$((total+1))
  estado="OK"; tipo="-"; ref="-"; pruebas="n/a"
  if [[ "$msg" =~ $CC_REGEX ]]; then tipo="${BASH_REMATCH[1]}"; else estado="FALLA"; tipo="??"; fi
  ref=$(grep -oE "$TAG_REGEX" <<<"$msg" | head -1 | tr -d '[]')
  [[ -z "$ref" ]] && { ref="SIN-REF"; estado="FALLA"; }
  if [[ "$tipo" == "feat" || "$tipo" == "fix" ]] && [[ "$ref" == US-* ]]; then
    if [[ -n "${HISTORIA_CON_PRUEBAS[$ref]:-}" ]]; then pruebas="SI"; else pruebas="NO"; estado="FALLA"; fi
  fi
  [[ "$estado" == "FALLA" ]] && fallos=$((fallos+1))
  printf '%-8s %-10s %-9s %-8s %-7s %s\n' "${sha:0:7}" "$tipo" "$ref" "$pruebas" "$estado" "${msg:0:60}"
done < <(git log --reverse --format='%H%x09%s' "$RANGO")

printf '%.0s-' {1..100}; echo
printf 'Commits auditados: %d | Conformes: %d | No conformes: %d\n' "$total" "$((total-fallos))" "$fallos"
if (( fallos > 0 )); then
  echo "VEREDICTO DEL TRACKER: RECHAZADO - corregir mensajes/pruebas antes de integrar."
  exit 1
fi
echo "VEREDICTO DEL TRACKER: APROBADO - trazabilidad bidireccional completa."
