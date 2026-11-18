# Reference analysis — softonoma-v2

> Phase 4 output. Read-only analysis of `D:\Projects\softonoma-v2` (GitHub `sabi-hawk/softonoma-v2`).
> Contract Powers follows this repo's **architecture, versions and conventions** — never its branding, content, or secrets.
> Analysed: 2026-11-18. No `.env*` value files were opened.

## 1. Versions to match

| Package | Version |
|---|---|
| next | **16.2.4** (exact) |
| react / react-dom | **19.2.4** (exact) |
| typescript | ^5 (5.9.3) |
| tailwindcss + @tailwindcss/postcss | ^4 (4.2.4) |
| eslint / eslint-config-next | ^9 / 16.2.4 |
| next-sanity | ^12.4.2 |
| @sanity/client | ^7.8.0 |
| @sanity/image-url | ^1.1.0 |
| @portabletext/react / types | ^3.1.0 / ^2.0.15 |
| clsx / tailwind-merge | ^2.1.1 / ^3.6.0 |
| zod | ^3.24.1 |
| nodemailer | ^8.0.10 |
| swiper | ^12.1.4 (carousels) |
| dev: tsx, dotenv, playwright, @types/* | ^4.19 / ^16.4 / ^1.61 |

**Studio workspace** (`sanity/`): `sanity ^5.23.0`, `@sanity/vision ^5.23.0`, `@sanity/color-input ^6.0.7`, `styled-components ^6.1.15`.

- Package manager: **npm**, `package-lock.json`, **npm workspaces** (`"workspaces": ["sanity"]`).
- Node version not pinned (types suggest Node 20+). → We will pin `engines.node` / `.nvmrc` (open item).
- Not used: animation libs, form libs, icon packages, UI kits, Prettier.

## 2. Scripts
- `dev`, `build`, `start`, `lint` (`eslint components lib app`)
- `studio` → `npm run dev -w <studio-workspace>` (`sanity dev` on :3333)
- Seed/migrate scripts via `tsx scripts/*.ts` (`:dev` variants target a `development` dataset)
- Quality gate: `npx tsc --noEmit` + `npm run lint` + `npm run build`

## 3. Folder structure
```
app/            routes, globals.css, sitemap.ts, robots.ts, api/ (contact, newsletter, revalidate…)
components/
  sections/     one component per CMS section + section-renderer.tsx (exhaustive switch)
  layout/       header/, footer/ (index.tsx), site-container.tsx
  pages/        page-sections.tsx
  portable-text/, seo/, ui/, providers/
constants/      route path helpers, app constants (HOME_PAGE_SLUG)
hooks/          use-media-query.ts
lib/
  sanity/       client.ts, fetch.ts, cache-tags.ts, image.ts, fetchers, queries/*.ts
  seo/          build-*-metadata.ts, site-url.ts, serialize-json-ld.ts
  email/, navigation/, utils/cn.ts
sanity/         separate Studio workspace (sanity.config.ts, sanity.cli.ts, structure.ts, schemaTypes/)
schemas/        Zod schemas for API payloads
scripts/        tsx seed/migrate scripts
types/          TS interfaces mirroring CMS schemas
public/, assets/
```

**Conventions:** kebab-case filenames · PascalCase named exports · `@/*` alias · ≤ 250 lines/file · no `any` · import order external → `@/` → relative · path helpers instead of hard-coded routes.

## 4. Routing (App Router)
- Root `app/layout.tsx`: async, fetches settings + navigation, renders `<Header>`, main, `<Footer>` inside `<AppProviders>`; `revalidate = 60`.
- `/` renders the CMS `page` with slug `HOME_PAGE_SLUG`.
- `app/[slug]/` generic CMS pages (+ `not-found.tsx`), `generateStaticParams`, `params` awaited as a Promise.
- No route groups, `loading.tsx` or `error.tsx`.
- **Sanity Studio is NOT mounted in Next** — it's a standalone workspace (`npm run studio`, `sanity deploy`).

## 5. Server/client & data fetching
- Server Components by default; `"use client"` only for interactive pieces (nav, forms, carousels, accordions, toasts).
- `lib/sanity/client.ts`: `createClient` (next-sanity), `apiVersion: "2025-05-05"`, `useCdn: true`, `null` if not configured (`isSanityConfigured()`).
- `lib/sanity/fetch.ts`: `sanityFetch<T>(query, params, { tags })` → `next: { tags }`, base tag `"sanity"` always merged.
- Queries: `groq` constants in `lib/sanity/queries/*.ts`, explicit projections (no `*`).
- Fetchers: guard on client, try/catch, fail soft (`null` / `[]`), optional Zod validation.
- Revalidation: time-based (`60`, sitemap/robots `3600`) + on-demand webhook `app/api/revalidate/route.ts` (`parseBody` + `SANITY_REVALIDATE_SECRET` → `revalidateTag` / `revalidatePath`).
- No draft mode / visual editing / live.

## 6. Sanity
- Plugins: `structureTool`, `visionTool`, `colorInput`. Singletons filtered from "new document".
- Schemas via `defineType` / `defineField` / `defineArrayMember`, registered in `schemaTypes/index.ts`.
- **Page builder:** `page.sections[]`. Adding a section = schema → `index.ts` → section members list → TS type in `types/sections.ts` → component → renderer case.
- Shared schema helpers: rich-text, entity SEO, slug field, SEO validation, preview utils.
- Images: `urlFor()` + `next/image`, `.fit("crop")`, remote pattern `cdn.sanity.io`. **Pitfall:** project `asset->, alt, hotspot, crop` in GROQ.
- Portable text components; all user-facing text fields are rich text.

## 7. Styling
- Tailwind 4 via `@tailwindcss/postcss`, no `tailwind.config`.
- `app/globals.css`: `@import "tailwindcss"`, large `:root` token block (`--color-*`, `--radius-*`, `--site-*`, `--section-padding-y*`), small `@theme inline` mapping.
- Usage: `bg-[var(--color-surface)]`, `px-[var(--site-gutter)]` — **no hard-coded colours**, semantic radius tokens.
- Fonts via `next/font/google` as CSS variables on `<html>`.
- `cn()` = `twMerge(clsx())`; `<SiteContainer>` for horizontal bounds.

## 8. SEO
- Every route: `generateMetadata()` → `lib/seo/build-*-metadata.ts` (title, description, robots, canonical, OG/Twitter; OG image from CMS 1200×630).
- Site URL: CMS `settings.siteUrl` → fallback `NEXT_PUBLIC_SITE_URL`.
- `app/sitemap.ts` (dynamic, `revalidate 3600`), `app/robots.ts`.
- JSON-LD components serialised with `<` escaping. GTM ID from CMS settings.

## 9. Lint / TS
- ESLint flat config: `eslint-config-next` core-web-vitals + typescript. No Prettier.
- `tsconfig`: `strict: true`, `moduleResolution: bundler`, `@/*` alias, excludes `sanity/` (own tsconfig).

## 10. Environment variables (names only)
Root: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_EMAIL_RECIPIENT`, `CONTACT_EMAIL_FROM_NAME`, `SANITY_API_WRITE_TOKEN`, `SANITY_REVALIDATE_SECRET`.
Studio: `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`.
`.gitignore` ignores `.env*` except `.env.example`.

→ Contract Powers gets **fresh values** (Sanity project `od3wdv7x`, dataset `production`); Softonoma secrets are never reused.

## 11. next.config & deployment
- `images.remotePatterns` → `cdn.sanity.io`; SVG allowed with strict CSP.
- Softonoma-specific `redirects()` and `proxy.ts` 410 paths — **do not copy**.
- Hosted on Vercel; Studio deployed separately.

## 12. Must NOT be copied
- All brand assets (`assets/**`, `public/logo-*`, `favicon.ico`), search-engine verification files.
- Seed content (`lib/template/**`, seed scripts' content).
- Brand strings (titles, Studio title, package names, default domain/email).
- Redirects / 410 paths, colour values and font choice in `globals.css` (reuse token *structure* only).
- Softonoma-only features: hire, cost calculator, locations, technologies, blog/case studies (unless Contract Powers needs them).
- `.mcp.json`, `AGENTS.md`, architecture guide, README, `.cursor/rules`, `.claude/knowledgebase` content.

## 13. Reusable process assets (adapt, don't copy blindly)
- `CLAUDE.md` golden rules (SEO-first, CMS-first rich text, tokens only, server-first, no `any`, ≤250 lines, Zod on inputs, exhaustive renderer).
- `.claude/rules/conventions.md` pitfalls, `add-section` skill, `block-secret-writes` hook, `.env*` read-deny in settings.

## Uncertain
- Studio hosting target (`sanity deploy` vs Vercel SPA) — inferred.
- Required Node version — not pinned.
