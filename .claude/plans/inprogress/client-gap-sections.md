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
