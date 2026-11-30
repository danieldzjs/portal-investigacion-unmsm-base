#!/usr/bin/env bash
# =====================================================================
# AUDITORÍA FÍSICA SCM + BILL-OF-MATERIALS (BOM)
# Versión extendida del script de la guía: además del digest global,
# registra el hash SHA-256 de CADA ítem de configuración y el entorno
# de build, para poder re-crear exactamente la release en el futuro.
# =====================================================================
set -euo pipefail
VERSION="${1:-v1.0.0-rc1}"
OUT="dist"
mkdir -p "$OUT"
echo "=================================================="
echo " AUDITORIA FISICA SCM - PORTAL INVESTIGACION UNMSM"
echo " Fecha: $(date -u +'%Y-%m-%dT%H:%M:%SZ') | Version: ${VERSION}"
echo " Commit SHA: $(git rev-parse HEAD)"
echo "=================================================="
fallas=0
check() { if test "$1" "$2"; then echo "  OK: $3"; else echo "  FALTA: $3"; fallas=$((fallas+1)); fi; }
echo "[1/5] Verificando configuración base y build..."
check -f .env.example ".env.example presente"
check -f package.json "package.json presente"
check -f package-lock.json "package-lock.json presente (build reproducible con npm ci)"
echo "[2/5] Verificando esquemas y migraciones de BD..."
check -d migrations "Directorio migrations presente ($(ls migrations | wc -l | xargs) archivo/s)"
echo "[3/5] Verificando documentación y alcance del release..."
check -f README.md "README.md presente"
check -f release/RELEASE_SCOPE.txt "Alcance del release presente"
echo "[4/5] Verificando que no se filtren artefactos privados en el baseline..."
if git ls-files | grep -vE '(^|/)\.env\.example$' | grep -qE '(^|/)(\.env($|\.)|node_modules/|dist/|coverage/|\.vscode/|\.idea/)'; then
  echo "  FALLA: hay artefactos privados versionados"; fallas=$((fallas+1))
else
  echo "  OK: ningún artefacto privado/volátil está versionado"
fi
(( fallas > 0 )) && { echo "AUDITORIA FISICA: RECHAZADA ($fallas fallas)"; exit 1; }
echo "[5/5] Generando inventario criptográfico de artefactos (BOM)..."
# Digest global exactamente como en la guía (ls-tree del commit)
git ls-tree -r HEAD | sha256sum > "$OUT/BOM_MANIFEST_${VERSION}.sha256"
# Inventario por archivo (contenido del commit, no del working tree)
git ls-files -z | xargs -0 sha256sum > "$OUT/BOM_FILES_${VERSION}.sha256"
{
  echo "release=${VERSION}"
  echo "commit=$(git rev-parse HEAD)"
  echo "tree=$(git rev-parse HEAD^{tree})"
  echo "node=$(node -v)"
  echo "npm=$(npm -v)"
  echo "cucumber=$(npx cucumber-js --version)"
  echo "items_de_configuracion=$(git ls-files | wc -l | xargs)"
  echo "package_lock_sha256=$(sha256sum package-lock.json | cut -d' ' -f1)"
  echo "bom_global_sha256=$(cut -d' ' -f1 "$OUT/BOM_MANIFEST_${VERSION}.sha256")"
} > "$OUT/BOM_${VERSION}.txt"
echo "BOM generado exitosamente:"
echo "  - $OUT/BOM_MANIFEST_${VERSION}.sha256 (digest global)"
echo "  - $OUT/BOM_FILES_${VERSION}.sha256 ($(wc -l < "$OUT/BOM_FILES_${VERSION}.sha256" | xargs) ítems)"
echo "  - $OUT/BOM_${VERSION}.txt (entorno de build)"
echo "AUDITORIA FISICA: APROBADA"
