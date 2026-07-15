---
name: Single-admin cookie auth pattern
description: Auth approach for apps with exactly one privileged admin user and no general user accounts.
---

For apps that need exactly one admin (not multiple user accounts), skip
Clerk/Replit Auth entirely. Use a signed cookie set by `cookie-parser`,
keyed off a single `ADMIN_PASSWORD` secret compared server-side, with
`SESSION_SECRET` as the cookie-signing secret.

**Why:** Clerk/Replit Auth model many users with identities; a single
shared admin password doesn't need that machinery. A `requireAdmin`
Express middleware checking `req.signedCookies` is enough, and it also
works as the auth gate for admin-only object-storage upload endpoints
(the object-storage skill's template assumes `req.isAuthenticated()`
from Replit Auth — swap in the equivalent admin-cookie check instead).

**How to apply:** Routes: `POST /admin/login` (checks password, sets
signed httpOnly cookie), `POST /admin/logout` (clears cookie), `GET
/admin/session` (reports `{ authenticated }` for frontend route guards).
