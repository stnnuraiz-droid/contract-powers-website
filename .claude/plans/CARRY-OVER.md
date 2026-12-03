# Carry-over: open follow-ups from closed or parked work

One short list of what is still owed after a ticket closed (or stalled), so nobody has to search every plan
file to find it.

**Rules**
- One line per item: `- [ ] <what is owed> — from <TICKET / plan file>, owner <who>, added <date>`.
- Add a line when a plan moves to `done/` with something left over, or when a review leaves a finding for later.
  Delete the line (do not tick it) when the work lands, and name the PR in the change log.
- Facts only: no secrets, no personal data.

## Open
- [ ] Restore licensed fonts RoadRadio + Acumin Pro Wide (files/licence from the lead) in app/layout.tsx; then reset --text-card-title to 28/33 and --text-display-ml to 40/48 and re-check heading wraps (sections 07/08/11) — from plans/done/project-foundation.md, owner lead/dev, added 2026-11-18
- [ ] Replace '#' placeholder links in the CMS: Log in (settings + footer), Privacy Policy, Terms of Use — from plans/done/project-foundation.md, owner lead/dev, added 2026-11-18
- [ ] Video URL for section 05 (Studio → Video overview → Video URL); the play button is static until set — from plans/done/project-foundation.md, owner lead/dev, added 2026-11-18
- [ ] Lead approval of FAQ answers 2–5 (drafted from facts on the page; only answer 1 is in Figma) — from plans/done/project-foundation.md, owner lead/dev, added 2026-11-18
- [ ] SMTP credentials + CONTACT_EMAIL_RECIPIENT on Vercel, then a real end-to-end test of the demo form — from plans/done/project-foundation.md, owner lead/dev, added 2026-11-18
- [ ] Run Lighthouse (mobile + desktop) on the Vercel preview; DevTools MCP could not run it locally — from plans/done/project-foundation.md, owner lead/dev, added 2026-11-18
- [ ] Upgrade copy fields to rich text if editors need inline formatting (plain text in v1) — from plans/done/project-foundation.md, owner lead/dev, added 2026-11-18
- [ ] High-resolution hero photograph (≥ 2400 px wide): the Figma export and the CMS asset are only 800×432, soft on large screens — from plans/done/project-foundation.md, owner lead/dev, added 2026-11-18
- [ ] Vercel WAF rate-limit rule on /api/demo-request (e.g. 5 req/min per IP); add Turnstile if spam appears — from security review T24, owner dev, added 2026-11-19
- [ ] Planned major upgrades (audit items not reachable today): nodemailer 8 → 10, zod 3 → 4, sanity 5.x → ≥ 5.14.1 (CLI tooling advisories) — from security review T24, owner dev, added 2026-11-19
- [ ] Perf follow-ups (small): project only `asset->{_id,url,metadata{dimensions}}` instead of `asset->` in GROQ; video poster quality ~40 (`images.qualities`); keep Zod server-only if bundle size matters; remove or wire `googleTagManagerId` (queried, unused; GTM would also need CSP changes) — from performance review T23, owner dev, added 2026-11-19
- [ ] Move Sanity project od3wdv7x and the Vercel project to the company account (lead's decision) — from plans/done/project-foundation.md, owner lead/dev, added 2026-11-18
- [ ] After the "Live Line" redesign ships: upload its photos (assets/photos) to Sanity and switch hero/about/audience/workflow/demo back to the CMS image fields (code-owned today because the live site shares the dataset); update scripts/seed-home.ts to match — from redesign, owner dev, added 2026-11-19
- [ ] After the redesign ships: reorder the CMS `sections[]` to `PAGE_ORDER` in section-renderer.tsx (logos after hero; the six client-gap sections are appended at the end today so the live page is unchanged), then delete `orderSections()` — from redesign, owner dev, added 2026-11-19, updated 2026-12-02
- [ ] Lead approval of the redesign's code-owned micro-copy (design-spec §8: FIG captions, section labels, hero answer card, product UI sample data, workflow vignettes, audience telemetry, "MOST POPULAR", "CAPACITY", FAQ/demo helper lines) — from redesign, owner lead, added 2026-11-19
- [ ] Client logos: SVG/monochrome versions from the client (MN8 Energy, Atlas Renewable Energy and EDF are in the strip from the client's site at 225 px, see research/redesign/photos.md; Catalyze flattens into a silhouette) — from redesign, owner lead, added 2026-11-19, updated 2026-12-03
- [ ] Delete the old confidential dashboard asset from the Sanity dataset (no document references it; its CDN URL still resolves) — awaiting the developer's explicit "yes delete", owner dev, added 2026-11-19
- [ ] Client-gap items deferred because they edit content the live site renders: retitle role card 3 to Legal & counsel, FAQ +2 (plan changes, M&A due diligence add-on $299/project), per-plan CTAs (Get started / Start free trial / Talk to sales) — from plans/inprogress/client-gap-sections.md, owner dev, added 2026-12-02
- [ ] At launch: remove `platformSection.tools` / `toolsHeading` (schema + home document); the redesign lists the modules in the Platform features tour (`featureTourSection`) and no longer reads them. Optionally point the Platform link "Explore obligation tracking" at #feature-tracker — from plans/inprogress/client-gap-sections.md (round 3), owner dev, added 2026-12-03
- [ ] Lead/client to confirm the feature tour's claims: Amendment management is still "on the roadmap"; ClauseSense "models that score in the top percentiles on legal reasoning benchmarks"; PowerReg ISO list (CAISO, ERCOT, PJM, MISO, SPP, NYISO, ISO-NE). All taken from contractpower.ai, 2026-12-03 — from plans/inprogress/client-gap-sections.md (round 3), owner lead, added 2026-12-03
- [ ] Until PR #2 merges, the Studio on main does not know the eight new section types (incl. `featureTourSection`, `auditCtaSection`) or the new fields on hero/audience/security/demo (shows them as unknown); do not delete them there — from plans/inprogress/client-gap-sections.md, owner dev, added 2026-12-02
- [ ] The two articles and "All articles" link to contractpower.ai/resources/* on the client's current site; migrate the articles (or redirect) before the domain moves to this site — from plans/inprogress/client-gap-sections.md, owner lead/dev, added 2026-12-02
- [ ] At launch: set seo.includeInSitemap and allowSearchEngineIndexing to true on page-about, page-resources, page-compare, page-free-audit (kept false so the live sitemap does not list routes main cannot serve); add footer links to the four pages and point footer "Resources" at /resources — from plans/inprogress/client-gap-sections.md, owner dev, added 2026-12-02
- [ ] Lead/client to re-confirm the Compare page statements about Radian Digital and Power Factors and its figures (client's own assessment, dated April 2026) before launch — from plans/inprogress/client-gap-sections.md, owner lead, added 2026-12-02
- [ ] Free-audit form parity with the client's page (project name, contract types, current tracking method, notes): needs Zod + email fields; deferred to keep the API surface small — from plans/inprogress/client-gap-sections.md, owner dev, added 2026-12-02
- [ ] Until PR #2 merges, the Studio on main lists page-about, page-resources, page-compare and page-free-audit with every section as an unknown type; do not delete these page documents (and do not publish edits to them from main's Studio) — from plans/inprogress/client-gap-sections.md, owner dev/editors, added 2026-12-02
- [ ] At launch, CMS tidy for the roles: write the main role labels in sentence case in the CMS (the redesign converts "Asset Management" etc. on screen), remove the unused `audienceSection.moreRolesHeading` ("Also built for"), and consider moving the extra roles into `cards` once the live site no longer renders the old layout — from plans/inprogress/client-gap-sections.md (round 4), owner dev, added 2026-12-03
- [ ] At launch: add MN8 Energy, Atlas Renewable Energy and EDF to the CMS logo list (`logoStripSection.logos`; files in `assets/logos/`), then delete `MORE_LOGOS` in logo-strip-section.tsx and `assets/logos/` (code-owned today because the live site shares the dataset) — from redesign round 7, owner dev, added 2026-12-03
