---
name: Netlify/AWS storage asks on Replit
description: How to handle a user asking for Netlify Blobs, S3, or other non-Replit storage on a Replit project.
---

When a user asks for "Netlify Blob storage", S3, or another platform's storage
primitive while working in a Replit project, treat it as a request for
persistent file storage, not a literal platform requirement.

**Why:** The project is hosted on Replit, not the platform the user named —
they are usually pattern-matching from a tutorial or prior project, not
making a deliberate infra choice. Replit's own Object Storage (GCS-backed,
presigned URL flow) is functionally equivalent for the common case (admin
uploads a file, it's stored and served back to users).

**How to apply:** Point this out and confirm the substitution once, then
proceed with Replit Object Storage via the `object-storage` skill. Don't
block further work waiting on the user to re-confirm if they don't respond —
proceed with the sensible substitution.
