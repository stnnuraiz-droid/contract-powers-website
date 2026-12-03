# Client-site gap sections (feature/redesign, PR #2)

Grounding: `.claude/knowledgebase/research/old-site-gap/research.md` (section-by-section comparison
with contractpower.ai). Developer asked to add the missing sections, keep the design distinct from the
client's current site, use the advisor for decisions, and finish it completely.

## Decisions (advisor-reviewed)
- **New section types** (full 6-step chain each): `diligenceSection` (risk matrix), `comparisonSection`
  (vs generic legal AI / manual), `planComparisonSection` (feature-by-plan table, unnumbered, attached
  to pricing as a disclosure), `storySection` (founder story, timeline, stats), `valuesSection`
  (4 principles, visually joined to the story), `resourcesSection` (2 articles + LinkedIn, links to the
  client's live article URLs in a new tab; no invented articles).
- **Free obligation audit** folds into the demo form (Demo / Free audit choice, `#audit` anchor, hero
  text link). No `/free-audit` page.
- **New fields only on existing sections** (the live site's GROQ never projects them, so production is
  unchanged): `heroSection.secondaryLink`, `audienceSection.moreRolesHeading/moreRoles`,
  `securitySection.facts`, `demoFormSection.interestLabel/demoOption/auditOption/auditNote`.
- **Deferred (they edit content the live site renders):** tools 5→8, card 3 retitle, FAQ +2, pricing
  CTAs/toggle, footer/nav real links. Listed in CARRY-OVER for after the merge.
- **Dataset write:** never re-run `seed:home` (it would replace live content). A one-off
  `scripts/patch-home-additions.ts` appends the new section objects at the END of `sections[]` (live
  numbering untouched; live renderer returns null for unknown types) and `setIfMissing`s the new fields.
  Content lives in `scripts/content/home-additions.ts`, shared with `seed-home.ts`.
- Branch order: `orderSections()` places the new types; deleted at launch with the CMS reorder.
- Copy: client facts kept, wording rewritten in our voice, sentence case, no em dashes. Design: warm
  tokens, sheets, num badges; none of the old site's blue, condensed caps or emoji.

## Slices
1. Types + schemas + GROQ + registry + renderer/order.
2. Components + CSS (≤250 lines each).
3. Form `interest` (Zod enum, email subject) + hero link.
4. Content module + seed entries + patch script; dry run, then apply.
5. Gate, browser QA (1440/1024/390, 11 widths, a11y, form mocked), live-site unchanged check.
6. KB + change log + CARRY-OVER; push once; verify the share link.

## Round 2: pages (lead asked: About, Resources, Compare, Free audit missing)
- Route `app/[slug]/page.tsx` renders any CMS `page` by slug (home redirects to `/`); `PAGE_ORDER`
  reordering is home-only (`reorder` prop).
- New section types: `pageHeroSection` (h1 band with CMS photo), `tableSection` (sideways-scrolling
  table, pinned row names, highlighted column), `cardsSection` (profile cards). Existing types reused:
  story, values, resources, testimonial, logos, FAQ, demo form (new `defaultInterest`).
- Pages (slugs mirror the client's URLs): `/about`, `/resources`, `/compare`, `/free-audit`. Content in
  `scripts/content/pages.ts` + `page-compare.ts`; written by `scripts/patch-pages.ts` (create-only,
  `--replace` touches only these four docs) via `scripts/lib/sync-pages.ts`, also called by the seed.
- Live-site safety (advisor): new page docs have `includeInSitemap: false` and
  `allowSearchEngineIndexing: false` (main has no `[slug]` route; the live sitemap would list 404s);
  header links live in a new `navigation.pageLinks` field the live query does not read; CMS links like
  `#pricing` on sub-pages are sent to the homepage section (`HashLinkFallback`).
- Deferred: the client's extra audit-form fields (project name, contract types, current tracking
  method); footer links to the pages (CMS footer is shared).

## Round 3: platform features + one-by-one feature tour (developer, 2026-12-03)
Developer: the client's site defines the platform features briefly (overview grid), then each one in
turn (deep dives with product UI); add all 7 and improve the design further.
- Client content mapped (Playwright text capture, 2026-12-03): overview = NEW risk matrix + 01 ClauseSense
  Tracker, 02 File Manager, 03 Diligence, 04 PowerReg, 05 Pre-made agents, 06 Executive dashboard (new),
  07 Amendment management (ROADMAP). Deep dives exist only for ClauseSense AI engine, Tracker, File
  Manager, Diligence, PowerReg; the executive detail sits in their "Executive insights" section; agents
  and amendments have the overview blurb only.
- **New section type `featureTourSection`** (unnumbered, placed right after Platform): an overview
  index (the 7 chapters plus two extra cards: "New" risk matrix linking to #diligence, "On the roadmap"
  amendment management, not presented as shipped) and 7 chapters: ClauseSense AI engine, Tracker, File
  manager, Diligence module, PowerReg, Pre-made agents, Executive dashboard. Index cards derive from
  the chapters (one source in the CMS). Sticky chapter pills with scroll-spy (plain anchors without JS).
- Agents and executive chapters stay thin: only facts the client publishes. Executive chapter shows
  compliance by project + exceptions (a view the product window above does not show) to avoid repeating it.
- Previews: illustrative HTML/CSS product UI in our existing preview language (fictional Westline
  portfolio from the product window), labelled illustrative; no OS window chrome, no old-site blue,
  no condensed caps, no "FEATURE 01 / 07" numbering style.
- The redesign's platform bento (5 `tools`) is replaced by the tour's index (it covered the same
  modules). `platformSection.tools` stays in the CMS untouched because the live site renders it.
- Dataset: append the new section via `patch-home-additions.ts` (append-only, dry run then --apply);
  live homepage snapshot before/after.
- **Done 2026-12-03** (see change log): tour built and appended; bento removed; phone layout (swipe row,
  compact points), sticky chapter bar with scroll-spy; `--refresh=<type>` for redesign-only sections.

## Round 4: all six roles as photo cards + free-audit band (developer, 2026-12-03)
- **Roles:** the three "Also built for" roles (tax equity & lenders, EPC & O&M, land) become full photo
  cards like the main three (number badge, telemetry chip, photo, title, description, link), one grid of
  six. Component-level only: `cards` (live) untouched; the extras still come from `moreRoles` (new
  optional `title`/`link` on the schema, link defaulting to the main cards' link). New Pexels photos
  (developer approved the download): 6961085 crew on solar panels (EPC & O&M), 7433837 finance charts
  (tax equity & lenders), 3030296 aerial land parcels (land). Tabs at 768–1023 wrap to 3 × 2. The
  compact `.aud-more` list and its heading are retired.
- **Free-audit band:** new `auditCtaSection` (unnumbered) right before the demo form: no-commitment
  eyebrow, heading, the 72-hour offer (facts from the Free audit page), "Claim your free audit" → #audit
  (form preselects the audit), "Book a demo" → #demo, assurance row (SOC 2 Type II, zero training,
  GDPR, 14-day Base trial), beside an illustrative audit result card. Our tokens, no blue, no caps.
- Dataset: append via `patch-home-additions` (dry run, --apply, idempotent), live before/after.
- **Done 2026-12-03** (see change log): six role cards, band appended; developer approved the photo
  download.
