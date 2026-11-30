#!/usr/bin/env bash
# =====================================================================
# AUDITORÍA FUNCIONAL SCM - Portal de Investigación UNMSM
# Bendix & Ekman: "check the list of acceptance tests against the list
# of requirements we claim have been implemented in this release".
#  1) Cada historia del alcance (release/RELEASE_SCOPE.txt) debe tener
#     al menos un escenario de aceptación etiquetado @<ID> en features/.
#  2) La suite de aceptación completa debe pasar (reporte JUnit).
# =====================================================================
set -uo pipefail
VERSION="${1:-v1.0.0}"
SCOPE="release/RELEASE_SCOPE.txt"
mkdir -p reports
echo "=================================================="
echo " AUDITORIA FUNCIONAL SCM - PORTAL INVESTIGACION UNMSM"
echo " Version: ${VERSION} | Commit: $(git rev-parse --short HEAD)"
echo "=================================================="
faltantes=0
while IFS='|' read -r id desc; do
  id=$(echo "$id" | xargs); [[ -z "$id" || "$id" == \#* ]] && continue
  if grep -rqE "@${id}([[:space:]]|$)" features/; then
    printf '  [OK]    %-12s cubierta por prueba de aceptación\n' "$id"
  else
    printf '  [FALTA] %-12s SIN prueba de aceptación\n' "$id"; faltantes=$((faltantes+1))
  fi
done < "$SCOPE"
(( faltantes > 0 )) && { echo "AUDITORIA FUNCIONAL: RECHAZADA ($faltantes historias sin cobertura)"; exit 1; }
echo "[2/2] Ejecutando suite de aceptación (reports/acceptance_audit.xml)..."
if npx cucumber-js features/**/*.feature --format progress --format "junit:reports/acceptance_audit.xml"; then
  tests=$(grep -o 'tests="[0-9]*"' reports/acceptance_audit.xml | head -1)
  fails=$(grep -o 'failures="[0-9]*"' reports/acceptance_audit.xml | head -1)
  echo "Reporte JUnit: ${tests} ${fails}"
  echo "AUDITORIA FUNCIONAL: APROBADA"
else
  echo "AUDITORIA FUNCIONAL: RECHAZADA (pruebas de aceptación en rojo)"; exit 1
fi
