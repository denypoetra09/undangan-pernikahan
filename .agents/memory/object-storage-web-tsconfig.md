---
name: object-storage-web lib needs composite tsconfig
description: Fix required after copying the object-storage skill's lib/object-storage-web template into a project.
---

The `object-storage` skill's template `lib/object-storage-web/tsconfig.json`
does not set `composite: true` / `declarationMap` / `emitDeclarationOnly`.

**Why:** Once another package (the web artifact, or the root tsconfig)
adds a project reference to `lib/object-storage-web`, `tsc --build` fails
with `TS6306: Referenced project '...' must have setting "composite": true`.

**How to apply:** After copying the template, edit its `tsconfig.json` to
match the pattern used by other `lib/*` packages in the monorepo (e.g.
`lib/api-client-react/tsconfig.json`): add `composite: true`,
`declarationMap: true`, `emitDeclarationOnly: true` alongside the existing
`outDir`/`rootDir`/`jsx`/`lib` options, before running `tsc --build`.
