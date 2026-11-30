# Portal de Investigación UNMSM

Proyecto base del laboratorio **SCM en entornos ágiles** (Capítulo VII, Bendix & Ekman) — Posgrado FISI UNMSM.

## Ítems de configuración (CIs) versionados

| Ruta | Contenido |
|------|-----------|
| `src/` | Código fuente (controladores, gateways, módulos de negocio) |
| `tests/unit/` | Pruebas unitarias (`node:test`) |
| `features/` | Pruebas de aceptación (Cucumber / Gherkin) |
| `migrations/` | Migraciones de base de datos |
| `scripts/` | Scripts de SCM: tracker, auditorías funcional y física |
| `release/` | Alcance contractual de cada release |
| `package.json`, `package-lock.json` | Build reproducible (`npm ci`) |
| `.env.example` | Plantilla pública de configuración |

Los artefactos privados o volátiles (`node_modules/`, `.env`, `dist/`, `coverage/`, `reports/`, `.vscode/`, `.idea/`) están excluidos en `.gitignore`.

## Uso

```bash
npm ci                      # dependencias exactas del lockfile
cp .env.example .env        # configuración local (no se versiona)
npm test                    # unitarias + aceptación
npm run test:coverage       # cobertura con umbral mínimo de 90 % en líneas
git config core.hooksPath .githooks   # activa la puerta de calidad pre-push
```

## Convención de commits

`tipo(ámbito): descripción [US-nn]` o `[SCM-nn]` para tareas técnicas. Lo audita `scripts/tracker_report.sh`.
