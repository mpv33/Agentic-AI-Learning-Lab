# Repository layout

One rule: **all lessons live in `modules/`**. No duplicate entrypoints at the repo root.

```text
modules/01-fundamentals … 08-mcp   ← read README, run npm script
lib/                                 ← .env + paths for every script
data/                                ← demo side effects (e.g. refunds log)
docs/                                ← you are here
```

## Why numbers `01`–`08`?

So GitHub, your file tree, and [learning-path.md](learning-path.md) tell the same story. Folder names after the number describe the skill (`03-multi-agent`).

## Shared imports

| File | Use it for |
|------|------------|
| `lib/bootstrap.js` | `import '#lib/bootstrap.js'` — loads root `.env` |
| `lib/paths.js` | `dataFile('refunds.txt')` and `projectRoot` |

Configured in `package.json` → `"imports": { "#lib/*": "./lib/*" }`.

## npm scripts

`package.json` maps `npm run module:01` … `module:08b` to one file each — see [examples.md](examples.md).

## Module README template

Every lesson README includes:

1. **What this module is**  
2. **Learn**  
3. **Outcomes**  
4. **Run** (+ **SDK** line)

Deep dives: [concepts.md](concepts.md).