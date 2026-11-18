# Module: CMS data flow, SEO and the demo form (current truth)

## CMS (Sanity `od3wdv7x` / `production`)
- Client `lib/sanity/client.ts` uses **`useCdn: false`** (deliberate deviation from softonoma-v2):
  measured 2026-11-18 that a webhook-triggered re-render read the previous result from the API CDN
  for an already-cached query; with the live API the change shows on the first request (2/2 runs).
  Traffic stays low because Next caches every fetch (tags) and `/` is ISR (`revalidate = 60`).
- Fetchers are fail-soft (null/[] + console.error). Tags: `sanity` + per type (`cache-tags.ts`).
- Singletons with fixed ids: `settings`, `navigation`, `footer`. Home page `_id: page-home`.
- **Seed:** `npm run seed:home` (needs `SANITY_API_WRITE_TOKEN`, Editor) — `createOrReplace`, so it
  **overwrites Studio edits** to those four documents. Images de-duplicated by filename.

## On-demand revalidation
- `POST /api/revalidate` — signature via `next-sanity/webhook` `parseBody` + `SANITY_REVALIDATE_SECRET`
  (401 unsigned/forged). Plan in `lib/sanity/resolve-revalidate-plan.ts`: page → tags `page,sanity`
  + paths `/`, `/sitemap.xml`; settings/navigation/footer → layout revalidation.
- Sanity webhook (manage → API → Webhooks): URL `https://<domain>/api/revalidate`, dataset
  production, trigger on create/update/delete, filter `_type in ["page","settings","navigation","footer"]`,
  projection `{_type, "slug": slug.current}`, secret = the Vercel `SANITY_REVALIDATE_SECRET`.

## SEO
- `lib/seo/site-url.ts`: origin = Settings → Site URL › `NEXT_PUBLIC_SITE_URL` › Vercel production
  domain; **localhost is ignored on Vercel**. Previews/local builds are `noindex` and robots
  `Disallow: /`.
- `lib/seo/build-page-metadata.ts`: title (absolute, from `seo.metaTitle`), description, canonical
  (home slug → `/`), OG/Twitter (share image = `seo.ogImage` › hero photo, 1200×630).
- `app/sitemap.ts` (ISR: hourly + `revalidatePath("/sitemap.xml")` from the webhook — do not add
  `connection()`, it made every crawler hit query Sanity live), `app/robots.ts`, `app/icon.svg` (brand mark),
  JSON-LD: Organization (`app/page.tsx`), FAQPage (`faq-section.tsx`), via `serialize-json-ld.ts`.

## Demo form → email
- `components/sections/demo-request-form.tsx` (client) and `app/api/demo-request/route.ts` share
  `lib/validation/demo-request.ts` (Zod). Route: 4 KB cap in bytes, enforced before reading
  (Content-Length over the cap refused; chunked bodies read only up to it → 413), 400 on bad JSON/validation, honeypot
  `website` → silent 200 (nothing sent), else `lib/email/send-demo-request-email.ts` (HTML-escaped,
  Reply-To = requester) via nodemailer (`lib/email/*`, pattern from softonoma-v2).
- Env (values never in the repo): `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`,
  `SMTP_PASSWORD`, `CONTACT_EMAIL_RECIPIENT`, `CONTACT_EMAIL_FROM_NAME`. Missing → 500 with a
  generic message in production (detail only in development logs).
- **Delivery is untested end to end** until SMTP credentials exist.
- No rate limit in code: add a Vercel WAF rate-limit rule on `/api/demo-request` at launch
  (docs/SETUP.md §6). Never send a *valid* test request locally if `.env.local` has SMTP values —
  it emails the real recipient.

## Security (T24, 2026-11-19)
- `next` 16.4.6 (16.2.4 had critical audit advisories). Re-run `npm audit --omit=dev` before releases;
  remaining items are Sanity CLI tooling (not runtime), nodemailer `raw`/`resolveContent` (unused
  features) and zod collections (no arrays in the schema) — upgrades tracked in CARRY-OVER.
- `next.config.ts` sends on every route: CSP (`frame-ancestors 'none'; base-uri 'self'; object-src
  'none'; form-action 'self'; frame-src` youtube-nocookie, player.vimeo, vercel.live), X-Frame-Options
  DENY, nosniff, Referrer-Policy, Permissions-Policy; `poweredByHeader: false`. **Adding a new embed or
  third-party frame (e.g. a booking widget, GTM preview) needs its origin in `frame-src`.** No
  `script-src` yet (would need nonces).
- Images: `remotePatterns` only `cdn.sanity.io/images/<projectId>/**`; `dangerouslyAllowSVG` off — every
  SVG renders `unoptimized` (static .svg imports automatically; CMS logos explicitly via `logoUrl`).
- Studio link fields (nav, footer, CTAs, header CTA, login) validate `shared/link-validation.ts`:
  `/path`, `#anchor`, `http(s)://`, `mailto:`, `tel:` only.
- Sanity code stays server-side: `lib/sanity/image.ts` builds URLs from the public env only (never
  imports `./client`), and the client `Header` gets plain props from `app/layout.tsx`.
