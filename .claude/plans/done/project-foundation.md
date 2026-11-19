# Plan: project-foundation

**Branch/worktree:** `feature/project-foundation` · port 3604
**Status:** done (code complete, awaiting push + PR + deploy) · 2026-11-18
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
3. ✅ Design tokens from Figma dark frame `82:134` (T3).
4. ✅ Sanity base: libs, schemas, section registry + exhaustive renderer, typed fail-soft fetchers (T4).
5. ✅ Layout shell: Header + Footer from CMS (T5); seed script (T6).
6. ✅ (scope grew per the owner brief) All 11 homepage sections T7–T16, SEO + revalidate T17, QA T18.
   Detail: `knowledgebase/modules/homepage-sections.md`, `modules/cms-seo-forms.md`.

## Decisions (recorded)
- Dark "Secundo" scheme is the build target (owner brief); section variants = the ones inside frame
  `82:134`; responsive = engineering judgement, browser-verified (no mobile designs).
- Sanity project `od3wdv7x` under the stn account for now (lead's Slack call, 2026-11-18); company
  migration post-handover.
- No unit-test runner (matches reference); gate + browser verification.
- `softonoma-seo` is the only extra pack.

## Remaining (not code)
Push once → PR (squash-merge: e1d47d0 carries untracked-later Studio cache) → Vercel import + env +
Sanity CORS/webhook. Open follow-ups: `plans/CARRY-OVER.md`.

## Verification
Gate green per commit; production build verified at 1440/768/390 (see change log 2026-11-18 20:41).
