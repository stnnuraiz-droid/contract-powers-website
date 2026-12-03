# Gap analysis: client's current site (contractpower.ai) vs the redesign

Captured 2026-12-02 16:39 (+05) with Playwright at 1440 px (headings, links, element screenshots of every
section). The client's site has grown since our first capture: ~21,800 px tall, 18 sections, plus
separate pages /compare, /free-audit, /resources (2 articles), /privacy-policy, /terms-of-use.
Our page: 12 sections, ~12,600 px, single page. Figma (our visual source of truth) defined our 12.

## Section by section
| Client site section | Ours | Status |
|---|---|---|
| Hero (2 CTAs: Book a demo + Get a free obligation audit; trust row) | Hero | Have (no free-audit CTA) |
| Logo strip | Logo strip | Have |
| Customer story (EDF quote) | Testimonial | Have |
| Platform overview grid, 8 modules (incl. ClauseSense Tracker, Executive Dashboard, Amendment Management "roadmap") | Bento, 5 tools | Partial |
| Feature deep dives 01–05 (ClauseSense AI engine, Tracker, File Manager, Diligence, PowerReg) | none | Missing |
| "Acquisition diligence in minutes" (Risk Matrix: RAG, 6 points, 4-step how it works) | one bento card | Missing |
| "Portfolio compliance at a glance" (Executive dashboard) | Platform: exec compliance window | Have |
| Roles, 6 (asset mgr, M&A/dev, legal, finance/tax equity, EPC & O&M, land) | Roles, 3 | Partial |
| "Not your generic legal AI" (vs generic AI vs manual table) | none | Missing |
| Pricing with monthly/annual toggle; CTAs Get started / Start free trial / Talk to sales | Pricing, 3 plans, all "Book a demo" | Partial |
| "Every detail, side by side" (full plan comparison table) | none | Missing |
| FAQ, 7 questions (trial, billing, upgrades, M&A pricing…) | FAQ, 5 | Partial |
| Security (SOC 2, AES-256, zero training, GDPR; 99.9% uptime, retention) | Security, 4 controls | Partial |
| Integrations, 8 (incl. Slack, Procore "soon") | Integrations, 6 | Have |
| "Built from one brutal project" (founder story, timeline, 4 stats, LinkedIn) | none | Missing |
| "Strong opinions. Built in." (4 values) | none | Missing |
| "From the field" (2 articles, LinkedIn) | none | Missing |
| Final CTA: free obligation audit | Demo request form | Different offer |
| Footer: Product / Company / Resources, real Privacy, Terms, Sign in links | Footer, links are "#" | Partial |

Only ours: product video overview, demo request form with email delivery, photo-led about section.

## Notes for the decision
- The client's copy and facts (founder story, stats, articles) are real and reusable; never invent
  replacements. Design must stay distinct from their current look.
- Adding sections goes beyond the Figma scope: needs the developer/lead's go-ahead.

## Outcome (2026-12-02)
- Homepage gaps closed: diligence, comparison, plan table, story, values, resources, 6 roles, security
  facts, free-audit option (see plans/inprogress/client-gap-sections.md).
- Pages added on the redesign branch: /about, /resources, /compare, /free-audit (same slugs as the
  client's site). Compare carries the client's own April 2026 vendor assessments with their
  methodology note; the lead/client should re-confirm them before launch.
- 2026-12-03: platform overview + feature deep dives closed by the `featureTourSection` (9 overview
  cards, 7 chapters with illustrative previews). Client content captured from contractpower.ai the same
  day: overview = New risk matrix + 7 numbered modules (07 Amendment management is "ROADMAP"); deep
  dives exist for 5 (ClauseSense AI engine, Tracker, File manager, Diligence, PowerReg), executive detail
  sits in their "Executive insights" section, agents/amendments have the overview blurb only. Our
  numbering is consistent between overview and chapters (theirs is not).
