# Undangan Pernikahan (Digital Wedding Invitation)

Situs undangan pernikahan digital untuk pasangan Putra & Putri, dengan personalisasi nama tamu dan panel admin untuk mengelola seluruh isi undangan.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server
- `pnpm --filter @workspace/wedding-invitation run dev` — run the invitation web app
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL`, `ADMIN_PASSWORD`, `SESSION_SECRET`, plus object storage vars (`DEFAULT_OBJECT_STORAGE_BUCKET_ID`, `PUBLIC_OBJECT_SEARCH_PATHS`, `PRIVATE_OBJECT_DIR`)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v3` catalog — see Gotchas), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Object storage: Replit Object Storage (GCS-backed, presigned URL uploads) via `@workspace/object-storage-web` on the client
- Frontend: React + Vite, wouter routing, shadcn/ui

## Where things live

- API contract: `lib/api-spec/openapi.yaml` — source of truth, run codegen after editing
- DB schema: `lib/db/src/schema/*.ts` (wedding-config, gallery-photos, love-story-items, bank-accounts, guestbook-entries)
- API routes: `artifacts/api-server/src/routes/*.ts`
- Admin auth middleware: `artifacts/api-server/src/middlewares/adminAuth.ts`
- Public invitation + admin UI: `artifacts/wedding-invitation/src/pages/`

## Architecture decisions

- Admin auth is a single shared password (`ADMIN_PASSWORD` secret) behind a signed cookie (`cookie-parser` + `SESSION_SECRET`), not Clerk/Replit Auth — there's exactly one admin (the couple), not multiple user accounts.
- File uploads (cover photo, gallery photos, song) go through Replit Object Storage's presigned-URL flow, gated by the same admin-cookie check instead of Replit Auth.
- Guest personalization (`?to=` query param) is frontend-only — no backend endpoint needed.

## Product

- Public page (`/`): cover with personalized greeting from `?to=` query param, "Buka Undangan" button, then a full scroll experience — couple profiles, akad/resepsi details with live countdown, gallery, love story timeline, digital gift (bank accounts), and guestbook (RSVP + wishes).
- Admin panel (`/admin`, login at `/admin/login`): manage all wedding config fields, gallery photos, love story items, bank accounts, and guestbook entries; view RSVP summary.

## User preferences

- Communicate in Bahasa Indonesia, non-technical tone, no emojis.

## Gotchas

- The zod catalog here is v3, not v4 — avoid `format: uri` in OpenAPI string schemas (breaks orval codegen typecheck). See `.agents/memory/zod-v3-format-uri.md`.
- Wedding config is a singleton row (id = 1), seeded with placeholder Indonesian content — edit real details via the admin panel.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See `.agents/memory/` for durable lessons from building this project (storage substitution, admin auth pattern, tsconfig fix, zod quirk)
