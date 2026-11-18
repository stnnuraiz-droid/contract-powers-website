# Figma analysis — Contract Powers

> Phase 4 output. Source: https://www.figma.com/design/MQPM2fsJqL9F4pYTBGpCAl/Contract-Power--Copy-
> Page `01 — Website` (id `0:1`). Analysed 2026-11-18 via Figma MCP (overview level; per-section detail is pulled during implementation).
> Figma is the visual source of truth. Anything unclear is listed under **Open questions** — not guessed.

## 1. What the file contains

A **single long homepage, desktop only (1440 px wide, 8504 px tall)**, delivered in **two colour schemes**, plus alternative versions of some sections.

| Frame | Node id | Notes |
|---|---|---|
| Homepage V4 — Light Theme / Forest Green | `164:261` | Cream background, deep forest green, lime accent buttons. Linked from the shared URL. |
| Homepage V4 — Secundo Color Scheme | `82:134` | Dark slate background, teal accent buttons. Same content/layout. |
| Section 04 — Real Executive Compliance Dashboard (Separate) | `116:261` | Alternative to section 04 |
| 04 / Two platform pillars | `82:274` | Alternative to section 04 |
| 05 / Image statement + How it works | `82:340` | Alternative to section 05 |
| 07 / Customer proof + Portfolio preview | `82:561` | Alternative to section 07 |

## 2. Homepage sections (both themes identical in structure)

| # | Section (Light id / Dark id) | Height | Content |
|---|---|---|---|
| 01 | Image hero + Navigation (`164:262` / `82:135`) | 820 | Logo, nav (Platform, Solutions, Pricing, Login), "Book a demo" CTA; headline "Your partner for renewable energy contracts"; CTA; 3 stats (SOC 2, Cited, 14 days) over aerial wind-farm image |
| 02 | About + Image collage (`164:350` / `82:223`) | 710 | "Built for the people behind clean energy", copy, CTA, 3-image collage |
| 03 | Trusted energy companies (`164:364` / `82:237`) | 283 | Logo strip: Arevon, Madison Energy, Catalyze, Envision |
| 04 | Focused dashboard crop (`164:398` / `128:261`) | 949 | "Obligations with owners", bullet list, dashboard screenshot, 5 tool cards (File Manager, Due Diligence, PowerFlag, Pre-Made Agents, Risk Matrix) |
| 05 | Video overview (`164:470` / `105:261`) | 600 | "Less searching. More clarity. Better next steps.", play button, 3-step strip |
| 06 | Audience workflow cards (`164:495` / `82:537`) | 792 | "One portfolio. Many perspectives.", tab list + 3 image cards (Asset Management, M&A / Development, Legal & Finance), carousel arrows |
| 07 | Full-width customer testimonial (`164:519` / `101:261`) | 752 | "Clarity matters…", quote card, EDF logo |
| 08 | Security + Integrations (`164:542` / `82:781`) | 827 | "Your contracts. Your control.", 4 security items (SOC 2, no data training, role-based access, SSO/SAML), integrations row (Google Drive, SharePoint, Box, Outlook, …) |
| 09 | Annual plan pricing (`164:649` / `82:890`) | 921 | 3 plans: Lite $500, Base $2,200 (highlighted), Enterprise $4,400; features; "Book a demo" buttons |
| 10 | FAQ (`164:657` / `82:898`) | 610 | "Questions? Start here.", 5-item accordion |
| 11 | Demo invitation + Form (`164:669` / `82:910`) | 846 | Image + "See what clarity looks like for your portfolio", form: name, work email, company, submit |
| 12 | Dark footer (`164:680` / `82:921`) | 394 | Logo, tagline, link columns (Platform, Company, Get started), copyright, Privacy / Terms |

## 3. Design tokens found (Figma variables)
Variable prefix `--cp-` / `--cp02-`:
- Colour: `cp02-color-white #ffffff` (further colours are applied as styles — to extract per section during Phase 6)
- Spacing: `cp-space-0 / 8 / 12 / 16 / 24 / 32`
- Radius: `cp-radius-0 / 8 / 999` (pill buttons)

Visual observations: uppercase bold display headings; small uppercase eyebrow labels; pill-shaped CTA buttons with circular arrow icon; 96 px side margins (1248 px content width); generous section padding (~80 px).

## 4. Interactive elements to build
Sticky/transparent nav + CTA · video play (modal or inline) · audience tabs/carousel · FAQ accordion · demo form with validation & submission · hover/focus states on buttons, cards, links.

## 5. Content → Sanity (draft)
Settings (logo, nav, footer, contact email) · Page with sections[] page-builder (hero, about, logo strip, platform/dashboard, video, audience cards, testimonial, security+integrations, pricing, FAQ, demo form) · Pricing plans · FAQ items · Testimonials · Logos.

## 6. Open questions (send to lead)
1. **Which colour scheme to build** — Light/Forest Green, Dark/Secundo, or both with a theme switch?
2. **Sections 04, 05, 07 alternatives** — use the in-page versions or the separate alternative frames?
3. **Mobile / tablet designs** — only 1440 px desktop exists. Are there responsive designs, or do we adapt?
4. **One page or more?** Nav shows Platform, Solutions, Pricing, Login — anchor links to sections, or separate (undesigned) pages? Where does Login go?
5. **Is "Contract Power (Copy)" the final file?**
6. Demo form — where should submissions go (email recipient / CRM)?
7. Video in section 05 — which video/URL and how should it open?
8. Brand name: "Contract Power" (logo) vs "Contract Powers" (project) — which is correct?
