---
name: zod v3 catalog breaks OpenAPI format:uri
description: orval/zod codegen failure when a project pins zod v3 but the OpenAPI spec uses string format:uri.
---

If `pnpm-workspace.yaml`'s catalog pins `zod: ^3.x`, do not use
`format: uri` on `type: string` OpenAPI schema properties.

**Why:** orval's zod generator emits `zod.url()` for `format: uri` fields,
but `zod.url()` is a Zod v4 top-level function that doesn't exist on Zod v3
— `pnpm --filter @workspace/api-spec run codegen`'s typecheck step fails
with `Property 'url' does not exist on type ... zod`.

**How to apply:** Before adding `format: uri`/`format: uri-reference` to
any OpenAPI schema in a project, check the zod version in
`pnpm-workspace.yaml`'s catalog. If it's v3, just use `type: string` with
no format, or write a plain `description` instead.
