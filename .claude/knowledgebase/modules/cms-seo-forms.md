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
- `app/sitemap.ts` (per request, data cached 1h), `app/robots.ts`, `app/icon.svg` (brand mark),
  JSON-LD: Organization (`app/page.tsx`), FAQPage (`faq-section.tsx`), via `serialize-json-ld.ts`.

## Demo form → email
- `components/sections/demo-request-form.tsx` (client) and `app/api/demo-request/route.ts` share
  `lib/validation/demo-request.ts` (Zod). Route: 4 KB cap, 400 on bad JSON/validation, honeypot
  `website` → silent 200 (nothing sent), else `lib/email/send-demo-request-email.ts` (HTML-escaped,
  Reply-To = requester) via nodemailer (`lib/email/*`, pattern from softonoma-v2).
- Env (values never in the repo): `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`,
  `SMTP_PASSWORD`, `CONTACT_EMAIL_RECIPIENT`, `CONTACT_EMAIL_FROM_NAME`. Missing → 500 with a
  generic message in production (detail only in development logs).
- **Delivery is untested end to end** until SMTP credentials exist.
