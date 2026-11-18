# Code Conventions — Contract Power

Next.js 16 App Router · React 19 · TS strict · Tailwind 4 · Sanity 5. Architecture detail:
`docs/reference-analysis.md` (the softonoma-v2 patterns this repo mirrors).

## Structure
- Logic in `lib/` (`lib/sanity/` client, fetch, cache-tags, image, fetchers, `queries/*.ts`;
  `lib/seo/`; `lib/email/`; `lib/utils/`). Routes and components stay thin.
- One component per CMS section in `components/sections/`, dispatched by
  `components/sections/section-renderer.tsx` — an exhaustive `switch` with a `_exhaustive: never` guard.
- kebab-case filenames; PascalCase named exports; `@/*` imports (external → `@/` → relative);
  files ≤ 250 lines; no `any`; no barrel re-exports except `layout/header` & `layout/footer` index.
- Route paths come from `constants/` helpers; never hardcode a path string twice.

## Known pitfalls (from the reference team — don't rediscover them)
- GROQ image projections must include `asset->, alt, hotspot, crop` or the hotspot is silently ignored.
- `urlFor(...).fit("crop")` for art-directed crops; `max` only when the full image must survive.
- GROQ returns `null` (not undefined) for missing fields — Zod `.optional()` misses it; use `.nullable()`.
- `params` in App Router pages is a Promise in Next 15+ — always `await params`.
- Every user-facing text field is rich text (`richTextMembers` / `inlineRichTextMembers`), not `string`,
  so editors keep control over emphasis and line breaks.

## UI
- Design tokens only (`.claude/rules/design-language.md`); `cn()` from `lib/utils/cn.ts` for class
  merging; `<SiteContainer>` for horizontal bounds; sections use `.section-padding*` utilities.
- Interactive components declare `"use client"` and stay leaf-level; data flows in from server parents.
- Every mutation (form submit) shows pending, success and error states.

## Data / content
- Sanity schemas in `sanity/schemaTypes/` (documents top-level, page-builder objects in `sections/`,
  shared helpers in `shared/`), registered in `index.ts`, built with `defineType`/`defineField`.
- Adding a section = schema → register in `index.ts` → add to section-members list → TS type in
  `types/sections.ts` → component → renderer case → seed entry (6 steps; skipping one breaks the build
  or the Studio).
- TS interfaces in `types/` mirror the schemas; queries project explicit fields, never `*`.
