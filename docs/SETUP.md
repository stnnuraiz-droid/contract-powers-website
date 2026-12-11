# SETUP — what a developer's machine needs for Contract Power

Read this before asking. **Add to it in the same change** whenever you introduce something a fresh
clone needs (an env var, a file, an account). Never write a real secret value here.

## 1. Tools
| Tool | Version | Why |
|---|---|---|
| Node.js | 20+ (not pinned upstream; matches `@types/node ^20`) | Next.js 16 / Sanity 5 |
| npm | bundled with Node | workspaces (`sanity/`) |
| Git + GitHub CLI (`gh`) | recent | repo + PRs as `stnnuraiz-droid` (SSH alias `github-stn`) |
| Claude Code + `softonoma-orchestrator` plugin | latest | the AI workflow (`.claude/settings.json` declares the marketplace and packs) |

## 2. Clone and install
```
git clone git@github-stn:stnnuraiz-droid/contract-powers-website.git
cd contract-powers-website
npm install            # installs root + sanity workspace
```
Code changes happen in a worktree: `bash <plugin>/scripts/worktree.sh new <feature>`.

## 3. Environment files
| File | Copy from | Who provides the values |
|---|---|---|
| `.env.local` | `.env.example` (every key, commented) | Sanity IDs: project `od3wdv7x` / `production`; SMTP + recipient: the lead; write token: Sanity manage → API → Tokens (Editor); revalidate secret: any long random string (same value in the Sanity webhook) |
| `sanity/.env.local` | `sanity/.env.example` | same project ID/dataset |

## 4. Accounts and access
| Service | What you need | Who grants it |
|---|---|---|
| GitHub | collaborator on `stnnuraiz-droid/contract-powers-website` | the owner |
| Sanity | member of project `od3wdv7x` (Softonoma org, stn account for now) | the owner/lead |
| Vercel | member of the project (once created) | the owner |
| Figma | view access to file `MQPM2fsJqL9F4pYTBGpCAl` | the lead (company credentials) |

## 5. Check it works
```
npm run dev -- -p $(cat .worktree-port)    # in a worktree; the port file is created by worktree.sh
npx tsc --noEmit && npm run lint && npm run build   # the gate — must be green
npm run studio                              # Sanity Studio on http://localhost:3333
```

## 6. Deploy to Vercel (production)
**Order matters:** `main` holds only docs until the feature PR is merged, so importing earlier builds
the wrong thing.
0. Push the feature branch once, open the PR, and **squash-merge** it into `main` (the branch history
   carries a since-removed Studio cache and a 14.8 MB PNG later replaced by a JPEG; squash keeps `main`
   clean). After the merge, delete the remote feature branch (GitHub offers a button) so those blobs go too.
1. vercel.com → **Add New → Project** → import `stnnuraiz-droid/contract-powers-website`.
   Framework: Next.js (auto). Root directory: repository root. Build command / output: defaults.
2. **Environment variables** (Production + Preview). Enter the values yourself in the Vercel UI;
   never paste them into chat, commits or tickets:
   | Key | Value source |
   |---|---|
   | `NEXT_PUBLIC_SANITY_PROJECT_ID` | `od3wdv7x` |
   | `NEXT_PUBLIC_SANITY_DATASET` | `production` |
   | `NEXT_PUBLIC_SITE_URL` | the production URL, e.g. `https://<project>.vercel.app` (no trailing slash; never localhost) |
   | `SANITY_REVALIDATE_SECRET` | a new random string (also used in the Sanity webhook below) |
   | `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` / `SMTP_USER` / `SMTP_PASSWORD` | the sending mailbox (from the lead) |
   | `CONTACT_EMAIL_RECIPIENT` / `CONTACT_EMAIL_FROM_NAME` | where demo requests go / sender name |
   | `AUDIT_DB_URL` / `AUDIT_DB_KEY` | the client's Lovable Cloud project URL and its public (anon) key, from the client: free audit requests are saved in its `audit_requests` table like the old site. Set both or neither (one alone makes every submission fail). Server-only: never give them a `NEXT_PUBLIC_` prefix. Leave unset to keep the form email-only. Setting them means every real submission writes a row there. |
   `SANITY_API_WRITE_TOKEN` is **not** needed on Vercel (seeding is a local script).
3. **Deploy** (production builds from `main`; later branch pushes create Preview deployments, which
   are noindex by design).
4. **Sanity CORS** (sanity.io/manage → project → API → CORS origins): add the production URL
   (no credentials needed for the public site; add `http://localhost:3333` with credentials for the
   local Studio if it is not there yet).
5. **Sanity webhook** (API → Webhooks → Create): name `vercel-revalidate`, URL
   `https://<production-domain>/api/revalidate`, dataset `production`, triggers create/update/delete,
   filter `_type in ["page","settings","navigation","footer"]`, projection
   `{_type, "slug": slug.current}`, HTTP POST, secret = the same `SANITY_REVALIDATE_SECRET`.
6. **Rate limit the demo form** (Vercel → project → Firewall → Add rule): name `demo-request-limit`,
   if *Request Path* equals `/api/demo-request` → *Rate Limit* 5 requests / 60 s per IP → action
   Deny (429). The code has a honeypot but no rate limit; this stops scripted inbox flooding.
7. **Check**: open the site, view source → canonical/og:url show the production domain;
   `/robots.txt` and `/sitemap.xml` load; `curl -I https://<domain>/` shows the security headers
   (Content-Security-Policy, X-Frame-Options DENY, no X-Powered-By); publish a small text change in
   Studio and reload twice; submit the demo form once with a real address and confirm the email
   arrives; run Lighthouse (mobile + desktop) on the production URL.
8. **Studio hosting** (optional, as softonoma-v2 does): `npx sanity login`, then
   `npm run deploy -w contract-power-studio` and choose a hostname → `https://<name>.sanity.studio`.
   Until then content is edited locally with `npm run studio` (http://localhost:3333).
