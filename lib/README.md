# Shared library

| File | Purpose |
|------|---------|
| `bootstrap.js` | Load `.env` from repo root — `import '#lib/bootstrap.js'` |
| `paths.js` | `projectRoot`, `dataFile()` for demo side effects |

Imported via `package.json` → `"imports": { "#lib/*": "./lib/*" }`.