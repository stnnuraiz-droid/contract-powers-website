# Contract Power — Implementation Plan & Schedule

> Phase 4 output · 2026-11-18 · Target: production-ready site (CMS + QA + Vercel) in 48–72 h.
> Companions: `reference-analysis.md` (architecture to follow) · `figma-analysis.md` (design inventory).

## 1. Decisions (locked)

| Topic | Decision | Source |
|---|---|---|
| Theme | **Dark theme ("Secundo", frame `82:134`)** is the build target | Owner brief |
| Section 04/05/07 variants | Use the versions composed **inside the main homepage frame**; separate alt frames ignored unless lead says otherwise | Routine decision |
| Responsive | Desktop 1440 only exists → tablet/mobile adapted by engineering, verified in browser | Owner brief |
| Stack versions | Match softonoma-v2 exactly: Next 16.2.4 · React 19.2.4 · TS 5 · Tailwind 4 · Sanity 5 · npm workspaces | Guidelines + brief |
| Architecture | Section-based page builder (`page.sections[]` → section-renderer), Studio as separate `sanity/` workspace, GROQ in `lib/sanity/queries`, tag-based revalidation | reference-analysis.md |
| Branding | Site name **"Contract Power"** (as in design); repo/package naming keeps `contract-power*` | Brief wording + logo |
| Nav links | Platform / Solutions / Pricing → anchor links to homepage sections; Login + Book a demo → CMS-configurable URLs | Routine decision (flagged to lead) |
| Demo form | API route (Zod + nodemailer pattern); recipient via env var; placeholder until lead provides address | Routine decision |
| Sanity | Project `od3wdv7x`, dataset `production` (stn account for now, migrates to company later) | Lead via Slack |
| Models | Fable 5 = research/planning (this doc) → Opus 5.5 = implementation | Owner brief — both verified available |

## 2. What is explicitly out of scope (not in Figma)
Blog, case studies, hire pages, cost calculator, locations/technologies (Softonoma-only features). Multi-page marketing site (only one page is designed). Light theme (kept possible via tokens, not built).

## 3. Execution schedule (48–72 h)

### Day 1 — Foundation + Design system (≈ first 24 h)
1. **P5 Scaffold** — package.json (exact versions), tsconfig, ESLint flat config, PostCSS, next.config, `.gitignore`, `.env.example`, `.env.local`; `sanity/` Studio workspace; folder tree per reference; CLAUDE.md + `.claude/` via orchestrator `new-project`; quality gate green (`tsc`, `lint`, `build`).
2. **P6 Design system** — extract dark-theme tokens from Figma (colors, type scale, spacing, radius) into `globals.css` `:root`/`@theme`; fonts via `next/font`; `cn()`, `<SiteContainer>`, UI primitives (buttons incl. pill+arrow CTA, eyebrow label, two-tone heading, card); Header + dark Footer shells.
3. **Sanity base** — settings/navigation/footer singletons, `page` + rich-text/SEO shared schemas, client/fetch/cache-tags/image libs, typed fetchers, section-members registry, section-renderer skeleton; seed script skeleton.

### Day 2 — All 12 sections + CMS content (≈ 24–48 h)
Build in order, each = schema → type → query fields → component → renderer case → seed content:
01 Hero+Nav · 02 About+collage · 03 Logo strip · 04 Dashboard/obligations + tool cards · 05 Video overview · 06 Audience workflow cards (tabs/carousel) · 07 Testimonial · 08 Security+Integrations · 09 Pricing · 10 FAQ accordion · 11 Demo form (API route) · 12 Footer.
SEO wiring: generateMetadata, sitemap, robots, JSON-LD (Organization), OG image. Revalidate webhook route.

### Day 3 — Responsive, QA, deploy (≈ 48–72 h)
1. **Responsive pass** — tablet (~768) and mobile (~390) for all sections; mobile nav.
2. **QA** — `tsc` + lint + prod build; browser verification vs Figma side-by-side; forms (valid/invalid); console/network errors; accessibility (landmarks, contrast, focus); Lighthouse sanity check.
3. **Deploy** — push → Vercel import (stn account), env vars, deploy, smoke-test, Sanity CORS + revalidate webhook, preview-deploy check.
4. **Handover** — README (setup/scripts/env/Sanity/deploy), Definition-of-Done checklist from guidelines PDF, Appendix A values.

## 4. Git workflow
`main` protected by convention; feature branches `feat/*` per milestone; small commits; PRs via gh as `stnnuraiz-droid`; before each first push: `git remote -v` + `gh auth status` (done). Co-author trailer per company attribution rules.

## 5. Risks / blockers
| Risk | Mitigation |
|---|---|
| Figma MCP authed as Mohiudin G, not stn.nuraiz | Works read-only today; user decides reconnect vs proceed — asset export may hit team limits |
| No mobile designs | Engineering judgement + browser QA; flag anything doubtful to lead |
| Figma file named "(Copy)" | Confirm with lead it is final |
| Dashboard screenshots/photography in design | Export from Figma if accessible; otherwise placeholder + flag |
| SMTP creds for demo form | Form ships with env-driven transport; needs creds before go-live |
| Sanity trial on stn account | Fine for launch; ownership migration is post-handover |
