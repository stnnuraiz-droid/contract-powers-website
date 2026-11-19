# Module: site-foundation (current truth)

## What exists
- **Stack**: Next 16.2.4 · React 19.2.4 · TS strict · Tailwind 4 (`@tailwindcss/postcss`, no
  tailwind.config) · Sanity 5 Studio as npm workspace `sanity/` · npm + `package-lock.json`.
- **Configs**: `tsconfig.json` (strict, `@/*` → `./*`, excludes `sanity/`), `eslint.config.mjs`
  (flat, next core-web-vitals + ts), `next.config.ts` (images: `cdn.sanity.io`, SVG with strict CSP),
  `postcss.config.mjs`.
- **Tokens**: `app/globals.css` — measured from Figma dark frame 82:134 (`--color-*`, `--radius-*`,
  `--site-max-width` 1440 (box incl. gutters → 1248 content), `--site-gutter` 24→96@lg, `--section-padding-y*`), `.section-padding*`
  utilities, `@custom-variant dark`, type scale (`.text-display-xl/lg/ml/md`, `.text-card-title`, `.text-stat`,
  `.text-eyebrow`). `@source not` excludes `.claude/` and `docs/` from Tailwind scanning (prose class
  names once broke the CSS build). Fonts: Michroma/Archivo/Manrope stand-ins behind `--font-*-face`.
- **Components**: `components/layout/site-container.tsx` (`<SiteContainer>`); `lib/utils/cn.ts`.
- **App**: minimal `app/layout.tsx` (metadata, revalidate 60) + placeholder `app/page.tsx`;
  `constants/home-page.ts` (`HOME_PAGE_SLUG = "home"`).
- **Studio**: `sanity/sanity.config.ts` (structureTool, visionTool, colorInput; title "Contract
  Power"), `sanity.cli.ts`, empty `schemaTypes/index.ts` registry.
- **Env**: `.env.example` (all keys commented) + untracked `.env.local` (project `od3wdv7x`,
  dataset `production`, generated `SANITY_REVALIDATE_SECRET`); `sanity/.env.*` mirror the Studio pair.

## Rules that must hold
- The gate (`npx tsc --noEmit && npm run lint && npm run build`) stays green on every commit.
- `sanity/` is excluded from the root tsconfig and linted/compiled by its own.
- Dev servers run on the worktree port (`.worktree-port`), never :3000.

## Verified
2026-11-18: npm install (1388 pkgs), tsc 0 errors, lint clean, `next build` ✓ (static `/`,
`/_not-found`).
