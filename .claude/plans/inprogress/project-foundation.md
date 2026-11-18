# Plan: project-foundation

**Branch/worktree:** `feature/project-foundation` · port 3604
**Status:** in progress · started 2026-11-18
**Plan source:** `docs/implementation-plan.md` (Day-1 scope)

## Problem / goal
Put the repo on the reference stack and the company workflow so section work can start grounded:
scaffold (exact softonoma-v2 versions), quality gate green, `.claude/` structure, and the Sanity +
design-system base.

## Scope
1. ✅ Scaffold: package.json (Next 16.2.4 / React 19.2.4 / TS / Tailwind 4 / Sanity 5 workspace),
   configs, env templates + `.env.local`, app skeleton, `cn()`, `SiteContainer`. Gate green.
2. ✅ Onboarding: CLAUDE.md, `.claude/` (WORKFLOW, settings, rules, skills, agents, plans, KB, team),
   `docs/SETUP.md`.
3. ⬜ Design tokens from Figma dark frame `82:134` → `app/globals.css` (colors, type scale, spacing,
   radius, fonts via `next/font`).
4. ⬜ Sanity base: client/fetch/cache-tags/image libs, settings/navigation/footer/page schemas,
   shared schema helpers (rich text, SEO, slug), section registry + renderer skeleton, typed fetchers.
5. ⬜ Layout shell: Header (nav + CTA) and dark Footer from CMS content.

## Decisions (recorded)
- Dark "Secundo" scheme is the build target (owner brief); section variants = the ones inside frame
  `82:134`; responsive = engineering judgement, browser-verified (no mobile designs).
- Sanity project `od3wdv7x` under the stn account for now (lead's Slack call, 2026-11-18); company
  migration post-handover.
- No unit-test runner (matches reference); gate + browser verification.
- `softonoma-seo` is the only extra pack.

## Out of scope (separate features)
The 12 section implementations, demo-form API, SEO wiring, seeding, Vercel deploy.

## Verification
Gate green at every step; layout shell browser-verified at 1440/768/390 before this plan closes.
