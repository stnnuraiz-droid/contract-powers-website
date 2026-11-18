---
paths:
  - "app/globals.css"
  - "components/**"
  - "app/**/*.tsx"
---
# Design Language — Contract Power (dark theme)

Figma is the visual source of truth: dark "Secundo" scheme, frame `82:134`
(`docs/figma-analysis.md` has every section's node id). Missing details get flagged, not invented.

## Tokens (the only way to color anything)
- All colors, radii, spacing and layout constants are CSS custom properties in `app/globals.css`
  (`--color-*`, `--radius-*`, `--site-*`, `--section-padding-y*`). Components use
  `bg-[var(--color-surface)]`, `rounded-[var(--radius-card)]`, `px-[var(--site-gutter)]` — never a
  hex value, never a bare Tailwind palette color, never `rounded-xl`.
- New design values enter `globals.css` first (with the Figma value they came from), then get used.

## Layout
- Container `--site-max-width` (1440 px box incl. 96 px gutters = 1248 px content) inside `<SiteContainer>`; section rhythm via
  `.section-padding` / `.section-padding-lg`; the Figma desktop canvas is 1440 px with 96 px gutters.

## Type & components
- Display headings: uppercase, bold, tight leading (hero scale per Figma); eyebrow labels: small
  uppercase, wide tracking, muted color. Every user-facing string is CMS rich text.
- CTAs are pill buttons (`--radius-pill`) with the circular-arrow glyph variant used in Figma;
  hover/focus states are part of the component, not an afterthought.
- Images render through `next/image` + `urlFor()`; aspect ratios from the design, art-directed with
  `fit("crop")` + hotspot.

## Responsive (no mobile designs exist)
- Adapt the 1440 px design with engineering judgement: stack multi-column sections, keep the type scale
  proportional, preserve section order. Every adaptation is browser-verified at ~768 and ~390 px and
  noted in the section's module doc.
- Font-size tokens MUST carry the `length:` type hint inside the brackets (text, then `[length:var(--text-body)]`).
  Without the hint Tailwind reads a var() as a COLOUR and silently overrides the real text colour.
