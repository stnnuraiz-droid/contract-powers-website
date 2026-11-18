# Security Rules — Contract Power

Enforced by `.claude/hooks/block-secret-writes.mjs` and the `security-reviewer` agent.

## Secrets & credentials
- Never read/write/print/commit `.env` / `.env.*` (only `.env.example`), `*.pem`, `*.key`, or credential
  docs. Config comes from env vars. Server-only secrets: `SMTP_*`, `SANITY_API_WRITE_TOKEN`,
  `SANITY_REVALIDATE_SECRET` — API routes and seed scripts only, never in client components or
  `NEXT_PUBLIC_*`.
- Never reuse Softonoma values; Contract Power has its own Sanity project (`od3wdv7x`) and fresh secrets.

## Auth & access control
- Public marketing site: no user auth. The attack surface is the API routes.
- `POST /api/demo-request` (and any future form route): rate-limit-friendly design, no echo of internal
  errors, no header injection into email (sanitize name/subject fields).
- `POST /api/revalidate`: only with a valid `SANITY_REVALIDATE_SECRET` signature via
  `parseBody` from `next-sanity/webhook`; never a bare unauthenticated revalidate.

## Input & data
- Validate every request body with Zod in `schemas/` at the boundary; reject, don't coerce.
- No PII in logs or screenshots; form submissions are forwarded by email, never persisted in the repo.
- Sanity write token is used only by `scripts/` (CLI) — never imported by `app/`.

## Review gate
Before push, the `security-reviewer` agent scans the diff for secret leakage, missing webhook
verification, unvalidated input, and email-injection vectors. Fix blockers first.
