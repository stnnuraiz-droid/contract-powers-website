# Module: homepage sections (current truth)

The homepage is the Sanity `page` document with slug `home` (`_id: page-home`), rendered by
`app/page.tsx` → `components/sections/section-renderer.tsx` (exhaustive switch; a missing case fails
the build). Design source: Figma `MQPM2fsJqL9F4pYTBGpCAl`, dark frame `82:134`.

## Sections (order as seeded)
| # | `_type` | Component | Figma | Anchor | Interactive |
|---|---|---|---|---|---|
| 01 | heroSection | hero-section.tsx | 82:135 | — | — |
| 02 | aboutCollageSection | about-collage-section.tsx | 82:223 | #about | — |
| 03 | logoStripSection | logo-strip-section.tsx | 82:237 | — | — |
| 04 | platformSection | platform-section.tsx | 128:261 | #platform | — |
| 05 | videoOverviewSection | video-overview-section.tsx + ui/video-dialog-button.tsx | 105:261 | #overview | native `<dialog>` player (YouTube/Vimeo/mp4) |
| 06 | audienceSection | audience-section.tsx + audience-carousel.tsx | 82:537 | #solutions | role selector + scroll-snap track |
| 07 | testimonialSection | testimonial-section.tsx | 101:261 | #customers | — |
| 08 | securitySection | security-section.tsx | 82:781 | #security | — |
| 09 | pricingSection | pricing-section.tsx | 82:890 | #pricing | — |
| 10 | faqSection | faq-section.tsx + faq-accordion.tsx | 82:898 | #faq | WAI-ARIA accordion, FAQPage JSON-LD |
| 11 | demoFormSection | demo-form-section.tsx + demo-request-form.tsx | 82:910 | #demo | form → /api/demo-request |

## Adding a section (the 6-step rule)
schema in `sanity/schemaTypes/sections/` → register in `schemaTypes/index.ts` **and**
`shared/section-members.ts` → interface + union in `types/sections.ts` → projection in
`lib/sanity/queries/section-fields.ts` (images always `asset->, alt, hotspot, crop`) → component →
renderer case → seed entry in `scripts/seed-home.ts`.

## Rules that must hold
- Colours/sizes only through tokens in `app/globals.css`. Font-size tokens need the `length:` hint
  (`text-[length:var(--text-body)]`) — a bare var is parsed as a colour (bug fixed in T9).
- Icons that are UI (tool cards, assurances) are code assets chosen by a CMS dropdown; logos and
  photos are CMS images. Logos render with `mix-blend-luminosity` (greyed, as in Figma).
- Touch targets ≥ 24px; text contrast ≥ 4.5:1 (form error colour `--color-danger` = 5.2:1).
- Sanity image URLs: photographs via `photoUrl(image, w, h?)` (JPEG q85 source for next/image),
  logos via `logoUrl(image, w)` rendered `unoptimized` (rasters resized, SVG untouched); plain `urlFor`
  only for the dashboard screenshot (keeps PNG alpha) and header/footer logos.
- Fallback photos in `assets/figma-refs/` are mozjpeg JPEGs (T22, 28 MB → 2.3 MB); keep new ones < 500 KB.
- Content may be incomplete: `page.sections` can be null, unknown `_type`s render nothing, icon
  values outside the code maps render no icon — never assume a CMS field exists.

## Responsive adaptations (no mobile designs exist — engineering judgement, browser-verified)
- Phone (<768): all two-column layouts stack; hero display 34/40, section display 32/38; logos 2×2;
  audience cards become a swipeable track (selector stays in sync); tool cards 1 col; integrations 2
  cols; demo photo hidden.
- Audience on laptops (1024–1365): selector shrinks to 150px, gaps 32/16, card padding 20, cards
  ≥ 280px — all three fit from ~1250px; narrower, the track scrolls (arrows drive it; the scroll
  observer ignores button-driven scrolls). Figma 240 + 48 + 3×304/24 from 1366.
- Page chrome: `color-scheme: dark` + `scrollbar-color` (dark scrollbar); fluid phone headings leave
  room for a classic scrollbar when `pointer: fine`.
- Tablet (768–1023): hero display 48/56; collage full width; tool cards 2 cols; integrations 3 cols;
  pricing 2 cols with an odd last card spanning the row; demo photo 16:9 above the form (crop anchored at 18% from the top so the face stays in frame).
- Header below 1024: menu toggle; Esc closes and returns focus, any link/CTA closes, items ≥ 32px.
- Desktop (≥1024): Figma layout; container `--site-max-width` 1440 incl. gutters. Gutter 48px at
  1024–1279, 96px from 1280 (= 1248 content at 1440).
- Two-column rows (about, platform, security, demo) use proportional flex (`flex-[600_1_0%]` etc., or
  `flex-[1_1_408px]` where padding would skew a 0% basis) + `min-w-0`, gap 48 → 96 from xl. They hit
  the exact Figma widths at 1440 (600/552, 408/792, 576/576, 512/640) and shrink below it.
  **Never use fixed `lg:w-[Npx] shrink-0` columns that sum to 1248** — that was the horizontal-scroll
  bug at 1024–1365 (T21). Logo strip: gap 48 → 98 from xl, logos `max-w-[min(100%,237px)]`.
- Phone headings are fluid: `--text-display-lg` clamp(24px, (100vw−48px)/11, 32px); card titles
  clamp(16px, 8vw−8.5px, 22px); extra ≤359px overrides for plan name, price and the FAQ heading.

## Stand-in font compensations (restore when RoadRadio is installed)
Michroma is ~25% wider than RoadRadio, so: `--text-card-title` 22/28 (Figma 28/33, audience cards),
`--text-display-ml` 33/41 (Figma 40/48, FAQ heading; 34 measured 6px too wide). Sections 07/08/11 headings wrap one line more
than Figma at desktop for the same reason — expected to resolve with the licensed font.

## Verified
2026-11-18 on `next build` + `next start` (simulated Vercel production env): 1440/768/390 full-page,
0 console errors, no horizontal overflow; carousel, FAQ (click + keyboard), video dialog (real embed
plays; Esc/close/backdrop; focus returns), form (empty submit errors + focus, failed send message,
mocked success + reset); mobile menu at 390/768 (open, Esc + focus return, link and CTA close and
land on their sections, every `#anchor` has a target).
2026-11-18 (T21) overflow scan on a production build at 19 widths (320–1920, incl. 1263/1349 = 1280/1366
minus the Windows scrollbar): document width = viewport everywhere, and no heading/paragraph wider
than its box (ellipsis labels excepted).
