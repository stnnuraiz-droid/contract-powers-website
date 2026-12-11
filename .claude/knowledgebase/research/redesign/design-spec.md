# ContractPower homepage — "Live Line" design spec (v1, 2026-11-19)

Evolution of concept A ("Grid at Night"). Source of truth for the redesign build (Next.js 16 + Tailwind 4).
Copy comes from the CMS (`types/sections.ts`, `scripts/seed-home.ts`); anything marked **[code]** is decorative micro-copy that lives in code (full list in §8). Design width 1440, content 1248.

---

## 1. Diagnosis: why concept A reads as junior

Evidence: `a-grid-at-night.html` + shots 0–4.

1. **Brand violation.** The logo is a conic-gradient rounded square + typed "ContractPower". That is the generic "AI app icon", and it isn't the mandated Figma logo (161×59 white mark + wordmark).
2. **Template font stack.** Space Grotesk + Inter + JetBrains Mono is the default "AI startup" kit. Space Grotesk's quirky `y`/`g` at 88px (see "energy") draws attention to the font itself. Nothing in the type echoes the logo's wide geometric wordmark.
3. **Gradient-filled headline words** (cyan→lime "renewable energy"). This is the #1 template trope, and the lime `y` reads as yellow-green and mushy.
4. **Ungraded photo.** The tower photo keeps its brown light-pollution cast. Under a 900px teal radial "glow" blob it turns a muddy brown-green aurora, so photo and UI palettes fight.
5. **Composition ignores the photo.** The headline sits on top of the photo's subject (the big tower), so both lose.
6. **Fake energy lines.** Generic sine curves in an SVG with `preserveAspectRatio="none"` stretch with the viewport and don't relate to the real wires. They run through the stats and behind the card; the base stroke at 16% is invisible, so the pulses read as glitches.
7. **Floating card with an infinite ±10px bob.** It's a junior signature. The card also attaches to no layout line, and its 72% meter means nothing.
8. **Glow inflation.** The CTA, card, frame and pricing all glow at full saturation, so glow carries no meaning.
9. **Stats row.** Uneven divider spacing (padding + margin), unsourced numbers (78%, 10K+), and "SOC 2 / Type II" posing as a metric.
10. **Header out of scale.** A 54px pill CTA next to 14px nav text. "Log in" is styled like a nav item, there's no scrolled-state change, and the centred nav isn't optically centred.
11. **Logo strip has no logos.** Client names are typed in Space Grotesk with glowing dots. The marquee has no pause control (WCAG 2.2.2), and the duplicate track isn't `aria-hidden`.
12. **Biggest tell: a white, light-theme dashboard screenshot** pasted into a dark page inside a teal gradient frame. Its text is about 5px and illegible, and it's the client's confidential product.
13. **Tool cards.** Mono numbers "01–05" stand in for icons. The boxes are identical with a `translateY(-4px)` hover, and descriptions orphan ("organised by / project.").
14. **Missing sections.** Seven required sections don't exist (About, Audience, Testimonial, Security, FAQ, Demo form, Footer). The page just stops after pricing.
15. **Radius chaos.** 6/8/10/12/16/18/20/22/999 with no nesting rule: a 22px frame holds a 12px image at 14px padding, which isn't concentric.
16. **Buttons.** Text glyph arrows "→", inconsistent heights (54 vs 56), no `:focus-visible` style anywhere, and a ghost-button border that differs from every other line.
17. **Pricing.** "✓" text glyphs as bullets. The tiny "/mo" sits off the baseline. The badge pushes Base's price 40px lower than its neighbours, the CTAs sit at different y positions, and there's no trial footnote.
18. **Two shoots.** The solar band gets a blue wash; the hero gets nothing. The steps aren't connected (no flow), and the step titles outweigh the H2's support copy.
19. **Typography detailing.** The orphan "A" in "An owner. A / deadline.", no tabular numerals on prices or stats, and the same "mono eyebrow + 60px H2" formula for every section with no numbering or hierarchy.
20. **Motion.** Every element rises 40px on scroll in the same way. The hero stagger fades the H1 from `opacity:0`, which delays LCP. The Ken Burns, glow drift, float, blink and two pulses all run at once, so there's no single focal movement.
21. **Palette without roles.** Five accents: Tailwind `#2563EB`, cyan, lime, amber and the gradient. Amber appears once ("FLAGGED") and lime only as text.
22. **One hairline opacity (.09) for everything**, so there's no line hierarchy. You can also see a double line under the header in shot 1.
23. **Accessibility.** Below 900px the nav is `display:none` with no menu button, so mobile users lose navigation. There's also no skip link and no focus states.

---

## 2. Direction: **Live Line**

The page is an electrical **single-line diagram drawn at night**. Every structural line is a conductor, every section is a node on one live bus, and power visibly flows to wherever the reader is. Night photography is the evidence (the physical grid); the HTML product UI is the proof (contracts become obligations).

Principles:
1. **Nothing glows unless it's energized.** Glow and the flow gradient mean only: active, in view, selected, or AI-cited. Everything else is matte.
2. **One shoot, one grade.** Every photo gets the same night duotone, a measured scrim, and a `FIG.` caption, like plates in a technical report.
3. **Precision over effects.** 4px grid, 12 columns, one radius family, tabular numerals, three-step hairline hierarchy. Effects budget: **one moving thing per viewport**.
4. **Contract-grade typography.** Wide display type (infrastructure nameplates; echoes the logo wordmark) + a document mono for citations (`§ 8.4(b) · p. 31`). Sentence-case headings, no gradient text.
5. **Product as proof.** The fictional product UI is rendered crisply in HTML at real-app density, never as a screenshot.
6. **Restrained colour.** Neutral night system + one electric accent (Current). The flow gradient is reserved for energized lines; semantic colours live only inside product UI.
7. **Accessible by construction.** AA everywhere, motion as enhancement, content visible without JS or scroll timelines.

---

## 3. Foundations

### 3.1 Colour tokens (replace the `:root` block in `app/globals.css`)

| Token | Value | Use | Contrast (text tokens vs `night-0` / `surface-2`) |
|---|---|---|---|
| `--night-0` | `#05080E` | page background, scrim base | — |
| `--night-1` | `#070C14` | alternate band (Platform, Pricing) | — |
| `--surface-1` | `#0B111B` | cards, form panel | — |
| `--surface-2` | `#101826` | raised: featured plan, KPI tiles, product panels | — |
| `--surface-3` | `#162131` | selected tab, popovers, input hover | — |
| `--input` | `#0A0F17` | input fill | — |
| `--line-1` | `rgb(255 255 255 / .06)` | section/structure hairlines | — |
| `--line-2` | `rgb(255 255 255 / .10)` | card borders, dividers | — |
| `--line-3` | `rgb(255 255 255 / .16)` | hover borders, product window | — |
| `--line-strong` | `#64707F` | input borders (3.81:1 vs `--input`, passes 1.4.11) | — |
| `--text-1` | `#EEF2F6` | headings, primary text | 17.8 / 15.8 |
| `--text-2` | `#A8B3C1` | body, secondary | 9.4 / 8.4 |
| `--text-3` | `#808B9C` | captions, meta (≥4.5 on every surface; 4.70 on `surface-3`) | 5.8 / 5.2 |
| `--text-4` | `#566273` | **decorative/disabled only, never running text** (3.24 max) | 3.2 / 2.9 |
| `--current` | `#2EE6C5` | brand accent: primary button, energized lines, nodes, `§` | 12.6 / 11.2 |
| `--current-hi` | `#8EF5E3` | glow cores, packet highlights | — |
| `--current-hover` | `#5EF0D8` | primary hover | — |
| `--current-press` | `#22CFB1` | primary active | — |
| `--spark` | `#D4F56A` | focus ring, end of flow gradient | 16.3 / 14.5 |
| `--arc` | `#6EA2FF` | start of flow gradient | 7.9 / 7.0 |
| `--on-current` | `#04121A` | text on Current (11.97:1; 13.49:1 on hover) | — |
| `--critical` | `#FF7A6B` | product UI: overdue | 7.9 / 7.0 |
| `--high` | `#FFB547` | product UI: due soon | 11.4 / 10.1 |
| `--medium` | `#8DB8FF` | product UI: upcoming | 10.0 / 8.8 |
| `--ok` | `#4ADE9B` | product UI: complete | 11.7 / 10.3 |

- **Status pills:** colour text on the same colour at 12% over `surface-2`. Critical 5.89:1, High 8.04, Medium 7.05, OK 8.12, Current 8.70. Border is the same colour at 24%.
- **Gradients:**
  - `--flow: linear-gradient(90deg, #6EA2FF 0%, #2EE6C5 55%, #D4F56A 100%)`; `--flow-v` is the 180deg version. Only for energized lines.
  - `--pool: radial-gradient(60% 50% at 50% 0%, rgb(46 230 197 / .08), transparent 70%)`, a static light pool behind the product window.
- **Text on photos:** scrim ≥ .70 of `--night-0` wherever `text-2` sits (4.77:1 worst-case on the brightest graded pixel); ≥ .78 under text ≤ 16px (6.0:1); ≥ .60 under `text-1` ≥ 24px (6.66:1).
- **Glass on photos:** `rgb(8 13 21 / .78)`; inside glass use `text-1`/`text-2` only (`text-3` drops to 4.25:1).
- **Base styles:** `::selection` `rgb(46 230 197 / .28)`; `scrollbar-color: #2A3442 #05080E`; `themeColor` `#05080E`.

### 3.2 Typography

**Families (2 + 1 mono, all via `next/font/google`, all verified on Google Fonts):**
- **Archivo** (variable, `axes: ['wdth']`, weight axis 100–900, `font-stretch` 62–125%) for **display**, at `font-stretch: 112%`. Its semi-expanded cut echoes the logo's wide caps and the original Figma's wide RoadRadio/Acumin Wide brand intent, and reads like an infrastructure nameplate. It's the free stand-in for Söhne Breit / GT America Expanded.
- **Inter** (variable, optionally `axes: ['opsz']`) for **text and UI**, including the product illustrations, where it looks like a real app.
- **Geist Mono** (400/500) for **labels, data and citations**. It's neutral and crisp, and its tabular figures read as an instrument panel. Replaces JetBrains Mono's coder flavour.
- **Why change from concept A:** Space Grotesk + Inter + JetBrains Mono is the stock AI-template kit (diagnosis #2). The new stack ties type to the logo and to the domain.
- **Wiring:** in `app/layout.tsx`, replace Michroma/Archivo/Manrope. Expose `--font-display-face` (Archivo), `--font-sans-face` (Inter) and `--font-mono-face` (Geist Mono), and add `--font-mono` to `@theme`.

| Style | Family / weight | 1440 | 1024 | 390 | Tracking | Use |
|---|---|---|---|---|---|---|
| Display XL | Archivo 500, stretch 112% | 84/80 | 64/62 | 40/40 (stretch 106%) | −0.035em | hero H1 (1280: 76/74; 768: 56/54) |
| Display L | Archivo 500, 112% | 56/58 | 48/50 | 34/38 (106%) | −0.03em | section H2 (1280: 52; 768: 44) |
| Display M | Archivo 500, 110% | 40/44 | 36/40 | 28/32 | −0.025em | testimonial H2, tools heading |
| Quote | Archivo 400, 104% | 44/54 | 36/46 | 26/34 | −0.02em | testimonial quote |
| Title L | Archivo 500, 108% | 32/34 | 26/30 | 26/30 | −0.02em | audience card titles |
| Title M | Archivo 500, 106% | 20/26 | 20/26 | 18/24 | −0.01em | tool, plan, FAQ question, assurance |
| Numeral L | Archivo 500, 112%, `tabular-nums` | 56/56 | 48/48 | 44/44 | −0.035em | prices |
| Numeral M | Archivo 500, 112%, tabular | 28/32 | 28/32 | 24/28 | −0.02em | hero stats, KPI values |
| Lead | Inter 400 | 19/30 | 18/28 | 17/27 | −0.005em | intros, hero sub |
| Body | Inter 400 | 16/26 | 16/26 | 16/26 | 0 | paragraphs, answers |
| Body S | Inter 400 | 14/22 | 14/22 | 14/22 | 0 | card descriptions |
| UI | Inter 500 | 14/20 (15/20 on lg buttons) | — | — | 0 | nav, buttons, tabs |
| Caption | Inter 400 | 13/18 | — | — | 0 | form notes, legal |
| Label | Geist Mono 500, caps | 12/16 | — | — | +0.08em | eyebrows, column headings |
| Micro | Geist Mono 500, caps | 11/14 | — | — | +0.06em | FIG captions, chips, table heads |

Rules:
- **CMS `\n` breaks:** rendered as `<br>` at ≥1024. Below 1024 they become spaces with `text-wrap: balance`.
- **Body text:** `text-wrap: pretty`. Measure ≤ 64ch.
- **Never** gradient text. Never uppercase a heading. Never use weights above 500 in Archivo.
- The engineer must verify that the longest CMS line fits its column at each breakpoint; if not, step down one size row.

### 3.3 Spacing, grid, radii

- **Spacing (4px base):** 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 144, 160.
- **Section padding-y:** 144 / 128 / 112 / 96 / 72 (1440 / 1280 / 1024 / 768 / 390). Full-bleed photo bands: 160 / 144 / 128 / 112 / 88.
- **Grid:**

  | Width | Columns | Gutter | Side margin | Content |
  |---|---|---|---|---|
  | 1440 | 12 | 24 | 96 (auto) | 1248 (82px cols) |
  | 1280 | 12 | 24 | 64 | 1152 |
  | 1024 | 12 | 20 | 40 | 944 |
  | 768 | 8 | 20 | 32 | 704 |
  | 390 | 4 | 16 | 20 | 350 |

  Column starts at 1440: n × 106px.
- **Anchors:** `scroll-margin-top: 96px`. Ids: `#platform`, `#solutions` (audience), `#security`, `#pricing`, `#faq`, `#demo`.
- **Radii (concentric rule: inner = outer − padding):** chips/tags/status pills 4, controls/inputs/buttons/icon tiles 8, cards and product panels 12, frames/large panels/media 16, 999 only for round nodes, avatars and the single hero eyebrow capsule. Nothing else.

### 3.4 Elevation, glow, texture

- **e1 (cards):** `surface-1`, 1px `line-2`, `inset 0 1px 0 rgb(255 255 255 / .04)`.
- **e2 (raised):** `surface-2`, 1px `line-3`, `inset 0 1px 0 rgb(255 255 255 / .06)`, `0 24px 48px -12px rgb(0 0 0 / .6)`, `0 0 0 1px rgb(0 0 0 / .4)`.
- **e3 (glass on photo):** `rgb(8 13 21 / .78)`, `backdrop-filter: blur(20px) saturate(140%)`, 1px `rgb(255 255 255 / .10)`, `inset 0 1px 0 rgb(255 255 255 / .08)`, `0 30px 60px -20px rgb(0 0 0 / .7)`.
- **Glow (energized only):**
  - Node: `0 0 0 4px rgb(46 230 197 / .14), 0 0 12px rgb(46 230 197 / .55)`.
  - Featured edge: a 2px `--flow` top line + `0 -24px 64px -32px rgb(46 230 197 / .45)`.
  - Never animate `box-shadow` or `filter`.
- **Grain:** only inside photo containers (never a fixed full-page overlay, for performance). A 160×160 SVG `feTurbulence` tile (`baseFrequency .9`, 2 octaves, white at alpha .55) as a data URI, `mix-blend-mode: overlay`, opacity .06.
- **Column guides (backdrop texture, Platform + Pricing + Security only):** `background: linear-gradient(90deg, rgb(255 255 255 / .035) 1px, transparent 1px) 0 0 / 106px 100%`, offset to the content's left edge so lines land on column starts. Masked with `radial-gradient(ellipse 70% 60% at 50% 35%, #000 30%, transparent 100%)`.

### 3.5 Iconography

- **Geometry:** 20px canvas (16 inline, 14 in buttons), 1.5px stroke (1.75 at 14px), round caps and joins, 2px corner radius on rectangles, `currentColor`, no fills except status dots.
- **Tool icons:** File Manager = stacked folders; Due Diligence = document + magnifier; PowerReg = a lattice transmission tower; Agents = a 4-point spark inside a rounded square; Risk Matrix = a 3×3 grid with one filled cell.
- **Assurance icons:** shield-check, a crossed-out neural node, a key with tiers, an ID card + arrow.
- Redraw `assets/icons/*` to these rules where they differ.
- **Icon tile:** 40×40, radius 8, `rgb(255 255 255 / .03)`, 1px `line-2`, icon `text-1`. On parent hover: icon `current`, border `rgb(46 230 197 / .35)`.

### 3.6 Components (all states)

| Component | Default | Hover | Active | Focus-visible | Disabled |
|---|---|---|---|---|---|
| **Button primary** (sm 36 / md 44 / lg 48 tall; padding 14/18/22; radius 8; Inter 500 14/15/16) | `current` bg, `on-current` text, `inset 0 1px 0 rgb(255 255 255 / .4)`, `inset 0 -1px 0 rgb(0 0 0 / .12)`; 14px drawn arrow, gap 10 | bg `current-hover`; arrow `translate: 3px`; one sheen sweep (pseudo, 100deg white .45 band, `translate` −120%→120%, 700ms) | bg `current-press`, `translate: 0 1px` | `outline: 2px solid var(--spark); outline-offset: 3px` (global rule for every interactive element) | bg `#1C3B3A`, text `#5E7C7A`, no hover, `cursor: not-allowed` |
| **Button secondary** | transparent, 1px `rgb(255 255 255 / .18)`, `text-1` | bg `rgb(255 255 255 / .06)`, border .28 | bg .03 | as above | border .08, text `text-4` |
| **Button glass** (on photos) | e3 at blur 12px, border .18 | bg alpha .86 | — | as above | — |
| **Text link** (Inter 500 15/20 `text-1` + 14px arrow) | underline: 1px `currentColor`, `background-size` 0% → 100% (left origin) | underline grows 320ms; arrow +3px | — | outline, radius 4 | — |
| **Inline link** | `current`, underline 1px, offset 3px, at 40% | underline 100% | — | outline | — |
| **Input** (48 tall, radius 8, padding 0 14, Inter 15) | `--input` fill, 1px `--line-strong`, placeholder `text-3`; label Inter 500 13/16 `text-2`, 8px above | border `#7A8696` | — | border `current` + `0 0 0 3px rgb(46 230 197 / .18)` + outline | opacity .5 |
| **Input error** | border `critical`; message 13/18 `critical` with a 14px alert icon; `aria-invalid` + `aria-describedby` | — | — | — | — |
| **Chip** (24 tall, radius 4, padding 0 8, Micro) | `rgb(255 255 255 / .04)`, 1px `line-2`, `text-2` | interactive only: border `line-3` | — | outline | — |
| **Badge "MOST POPULAR"** | Micro `current` on `rgb(46 230 197 / .12)`, border .30, 6px lit node | — | — | — | — |
| **Status pill** (UI, 20 tall, radius 4, Geist Mono 500 10/12) | see 3.1 | — | — | — | — |
| **Card** (e1, radius 12, padding 24 / 32 lg) | — | interactive only: border `line-3` + spotlight (cursor radial `rgb(46 230 197 / .07)`, 240px, plus a 1px border highlight via a masked `::after` at .35); `@media (hover:hover) and (pointer:fine)` | — | `:focus-within` outline on card | — |
| **Tabs** (Audience 768–1023) | tablist 40 tall, `surface-1`, 1px `line-2`, radius 8, padding 3; tab 34 tall, radius 6, UI 13/16 `text-2` | `text-1` | — | inset outline | — |
| **Tab selected** | `surface-3`, `text-1`, 6px lit node before label, `inset 0 1px 0 rgb(255 255 255 / .06)`; WAI-ARIA tabs, arrows/Home/End | — | — | — | — |
| **Accordion** | see FAQ (§5.11) | — | — | — | — |
| **Skip link** | hidden until focused; then top-left 16/16, 40 tall, `text-1` bg, `night-0` text, radius 8 | — | — | — | — |

---

## 4. Energy motif system ("Live Line")

A small, consistent vocabulary borrowed from single-line diagrams. Use nothing outside this list.

| Element | Geometry | De-energized | Energized |
|---|---|---|---|
| **Spine** (main bus) | 1px vertical line at `left: var(--gutter)/2` (48px at 1440; 32px at 1280; hidden <1280), spanning each numbered section and the logos strip | `line-2` | `::after` filled with `--flow-v`, `transform-origin: top`, `scale: 1 0 → 1 1` via `animation-timeline: view()`, `animation-range: cover 5% cover 55%`. Plus a 3px-wide sibling at opacity .35 with a static `blur(2px)` (cheap glow; only its `scale` animates) |
| **Node** | 9px circle on the spine, centred on the eyebrow's cap height | 1px `line-3` ring, `night-0` fill | lit layer (`current` fill + node glow) fades in (opacity only) at `view()` `entry 80%–entry 100%` |
| **Tap** | 1px horizontal line from the spine to the eyebrow start (gutter/2 − 8px) | `line-2` | `--flow`, `scale: 0 1 → 1 1`, with the node |
| **Packet** | 2×48px vertical (or 48×2 horizontal) gradient `transparent → current-hi → transparent` | — | `translate` along its line, linear infinite (spine 3.2s, bus 4.8s); 1–2 per viewport max |
| **Busbar** | 2px horizontal line (Tools, Workflow steps) with 1px vertical taps 24px long | `line-2` | `--flow` scaleX on view; taps light with their card |
| **Catenary span** | SVG `M0 0 Q W/2 S W 0`, sag S = 10px per 600px, 1px `current` at .35 + dash packet (`stroke-dasharray: 60 1400`) | — | used on the hero→logos seam and the footer only |
| **Ground** | 3 stacked lines 16/10/4px wide, 3px apart, `line-3` | — | terminates the spine at the footer top |
| **Traced wires** | SVG paths drawn over real wires in a photo (hero, testimonial) | — | see §5.2 / §5.8 |

- **Section label (with every numbered section):** `[node]──tap──  § 02  ·  PLATFORM`. "§ 02" is Label in `current`; the CMS eyebrow is Label in `text-2`.
- **Numbering:** computed in `section-renderer.tsx` by counting numbered types in order. Hero and logos are not numbered.
- **Below 1280:** no spine. The label keeps its node + a 16px tap, inline before "§".
- **Defaults:** without `animation-timeline` support or under reduced motion, everything is drawn **fully energized and static**. Put the initial `scale: 1 0` inside the `@supports` + `no-preference` block so the default is visible.
- **Glow budget per viewport:** energized lines + max 3 lit nodes + 1 packet + the primary button. Nothing else glows.

---

## 5. Section-by-section

> **Intended page order** (the `sections` array is CMS-editable; move `customers` above `about` in the CMS):
> Hero → Logos → §01 About → §02 Platform → §03 Workflow → §04 Audience → §05 Testimonial → §06 Security → §07 Pricing → §08 FAQ → §09 Demo.

### 5.0 Photography: one grade, one shoot

**Night duotone stack**, identical everywhere:

```css
.photo{position:relative;overflow:hidden;isolation:isolate;background:#9CC9D1}              /* highlight colour */
.photo img{filter:grayscale(1) contrast(1.12) brightness(var(--exposure,.8));mix-blend-mode:multiply}
.photo::before{content:"";position:absolute;inset:0;z-index:1;background:#07111A;mix-blend-mode:lighten} /* shadow floor */
/* z2 optional energy light (hero, testimonial): radial rgb(46 230 197/.14) mix-blend-mode:screen */
/* z3 placement scrim (gradients of --night-0)  ·  z4 grain  ·  z5 SVG wires  ·  z6 content */
```

- `grayscale(1)` erases every warm sunset or light-pollution cast before tinting, so warm and night frames converge on one duotone (`#07111A` → `#9CC9D1`).
- Exposure normalises high-key daylight frames.
- CMS images: request `.width()` matching the rendered size plus a 2× srcset.
- Every photo gets a `FIG.` caption **[code]** (Micro, `text-3`; on glass, `text-2`).
- Daylight people shots are never full-bleed.

| Placement | Pexels id | Crop / position | `--exposure` | Scrim |
|---|---|---|---|---|
| Hero | 10890454 towers + stars | wrapper `scale: -1 1` (big tower moves right); `object-position` 50% 50% (≤767: 0% 50%, pre-flip) | .85 | see 5.2 |
| About feature | 12956302 offshore technicians | 3:4, 45% 50% | .80 | bottom 30%: `night-0` .6 → 0 (under tag) |
| About support A | 35105443 aerial solar | 60% 60% | .80 | none |
| About support B | 10972986 wind on ridge | 50% 55% | .90 | none |
| Workflow band | 9893731 top-down panel rows | cover 50% 50% | .55 | uniform .82 + 160px fades to 1 top/bottom |
| Video poster (CMS `posterImage`) | 28912010 substation | 16:10, 35% 40% | .80 | uniform .35 + radial .55 at centre |
| Audience 1 | 4254166 inspectors | 50% 30% | .55 | card scrim (5.7) |
| Audience 2 | 10375908 blueprint review | 40% 40% | .50 | card scrim |
| Audience 3 | 5387258 signing | 50% 50% | .45 | card scrim |
| Testimonial | 27670724 offshore wind | wrapper `left: -36%; width: 136%` (crops the vent object out) | .80 | see 5.8 |
| Demo | 11219000 turbine dusk | 50% 50% | .85 | see 5.12 |
| Footer | 36566099 towers sunset | 50% 70% | .70 | mask fade from top |

Unused: 8636622, 8787089. **CMS edit for the lead:** replace the hero, about, poster, audience and demo assets with the ids above.

### 5.1 Header

- **Layout:** fixed, 76px tall at ≥1024 (64px below). Content row 1248.
  - Logo (the mandated SVG, unaltered) rendered at **131×48** (≥1024) / **109×40** (<1024).
  - CMS nav is centred on the viewport (absolute `left: 50%`): UI 14/20 `text-2`, gap 32, each link a 36px-tall target. Hover `text-1`. The active section (optional tiny IO island) gets a 4px lit node 6px below the label.
  - Right group: "Log in" **[code label]** as a text link (UI 14, `text-2`), gap 24, then the primary **sm** button (settings `headerCtaLabel`).
  - **As built (2026-12-07): destinations copied from the old site.** "Book a demo" opens the HubSpot scheduler in a
    new tab (screen readers hear "(opens in a new tab)"); "Log in" goes to app.contractpower.ai/login. The
    settings fields still hold "#demo"/"#" (the live site reads them); `lib/utils/site-links.ts` swaps them.
    Full button map: research/redesign/forms-old-vs-new.md.
  - **As built (2026-12-09): the button reads "Get a demo"**, the old site's header label ("Get a Demo →"), in our
    sentence case; the button keeps its own arrow. Header only: the hero's second button reuses the same
    settings label and stays "Book a demo", as the old hero's does. The settings field still holds "Book a demo"
    (the live site shows it); `headerCtaLabel()` in `lib/utils/site-links.ts` swaps it for the header.
- **Top state:** transparent, plus a hero scrim gradient `night-0` .45 → 0 over 160px behind it.
- **Scrolled state, pure CSS:**
  - A `::before` layer (`rgb(5 8 14 / .72)` + `backdrop-filter: blur(16px) saturate(160%)` + bottom 1px `line-1`) animates opacity 0→1 via `animation-timeline: scroll(root)`, `animation-range: 0 80px`.
  - A 1px `--flow` **charge line** on the header's bottom edge: `scale: 0 1 → 1 1` over `scroll(root)` (reading progress as "charge").
  - Unsupported: `::before` is always on and the charge line is hidden.
- **Mobile (<1024):**
  - Logo, then the primary sm CTA and a 40×40 menu button (two 18px lines, 1.5 stroke, morphing to ×; `aria-expanded`, `aria-controls`).
  - Sheet: opaque `night-0`, full height below the header. Links in Display M at stretch 112%, each prefixed with a Micro index "01–03" **[code]**, separated by 1px `line-1`, rows 72 tall.
  - Bottom: "Log in" secondary + CTA primary lg, full width.
  - Focus trap, Esc closes and returns focus, body scroll lock.
  - **As built (2026-12-03):** the header is the floating pill (`.nav-pill`, 0.9 panel + `backdrop-filter:
    blur(16px) saturate(140%)` so text never reads through it). Inside the Platform features tour, at
    every width, the header slides up (280 ms, none with reduced motion) and the tour's chapter bar sticks
    at 12px in its place: one bar, not two (`data-tour-reading` on `<html>`, set by
    `tour-nav-hooks.ts` while the tour spans the top of the screen). It stays when the menu is open or
    when keyboard focus is inside it (`:has(:focus-visible)`; a link focused by a mouse click does not
    count, which is what kept it on screen after "Book a demo" before).
  - **Chapter bar sizes to its room** (container queries on `.ft-nav`): ≥1120px every chapter by name;
    480–1119px numbered circles with the current chapter named (names stay for screen readers, `title`
    on hover); <480px one button "05 PowerReg ⌄" (`aria-expanded`) that opens the full list (Esc and a tap
    outside close it). Nothing is cut off; the sideways scroll + edge fade remains only as a fallback.
- **Same-page links (`#demo` for the "Explore…"/"Talk to us" links, `#pricing`, chapters, skip link):** scrolled by `hash-link-fallback.tsx`, not
  the Next.js router, which ignores a click whose hash is already in the address bar.
- **1280:** nav gap 28.
- **1024–1279:** nav left-aligned 48px after the logo (no viewport centring), gap 24; "Log in" stays.

### 5.2 Hero

- **Purpose:** the grid at night comes alive, and a cited answer proves the product in one glance.
- **Box:** `min-height: clamp(760px, 100svh, 980px)`. Content is bottom-aligned with 72px padding-bottom; at 1440×900 the H1 top lands at about y 200.
- **Image (LCP):**
  - `next/image` with `priority`, `sizes="100vw"`, quality 70, opaque from frame 1.
  - Inside a wrapper with Ken Burns (`scale` 1→1.06, 24s, alternate). The **wrapper also contains the SVG**, so the wires stay registered.
- **Scrim (z3):**
  - `linear-gradient(90deg, night-0/.92 0%, /.80 38%, /.35 62%, /.15 100%)`
  - plus `linear-gradient(0deg, night-0 0%, transparent 30%)`
  - plus the top header gradient.
  - Energy light: `radial-gradient(40% 50% at 72% 30%, rgb(46 230 197 / .14), transparent 70%)`, screen.
- **Traced wires (z5):**
  - `<svg viewBox="0 0 2400 1600" preserveAspectRatio="xMidYMid slice">` (≤767: `xMinYMid slice`). `slice` reproduces `object-fit: cover`, so paths authored in **original image pixels** stay on the real wires at every viewport. The flip is inherited from the wrapper.
  - Starting coordinates (original image px):
    - Shield wire `M960 564 Q1420 290 1850 0`
    - Conductor A `M1000 650 Q1130 1000 1265 1010`
    - Conductor B `M900 680 Q1080 1060 1265 1050`
    - Far span `M1410 1002 Q1485 1000 1560 960 L1734 948 Q1827 955 1920 912 L2148 912 Q2274 905 2400 845`
  - **Calibrate** with a `?calibrate` dev flag that shows the paths at 100% red over the photo.
  - Stroke: 1px `current` at .55 + a duplicate 6px stroke at .12 (glow without filters). SVG `mask: linear-gradient(90deg, transparent 30%, #000 50%)` keeps every line clear of the text column.
  - Packets: `stroke-dasharray: 80 2400`, dashoffset loop 3.6s linear, staggered −1.2s. Max 3.
- **Left column (cols 1–8, 824px):**
  - **Eyebrow capsule:** 28 tall, glass e3 at blur 12, radius 999 (the only capsule on the page; all other chips are radius-4 rectangles), padding 0 12. A 6px live node with a ping ring, then the CMS eyebrow in Label `text-1`.
  - 24px gap. **H1:** Display XL `text-1`, CMS heading, `max-width: 824`.
  - 28px gap. **Sub:** Lead `text-2`, `max-width: 520`.
  - 40px gap. **CTAs:**
    - CMS `primaryCta` → primary **lg** ("See the platform").
    - Secondary **lg** glass button reusing **settings** `headerCtaLabel/Url` ("Book a demo"). This is a deliberate reuse of site settings, not new copy.
    - Gap 12.
- **Instrument strip** (72px below the CTAs, full content width):
  - Top hairline `line-2` across 1248. Cols 1–8 hold the CMS stats as 3 equal cells (274px), each with a 1px `line-1` left divider (none on the first), padding 20 24 0 0.
  - Value: Numeral M `text-1`. Label: Micro `text-3`, 8px gap.
  - **Count-up only if the value starts with digits** ("14 DAYS" counts 0→14; "SOC 2" and "CITED" render static).
  - The hairline gets one packet travelling left→right every 6s and continues through the hero's bottom fade as the **catenary seam** into the logos strip.
- **Answer card** (cols 9–12, 400 wide, bottom edge sitting on the strip hairline; a 9px lit node where its left border meets the line):
  - e3, radius 12, padding 20.
  - Row: Micro `text-2` "ASK · PORTFOLIO" **[code]** + chip "CITED" in `current`.
  - Question (Inter 500 14/20 `text-1`): "Is buyer-directed curtailment compensated after Year 3?"
  - Answer (Body S `text-2`, 3 lines): "Yes. Up to 500 MWh per contract year at the PPA price; curtailment beyond the cap is uncompensated."
  - Citation chip: Geist Mono 12 `current`, "Sunridge Solar + Storage · PPA § 8.4(b) · p. 31 →".
  - Footer Micro `text-2`: "Answered from 3 agreements".
  - **No float.**
- **Caption:** FIG caption bottom-right above the strip: "FIG. 01 — TRANSMISSION CORRIDOR, NIGHT".
- **Motion:**
  - The H1 and image don't animate in.
  - Wires draw (dashoffset) over 1400ms from 300ms.
  - Eyebrow, sub, CTAs, strip and card stagger in: opacity + 12px, 700ms, delay 120 + i×80ms.
  - Answer lines appear one by one from 1000ms.
- **Responsive:**
  - 1280: H1 76; card 368.
  - 1024: H1 64; card hidden (it reappears in Platform).
  - 768: H1 56; stats 3 cells across 704.
  - 390: H1 40 (balanced, no forced breaks); bottom-heavy scrim `linear-gradient(0deg, night-0 0%, /.88 45%, /.2 75%)`; CTAs full width stacked; stats as a 3-row list with hairlines.

### 5.3 Client logos

- **Layout:** a static **hairline grid, not a marquee**. Four logos in a marquee repeat visibly, which is a junior tell. It also removes the WCAG 2.2.2 burden.
  - Row 1248 wide with top and bottom 1px `line-1`, 120 tall.
  - `grid-template-columns: 1.3fr repeat(n, 1fr)`. Cell 1 is the CMS caption (Micro `text-3`, max 220, vertically centred). Logo cells are separated by `line-1` verticals.
  - The top border is the energized seam from the hero (one packet).
- **Logo treatment:**
  - `filter: brightness(0) invert(1)`, opacity .56. Hover (if `url`): opacity 1 + cell bg `rgb(255 255 255 / .02)`, 200ms.
  - **Optical sizing:** h = √(3400 / aspect), clamped 20–36px. From the files: Arevon 28×123, Catalyze 31×109, Envision 34×100, Madison 27×126, EDF 36×79. Compute from Sanity asset metadata dimensions.
  - Ask the client for SVG/mono logos: Catalyze's white inner square flattens into a silhouette.
- **≥7 logos:** switch to a marquee (two tracks, the second `aria-hidden` + `inert`, `translate` −50% over 40s linear) with a 32×32 pause/play button **[code: "Pause logos"/"Play logos"]** at the right end. Pauses on hover/focus; reduced motion shows the static grid.
- **Responsive:**
  - 1024: caption cell 1fr.
  - 768: caption full-width row above, logos 4-up (cells 88 tall).
  - 390: caption above, 2×2 grid with hairlines, 80-tall cells.
- **As built (2026-12-03): the marquee.** Nine logos: the six CMS logos plus MN8 Energy, Atlas Renewable
  Energy and EDF (from the client's current site, code-owned in `assets/logos/` until launch because the
  live site shares the dataset; skipped once the CMS has a logo with the same first word). Caption cell
  240px with the 32×32 pause button (`aria-pressed`) on the left from 1024, a row above below that; the
  track runs `translate` −50% over 4.5 s per logo (≈40 s, ~39 px/s), pauses on hover; the copy is
  `aria-hidden` + `inert`; reduced motion shows one still, wrapped list and no button. MN8 (a solid
  box) is drawn at 0.8× its optical size.

### 5.4 §01 About (CMS `aboutCollageSection`)

- **Text column (cols 1–5):**
  - Section label, then 24px, then H2 (Display L).
  - 32px, then paragraph 1 in Lead `text-2`. 16px, then paragraph 2 in Body `text-2`.
  - 32px, then the agreement-type chips **[code: PPA · LGIA · O&M · BESS · ISO TARIFFS]**, gap 8.
  - 40px, then the CMS CTA as a text link.
- **Collage (cols 7–12, 612×496, top aligned with the H2):**
  - Feature tile 372×496 (radius 12) on the left.
  - Two tiles 216 wide on the right (x 396): A is 264 tall, B is 208 tall, 24 gap.
  - Each tile gets a glass tag top-left (radius 4, padding 4 8, Micro `text-2`, a 5px node first):
    - "O&M · OFFSHORE" **[code]**
    - "SOLAR · UTILITY-SCALE" **[code]**
    - "WIND · ONSHORE" **[code]**
  - Below, at y 520: a hairline `line-1` across 612, then a 12px row with the CMS `collageCaption` (Micro `text-3`) left and "FIG. 02–04" right.
- **Motion:** tiles reveal with 60ms stagger (opacity + 16px, view()). Feature image inner `scale` 1.04→1 over the same range.
- **Responsive:**
  - 1280: collage 564 wide, scaled proportionally.
  - 1024: text cols 1–6, collage cols 7–12 (452), tags shorten to the type only.
  - 768: stacked; collage full 704 (feature 428×520 + right stack 252).
  - 390: stacked; feature 350×420, supporting tiles side by side 167×160.

### 5.5 §02 Platform (CMS `platformSection`)

- **Background:** `night-1` + column guides + `--pool` behind the window.
- **Header row:**
  - Cols 1–6: label, H2.
  - Cols 8–12, bottom-aligned: body (Lead `text-2`), 24px, then bullets (Body `text-1`, each with an 8px open "breaker" square, 1px `current`), gap 12, then 32px, then the CMS link as a text link.
- **Caption row** (64px below, 32 tall): CMS `previewLabel` in Micro `text-3` left; CMS `previewBadge` as a chip right.
  - **CMS edit for the lead:** "REAL DASHBOARD" → "ILLUSTRATIVE DATA". The UI is fictional, and the badge must not claim otherwise. Do not hard-code over it.
  - `dashboardImage` is no longer rendered.
- **Product window** (1248×704, HTML/CSS, `role="img"`, `aria-label="Illustrative ContractPower compliance view with sample data"`, inner `aria-hidden`):
  - Frame: radius 16, `surface-1`, e2, 1px `line-3`, and a 1px top highlight `linear-gradient(90deg, transparent, rgb(46 230 197 / .4), transparent)`.
  - **Must not reproduce the layout or numbers of `assets/figma-refs/platform/compliance-dashboard.png`.**
  - **Title bar** (44 tall, `#0A0F18`, bottom `line-1`):
    - Breadcrumb Inter 13 `text-3`: "Westline Renewables / Compliance / **Executive view**" (last item `text-1`).
    - Right: search field 280×28 (radius 6, `surface-2`, `line-2`) with "Ask across 312 obligations…" and a `⌘K` key cap; avatar stack of three 22px circles (initials MK, AR, JT).
  - **Sidebar** (208 wide, `#0A0F17`, right `line-1`, padding 12):
    - Micro group labels "WORKSPACE" / "PORTFOLIO".
    - Items 32 tall with 16px icons, Inter 13: Overview, **Executive compliance** (active: bg `rgb(46 230 197 / .08)`, 2px `current` left bar, `text-1`), Obligations `312`, Calendar, Risk matrix, Due diligence, File manager, PowerReg.
    - Bottom switcher: "6 projects · 1.38 GW".
  - **Main** (padding 24):
    - Row 1: "Executive compliance" (Inter 600 18/24) + "Q3 2026 · all projects" (12 `text-3`). Right: filter chips 28 tall "Portfolio: All ▾" · "Period: Q3 2026 ▾" · "Owner: Any ▾" + a secondary sm "Export".
    - Row 2: 4 KPI tiles (gap 16, 96 tall, radius 12, `surface-2`), each with a Micro label, Numeral M value, a 12px delta and a 72×24 sparkline (1.5 stroke):

      | Label | Value | Delta | Sparkline |
      |---|---|---|---|
      | PROJECTS | 18 | +2 QoQ | — |
      | OBLIGATIONS TRACKED | 312 | +41 | — |
      | OVERDUE | **5** (`critical`) | −3 | critical |
      | DUE ≤ 30 DAYS | **23** (`high`) | — | — |

    - Row 3, left panel (≈612): "Obligations needing action" table.
      - Micro header row: STATUS / OBLIGATION / SOURCE / OWNER / DUE.
      - Rows 52 tall, separated by `line-1`. Title 13 `text-1` + project 12 `text-3`; source as a mono 11 `current` chip; due 12, right-aligned, in the status colour.

      | Status | Obligation | Project | Source | Owner | Due |
      |---|---|---|---|---|---|
      | CRITICAL | Annual availability guarantee report | Sunridge Solar + Storage | BESS Services Agmt § 7.2(a) | MK | Overdue 4 d |
      | HIGH | Letter of credit renewal | Hollow Creek Wind | LGIA § 11.4 | AR | in 6 d |
      | HIGH | Curtailment notice, 48 h window | Cedar Flats BESS | PPA § 8.4(b) | JT | in 9 d |
      | MEDIUM | Insurance certificate renewal | Mesa Ridge Solar | Site Lease § 14.3 | SL | in 21 d |
      | LOW | REC transfer confirmation | Greyhaven Offshore Wind | PPA § 9.6 | DN | in 34 d |

    - Row 3, right panel (≈380), stacked:
      - (a) "Next 90 days" timeline: a 1px bus with OCT / NOV / DEC ticks (Micro), a `current` TODAY marker with a ping, and 9 status-coloured 7px nodes.
      - (b) "Ask ContractPower" card: question "When is the Sunridge availability report due?"; answer "Within 30 days of each COD anniversary: 14 Oct 2026."; chips "BESS Services Agmt · § 7.2(a) · p. 18" and "Open clause →".
- **Tools** (120px below):
  - Header row: CMS `toolsHeading` (Display M, cols 1–7) + right Micro `text-3` "5 MODULES · ONE WORKSPACE" **[code]**.
  - 40px gap, then a busbar across 1248 and 5 cards (236.8×216, gap 16, e1, padding 24), each hung from a 24px tap aligned to its icon-tile centre (x +44).
  - Card contents: icon tile (40), a Micro index "01–05" `text-3` top-right **[code]**, then 24px, Title M, 8px, Body S `text-2`.
  - Spotlight hover; the tap and node light on hover, and a packet drops down the tap.
- **Motion:**
  - Window: opacity + 24px on view.
  - KPIs count up once (900ms); rows stagger 50ms; the timeline draws 800ms, then nodes pop (`scale` .6→1) with 60ms stagger.
  - The answer reveals line by line.
  - The busbar energizes on view.
- **Responsive:**
  - 1280: window 1152×680.
  - 1024: sidebar becomes a 56px icon rail; the right panel stacks under the table; the window grows taller to fit.
  - 768: no title-bar search; KPIs 2×2; table drops Owner and the project line.
  - 390: a purpose-built mobile composition (350 wide, radius 12): slim header "Executive compliance", KPIs 2×2 (167×84), 3 obligation rows as compact cards, then the Ask card. Never a shrunken desktop.
  - Tools: 1024 → 3+2 grid (bus hidden, taps kept); 768 → 2 cols; 390 → 1 col, horizontal rows (icon left, text right) on a vertical bus at x 0.

### 5.6 §03 Workflow band (CMS `videoOverviewSection`)

- **Background:** full-bleed graded 9893731. The diagonal panel rows read as a quiet "flow" texture.
- **Row 1:**
  - Cols 1–6: label, H2 (Display L).
  - Cols 8–12: a video card 506×316 (radius 16, 1px `line-3`, CMS poster graded). Centred 72px play button: `#EEF2F6` fill, 20px `night-0` triangle, a `0 0 0 8px rgb(238 242 246 / .08)` halo, and a 96px conic `--flow` ring rotating (`rotate`) every 8s, masked to 1px.
  - Below the card (12px): CMS `playLabel` (UI `text-1`) + `playCaption` (Caption `text-3`).
  - Poster tag "FIG. 05 — SUBSTATION". The existing dialog opens the video.
  - **No `videoUrl`:** omit the card; the H2 spans cols 1–8.
- **Row 2 (120px below), steps:**
  - A 2px busbar across 1248 with nodes at x 0 / 424 / 848 and a terminal chevron at 1248.
  - A packet runs left→right in 4.8s, and the nodes light in sequence at 0 / 33 / 66% of the cycle.
  - Each step (cols span 4, padding-top 32):
    - CMS `label` in Label `current`.
    - 12px, then the description in Title M sized 24/30 `text-1`, max 340.
    - 24px, then a glass vignette 400×148 (e3, radius 12, padding 16, Inter 12/16) **[code]**:
      - **01:** 3 file rows ("Sunridge_PPA_executed.pdf · 142 pp ✓ Indexed", "HollowCreek_LGIA.pdf · 88 pp ✓ Indexed", "CedarFlats_O&M_v3.pdf · 64 pp · Indexing 72%" with a 2px progress bar).
      - **02:** a question field "What notice is required before curtailment?", then 1 answer line + chips "PPA § 8.4(b) · p. 31", "O&M § 5.2 · p. 12".
      - **03:** obligation "Curtailment notice, 48 h" · owner JT · "Due 14 Oct" · a "Reminder 7 days before" toggle (on, `current`).
- **Responsive:**
  - 1280: video card 470.
  - 1024: the card stacks under the H2 (full 944, 16:9); steps stay 3-up and vignettes scale to 292 wide.
  - 768 and 390: steps stack on a vertical bus at x 0, content indented 32; vignettes full width.

### 5.7 §04 Audience (CMS `audienceSection`, id `#solutions`)

- **Header:**
  - Cols 1–6: label (CMS `selectorLabel` as the eyebrow), H2.
  - Cols 8–12: Lead `text-2` "One workspace, three ways in." **[code, optional]**. Omit if the lead prefers.
- **Cards** (3 × 400×560, gap 24, radius 16; the whole card is the link via a stretched `::after`; focus ring on the card):
  - Graded photo; scrim `linear-gradient(180deg, night-0/.15 0%, /.35 40%, /.92 72%, night-0 100%)`.
  - Top-left glass chip: "01 — " **[code]** + CMS `role`.
  - Top-right **telemetry chip** (glass, 200 wide, padding 12, always visible) **[code]**:
    - (1) "NEXT 30 DAYS · 23 obligations" + a 6-bar mini chart.
    - (2) "DATA ROOM · 96 / 100 PDFs reviewed" + a progress bar.
    - (3) "RISK MATRIX · 3 high · 7 medium" + dots.
  - Bottom block (padding 28): CMS title in Title L (honour `\n`), 12px, description Body `text-2`, 20px, CMS link as a text link.
  - **Hover:** photo `scale` 1→1.04 (700ms), a 1px `--flow` top edge draws left→right (`scale` X, 480ms), spotlight.
- **Responsive:**
  - 1280: 368×520.
  - 1024: 296×480, title 26.
  - 768: tabs (3.6) + a single 704×440 card.
  - 390: 3 stacked cards 350×440, all visible, no tabs.

### 5.8 §05 Testimonial (CMS `testimonialSection`)

- **Full-bleed band:** min-height 760.
  - Scrim `linear-gradient(180deg, night-0 0%, /.55 22%, /.20 45%, /.75 62%, night-0 100%)` + `linear-gradient(90deg, /.70, transparent 60%)`.
  - The horizon sits at about 46%.
- **Traced line:**
  - `viewBox="0 0 2400 1802" slice`, a horizon "export cable" `M520 834 L2400 834` (1px `current` .45) with one packet every 6s.
  - **Aviation lights:** about 8 3px `#FF5A4E` dots at the nacelle tops (y ≈ 700; calibrate), blinking in sync (opacity, 2s cycle). Offshore farms really do this. These are the only red on the page.
- **Content:**
  - Top (in the sky, cols 1–6): label (CMS `label`), H2 in Display M.
  - Bottom (over the sea, cols 1–9):
    - An opening-quote SVG 32×24 in `current`.
    - 20px, then the quote in Quote `text-1`, max 900.
    - 40px, then the author row: 48px avatar (CMS initials, Geist Mono 14 on `surface-2`, 1px `current` ring at .4), 16px, name (Inter 600 16 `text-1`) above role (Body S `text-2`, honour `\n`), a 1px × 32 `line-3` divider, then the CMS company logo at 36px height (white filter, .72 opacity).
  - FIG tag "FIG. 06 — OFFSHORE WIND, IRISH SEA".
- **Responsive:**
  - 1024: quote 36.
  - 768: band auto height, padding 112.
  - 390: the photo crop centres the turbines; quote 26/34; author row wraps (logo on its own line).

### 5.9 §06 Security + Integrations (CMS `securitySection`, id `#security`)

- **Upper:**
  - Cols 1–5: label "§ 06 · SECURITY" **[code eyebrow]**, H2, 24px, body (Lead `text-2`, max 440), 32px, CMS CTA as a secondary md button.
  - Cols 7–12: a 2×2 grid of assurance cards (294×184, gap 24, e1, padding 24):
    - Icon tile + Micro "CONTROL 01–04" **[code]** top-right.
    - 20px, Title M. 8px, Body S `text-2`.
    - Spotlight hover.
  - Column-guides texture.
- **Integrations (128px below):**
  - CMS `integrationsLabel` (Label `text-2`), centred, with 1px `line-1` rules filling either side.
  - 40px, then a **hub diagram** 1248×264:
    - Hub card centred (220×88, e2, radius 12, the mandated logo at 131×48, a lit node on each side).
    - 3 integration tiles left (x 0, 200×64, 36 vertical gap) and 3 right (x 1048). Tiles are e1, radius 8, with the brand-colour icon at 24px + name (UI `text-1`); brand colour is kept because these are product facts, not social proof.
    - Connectors: SVG `M200 y C357 y 357 132 514 132` (mirrored on the right), 1px `line-2`, with packets flowing **into** the hub (3.2s, 0.4s stagger).
- **Responsive:**
  - 1280: the grid fits 556; the diagram is 1152.
  - 1024: the 2×2 assurance grid moves full width below the text (cards 462×168).
  - 768: hub on top, a horizontal bus, then tiles 3×2.
  - 390: tiles 2×3 (165×56), connectors hidden, a bus line above the grid.

### 5.10 §07 Pricing (CMS `pricingSection`, id `#pricing`)

- **Background:** `night-1` + column guides.
- **Header:**
  - Cols 1–6: label "§ 07 · PRICING" **[code]**, H2.
  - Cols 8–12, bottom-aligned: intro in Lead `text-2`.
- **Plans** (64px below):
  - One joined container (1248, 1px `line-2`, radius 16, `surface-1`) with 3 cells divided by `line-2`.
  - The **highlighted** cell (CMS flag) is a raised overlay extending 16px above and below the container: `surface-2`, 1px `rgb(46 230 197 / .28)`, radius 16, a 2px `--flow` top edge, featured glow.
  - Cells are flex columns with padding 40 and equal heights. The raised cell uses padding 56 top and bottom (40 + the 16px overhang), so name rows, price baselines and CTAs land level across all three. The badge sits on the name row and never pushes content down.
- **Cell order:**
  1. Name in Title M, size 22; the badge "MOST POPULAR" **[code]** on the right if highlighted.
  2. 28px, price in Numeral L, `tabular-nums`. 6px, then CMS `period` in Body S `text-3`.
  3. 28px, **capacity meter:** Micro "CAPACITY" **[code]** `text-3`, 8px, then 10 segments (6 tall, gap 3, radius 1; unlit `rgb(255 255 255 / .08)`; lit share one `--flow` gradient). 3 / 6 / 10 lit by plan order.
  4. 16px, CMS `limits` in Geist Mono 13/20 `text-1`, each with a 5px node.
  5. 28px hairline.
  6. CMS `features` in Inter 15/22 `text-2`, each with a 14px check (`current`, 1.75 stroke), gap 12.
  7. `margin-top: auto`, 32px, then the CMS CTA, full-width lg: primary if highlighted, else secondary.
- **Footnote** (48px below, centred): Label `text-2`. Split CMS text on " · " and join with 4px `current` nodes.
- **Responsive:**
  - 1280: padding 32.
  - 1024: padding 24, price 48.
  - 768 and 390: three separate stacked cards (gap 16, radius 16), no overhang, highlighted keeps its edge and glow; price 44 at 390.
- **As built (2026-12-09): the old site's Monthly / Annual switch and button wording.**
  - Centred row 40px under the intro: "Monthly" · switch · "Annual" · chip "Save 20%" (CMS `monthlyLabel`,
    `annualLabel`, `saveLabel`). The switch is a `<button role="switch">` (48×28 pill; off: `input` with a
    `line-strong` border; on: `current` with an `on-current` knob), named by the Annual label and the chip.
    Annual is on first, as on the old site and as the server renders it.
  - Each plan renders both values (`price`/`period` and the new `monthlyPrice`/`monthlyPeriod`); the client
    wrapper `pricing-billing.tsx` sets `data-billing` and CSS shows one. A plan without a monthly price
    (Enterprise, annual contract only on the old site too) looks the same in both positions.
  - Monthly: Lite $625, Base $2,750 (the annual price is 20% off), note "per month · cancel anytime" (old site:
    "Billed monthly · cancel anytime"; shortened so the note stays one line and rows stay level).
  - Buttons: CMS `buttonLabel` "Get started", "Start free trial", "Talk to sales" (the old site's wording, our
    sentence case) to `#demo`, the form with the "Book a demo" link, as the old buttons went to its #demo band.
    The shared `cta.label` ("Book a demo") stays for the live site.

### 5.11 §08 FAQ (CMS `faqSection`)

- **Left (cols 1–4), sticky at top 128:**
  - Label, H2, 20px, intro in Body `text-2`.
  - 32px, then the text link "Still deciding? Talk to us" **[code]** → `#demo`.
- **Right (cols 6–12):** top 1px `line-2`. Each item is `<details name="faq">` (exclusive), 1px `line-2` bottom.
  - Summary: min 80 tall, padding 24 0, grid `48px 1fr 32px`.
  - Index: Micro "01–05" **[code]** `text-3`, with a 7px node before it.
  - Question: Title M `text-1`.
  - Icon button: 32×32, radius 8, 1px `line-2`, a 12px plus (1.5 stroke) that rotates 45° when open.
  - **Hover:** row bg `rgb(255 255 255 / .015)`, icon border `line-3`.
  - **Open:** index `current`, node lit, answer in Body `text-2` (max 600, padding 0 32 28 48).
  - Height animates via `::details-content` + `interpolate-size: allow-keywords` behind `@supports`; otherwise it opens instantly.
  - **Focus-visible:** outline on the summary, radius 8.
- **Responsive:**
  - <1024: stacked, not sticky; the list is full width.
- **As built (2026-12-09): the old site's questions.** CMS `questions` (new-site field; the live site still reads
  `items`) holds the old site's seven questions and answers in its order, word for word except em dashes, plus
  "Are answers linked to the source?" written to the same length. The component prefers `questions`; the
  FAQPage JSON-LD uses the same list. Indexes run 01–08.
  - 390: grid `36px 1fr 32px`, question 18/24.

### 5.12 §09 Demo form (CMS `demoFormSection`, id `#demo`)

- **Panel:** 1248×680, radius 16, 1px `line-2`, overflow hidden, two halves of 624.
- **Left: photo 11219000.**
  - Scrim `linear-gradient(0deg, night-0/.94 0%, /.80 45%, /.25 80%)`.
  - FIG tag "FIG. 07 — WIND, DUSK" top-left.
  - Bottom block (padding 48): label, H2 in Display L at 52/56, 20px, intro in Lead `text-2` (max 440).
- **Right: form** (`surface-1`, padding 56, vertically centred):
  - Micro "REQUEST A DEMO" **[code]** `text-3`.
  - 24px, then three CMS-labelled fields (name, work email, company; 20px gap; email `type=email` + `autocomplete`).
  - 32px, then the CMS submit as primary lg, full width.
  - 16px, then Caption `text-3`: "We'll only use these details to arrange your demo." **[code, lead to approve]**
  - **Loading:** a 14px spinning arc + "Sending…" **[code]**; button disabled.
  - **Success:** the form fades (200ms) and is replaced by a 48px node whose ring draws (600ms), "Request received" **[code]** in Title M, and the CMS `successMessage` in Body `text-2`. `role="status"`.
- **Responsive:**
  - 1024: 472 / 472, H2 44.
  - 768: stacked; photo 704×360 with text overlay; form padding 40.
  - 390: photo 350×420 (H2 34); form padding 24; inputs stay 48 tall.
- **As built (2026-12-03): landing.** A jump to `#demo` or `#audit` lands with the label just under the
  header on desktop, and the frame fits the screen (`--demo-fit`: clamp(540px, 100svh − 200px, 680px);
  form padding 32 on screens 820px tall or less). Phones and tablets stack the photo above the form, so
  the jump lands on the form (`--demo-land` in the demo CSS); the phone photo half is 340 tall.
- **As built (2026-12-07): the free audit form.** The developer asked for the old contractpower.ai
  /free-audit form: no demo / audit choice (demos are booked in HubSpot), and its seven questions in its
  order: name and work email, company and project name (two per row once the form column is 480px or
  wider, one column below), "Contract types you'll send" (six chips, pick one or more), "How do you
  track obligations today?" (select, "Choose one"), "Anything we should know" (optional, 2,000
  characters). Button "Claim your free audit"; under the privacy caption a text link "Prefer a live demo
  first? Book a demo" opens the HubSpot scheduler in a new tab (the old site's band paired "Claim your free
  audit" with "Book a Demo" the same way). Our tokens and type, not the old site's look. The frame is now
  taller than the screen on desktop (about 1,190px at 1440); the jump still lands with the label under the
  header.

### 5.13 Footer (CMS `footer` + settings)

- **Top:** `night-0`, 1px `line-1` top border. The spine ends here in the **ground** symbol at x 48. Padding-top 96.
- **Grid:**
  - Cols 1–4: logo at native **161×59**; 24px; CMS `brandDescription` in Inter 15/24 `text-2` (max 300); 32px; CMS CTA as primary md.
  - Cols 7–8 / 9–10 / 11–12: CMS columns. Heading in Micro `text-3`, 20px, links in Inter 14/20 `text-2` with 12px gap and a 24px min target height.
  - Link hover: `text-1` + a 5px node slides in from the left (`translate`, 160ms).
- **Towers band** (96px below): full-bleed 36566099 graded, 280 tall, `mask-image: linear-gradient(180deg, transparent, #000 60%)`, opacity .55, plus a catenary span drawn between two tower tops (calibrated).
- **Bottom bar** overlaid on the band's lower edge: 1px `line-1` top, 64 tall. CMS `bottomText` in Caption `text-3` left; legal links in Caption `text-3` right (hover `text-1`, padding 4 0).
- **Responsive:**
  - 1024: link columns cols 6–12.
  - 768: logo block full width, then 3 columns.
  - 390: stacked; CTA full width; link columns 2-up (the third wraps); bottom bar stacked, left-aligned; band 200 tall.
- **As built (2026-12-09): the old site's footer.** CMS `footer.newSite` (new-site field; the live site still reads
  the fields above) holds the old footer: description "AI-powered contract intelligence built specifically for
  renewable energy asset managers, developers, and their advisors.", the email sales@contractpower.ai (Body S
  `text-3`, 16px under it, a mail link), columns Product / Company / Resources, and the bottom line "© 2026
  ContractPower, Inc. All rights reserved. · Built by a renewable energy veteran who lived the problem." With it
  set there is no CTA button and no legal row (Privacy Policy and Terms of Use sit in Resources), as on the old
  site. Link map and what was left out (Changelog, "All systems operational"): scripts/content/footer.ts and
  research/redesign/forms-old-vs-new.md.
- **As built (2026-12-09): the Compare page's own footer.** On /compare the site footer is replaced by the old
  /compare page's short footer (CMS `footer.newSite.compare`): the company line "ContractPower · AI-powered
  contract intelligence for renewable energy · 1602 Charro St, Encinitas, CA 92024 · bryan@contractpower.ai ·
  contractpower.ai" (15/24 `text-2`, plain text as on the old page), then Caption `text-3` with "Privacy Policy ·
  Terms of Use" (underlined links to our legal pages, same tab, §5.14) and the review and trademark note. `night-0`,
  1px `line-1` top, padding 64/72 (48/56 below 1024), full container width.
  Mechanism: the footer stays in the root layout; `FooterSwitch` (a client leaf reading `usePathname()`)
  picks between the two server-rendered footers, so the server HTML already carries the right one, client
  navigation swaps it, and the 404 keeps the site footer. (Moving the footer into each page would have dropped
  it from the built-in 404.)

### 5.14 Legal pages (CMS `legalSection`; /privacy-policy, /terms-of-use)
- **As built (2026-12-09).** The developer: the footer's Privacy Policy and Terms of Use opened the old site; bring
  them here (the CARRY-OVER launch blocker). Same paths as on contractpower.ai, so outside links keep working
  after the domain moves. Text: the old pages' words, copied in a headless browser into Portable Text
  (`scripts/content/legal/*.json`, built by `page-legal.ts`) and checked word for word against the old pages
  (Privacy 7,068 words, Terms 2,597). Privacy is a Termly export (last updated November 7, 2024): bold paragraphs
  became headings (16 h2, 16 h3), 109 list items, and its three split tables one table (A to L, 12 rows). Terms
  (August 28, 2026) keeps its 19 h2 / 7 h3 and every old section address (#limitation-of-liability…).
  One correction: the heading "AustraliaandNew Zealand" (Termly glitch on the old page) reads "Australia and
  New Zealand". Termly's five em dashes stay: this is the client's legal document, not site copy.
- **Layout.** No photo hero: `section.legal` with the section label "Legal", the h1 (Display M), "Last updated…"
  (Body S `text-3`), a 1px `line-1` rule, then the text in a 760px reading column (Body `text-2`; h2 Title M and
  h3 17/26 semibold in `text-1`; bullets with `text-3` markers; links `text-1` underlined `line-2`, outside links
  in a new tab). The table sits in a bordered box (12px radius, `night-1` head row) that scrolls sideways on
  phones instead of widening the page.
- **Jump links.** Headings take an anchor from their words without the number ("1. Our Services" →
  #our-services; `lib/utils/heading-ids.ts`), and the in-text links were rewritten to match, so the Privacy
  table of contents lands each heading under the fixed header (scroll-margin). Five of its links had no target
  on the old page (#legalbases, #whoshare, #request, #withdrawconsent, #sensitiveinfo) and now go to the section
  they name. Termly's own ids (#infocollect…) are not kept.
- **Not done.** No Termly embed (the old pages have none: the text was pasted into the page), so later policy
  changes are made in the Studio (Legal text), not in Termly.

### 5.15 Put back from the old site (2026-12-10)
- **Why.** The developer's list of things the redesign had dropped from contractpower.ai and that sell the
  product: "fix these". Each one is a NEW field the live site's query never reads (the live home shows the
  seeded `subheading`, `quote`, `description`, `intro`, `features`), set by `patch-home-additions.ts` from
  `scripts/content/home-fields.ts`; the new site shows it instead of (or after) the live field. Wording is the
  old site's (read from its saved bundle), word for word unless noted.

| Item | CMS field (new site only) | Shown |
|---|---|---|
| Hero line naming the documents | `heroSection.lede` | Instead of `subheading`: "AI-powered contract intelligence for PPAs, LGIAs, and ISO filings. Ask questions. Get clause-level answers with exact citations." (the old line's last sentence, "Stop spending weeks…", left out to keep the hero at three lines) |
| Real examples on the role cards | `audienceSection.cards[].detail` | Instead of `description` on the three photo cards (10–50 operating projects; 60 days, 9 contracts, 14,000 pages; the curtailment question). The old cards' text shortened, em dash removed. A number range never breaks at its dash (word joiners, `keepRanges` in the card) |
| Full EDF quote | `testimonialSection.fullQuote` | Instead of `quote`. Four sentences, so the figure gets `is-long`: quote type 20/30, 28/38 from 1024 (the hanging mark follows `--lh-quote`) |
| Result figures | `testimonialSection.results[]` (value, label, source note) | Under the author row: "78%" Faster contract review (vs. manual, per customer feedback) and "10,000+" Energy contracts analyzed (across active portfolios; the old site showed "10K+"). Figure Numeral M above the label, no rules. **Client to confirm both are still true before launch (CARRY-OVER)** |
| SOC 2 report on request | `securitySection.assurances[soc2].detail` | Instead of the card's `description`: "Independently audited security controls. Report available on request." |
| Pricing line | `pricingSection.lede` | Instead of `intro`: "No seat fees for view-only users. No hidden charges per contract. Priced for the way renewable energy teams actually operate." |
| Who each plan is for | `pricingSection.plans[].audience` | Body S `text-2`, 16px under the billing note. From 1024 it reserves 3 lines (2 from 1280) so the capacity meters stay level |
| Enterprise extras | `pricingSection.plans[enterprise].moreFeatures` | After the 3 features: "Dedicated onboarding & migration", "99.9% uptime SLA + audit logs" (5 rows; the other cards keep 3, CTAs stay level) |
| Optional add-ons | `pricingSection.addOnsLabel`, `addOns[]` (title, description, price, unit) | 56px under the footnote: centred Label, then stacked cards (one row of three from 1024; `surface-1`, 1px `line-2`, radius 16, padding 20/24), name (16/24 semibold) + description (Body S) left, price (Numeral M) + unit (Caption `text-3`) right. Additional contracts $49 per 25 / month (old: "per 25/mo"), Priority processing $99 per month, M&A due diligence $299 per project (FAQ 6 names it). Names in sentence case |

- **Not done.** The old Lite and Base cards' longer feature lists (Executive Dashboard, ISO & RTO tariff access…)
  were not in the list and are not back. The hero dock keeps its three seeded stats.

### 5.16 Team review fixes (2026-12-11)
- **Why.** The lead's second review of the preview, eight points, each fixed as asked. Every fix stays out of
  what the live site renders: code, new-site-only fields, or the redesign's own page documents.

| Point | Fix | Where |
|---|---|---|
| The name is one word, "ContractPower" | `brandName()` (lib/utils/brand.ts) corrects "Contract Power" wherever the new site shows CMS text it shares with the live site: tab title and application name (`settings.title`), link-share title and site name, page titles and descriptions (`buildPageMetadata`), the Organization search data, the video caption (`playCaption`). Code strings fixed directly: header logo label "ContractPower home", fallbacks, the Studio title, the seed script. The CMS values stay two words until PR #2 merges (CARRY-OVER) | layout, page.tsx, [slug], resources/[slug], build-page-metadata, header, video-overview |
| Enterprise: "SSO / SAML + advanced access controls" | New field `pricingPlan.featuresNew` (new site), shown instead of `features`: the old card's three lines. `moreFeatures` still follows | pricing schema, query, type, component; home-fields |
| The two articles live on the new site | New section `articleSection` (category, date, title, rich text with a pull quote, back link) in the legal pages' reading column. Page documents `page-resources-isotrol` and `page-resources-metadata` with slug `resources/<name>`, served only by `app/resources/[slug]` (the one-segment `[slug]` route never matches them); the slug rule accepts `resources/<name>`. Text from the old pages word for word, titles in source case, except em dashes (comma, colon, brackets or full stop); the bold numbered lines are subheadings. The cards and "All articles" point at /resources/isotrol, /resources/metadata and /resources | article-section schema and component, shared/text-block.ts (also used by legal), scripts/content/page-articles.ts |
| FAQ wording | "~2.4 months free" (20% of 12 months; the old site says ~2.5) and "full audit logs (Enterprise)". Deliberate departures from the old wording: do not put the old words back | home-fields (`faqSection.questions`) |
| Mock numbers agree | Platform switcher "18 projects · 1.38 GW" (KPI Projects 18, tour "18 projects · 61 contracts"); workflow vignette "Sunridge_PPA_executed.pdf 214 pp" (tour "Read 214 pages"); Integrations "Documents" is the sum of the rows' "N documents" (412 + 1,284 + 236 = 1,932), computed so they cannot drift apart | product-window, video-overview, integrations-panel |
| "482 MW" never splits | `keepUnits()` (lib/utils/keep-together.ts, next to `keepRanges`) puts a no-break space between a figure and MW, GW, kW, MWh, GWh or kWh: story heading, paragraphs and timeline, page hero intro | story-section, page-hero-section |
| Footer "Integrations" | `id="integrations"` (class `anchor`, 96px scroll margin) on the integrations block inside Security; the footer link is #integrations (from other pages the hash-link fallback opens /#integrations) | security-section, footer.ts |
| American spelling on Compare | customization, amortize, productize | page-compare.ts |

- **Not changed.** The logo artwork itself (stacked "CONTRACT / POWER") is the brand's logo file, not text.

---

## 6. Motion spec

Easings: `--ease-out: cubic-bezier(.16,1,.3,1)`, `--ease-std: cubic-bezier(.2,0,0,1)`, `--ease-io: cubic-bezier(.65,0,.35,1)`. Only `transform`/`translate`/`scale`/`rotate`/`opacity` (and SVG `stroke-dashoffset` on ≤ 6 short paths per viewport). All animations sit inside `@media (prefers-reduced-motion: no-preference)`; scroll timelines are additionally inside `@supports (animation-timeline: view())`. Content is visible by default.

| # | Animation | Trigger | Duration / easing | Detail | Reduced-motion / unsupported |
|---|---|---|---|---|---|
| 1 | Hero Ken Burns | load | 24s `--ease-io`, alternate ∞ | `scale` 1→1.06 on the wrapper (image + SVG). **Image opaque from frame 1** | none, static |
| 2 | Hero wires power-up | load +300ms | 1400ms `--ease-out` | dashoffset full→0 | drawn, static |
| 3 | Hero packets | after #2 | 3.6s linear ∞, −1.2s stagger | dasharray 80/2400, max 3 | none |
| 4 | Hero stagger (eyebrow, sub, CTAs, strip, card) | load | 700ms `--ease-out`, delay 120+i×80ms | opacity 0→1, `translate` 0 12px→0. **H1 is not animated** | visible |
| 5 | Answer lines | load +1000ms | 400ms each, 120ms stagger | opacity + 4px | visible |
| 6 | Live/today ping | ∞ | 2.4s `--ease-out` | ring `scale` 1→2.4, opacity .6→0 | static ring |
| 7 | Header solidify | `scroll(root)` 0–80px | linear | `::before` opacity 0→1 | always solid |
| 8 | Header charge line | `scroll(root)` | linear | `scale` X 0→1 | hidden |
| 9 | Section reveal | `view()` entry 10%–60% | `--ease-out` | opacity 0→1, `translate` 0 16px→0; children 60ms stagger | visible |
| 10 | Spine energize | `view()` cover 5%–55% | linear | `scale` Y 0→1 | fully energized |
| 11 | Node + tap light | `view()` entry 80%–100% | linear | opacity of the lit layer; tap `scale` X | lit |
| 12 | Spine/bus packet | ∞ | 3.2s / 4.8s linear | `translate` along the line | none |
| 13 | Workflow node sequence | ∞, synced to #12 | 4.8s steps | opacity windows at 0/33/66% | all lit |
| 14 | Product window rise | `view()` entry 0–50% | `--ease-out` | opacity, 24px | visible |
| 15 | KPI / hero count-up (island) | 40% in view, once | 900ms ease-out-expo | 0→value, `tabular-nums`, fixed width, sr-only final value | final value |
| 16 | Table rows | with #14 | 400ms, 50ms stagger | opacity + 8px | visible |
| 17 | Timeline draw / nodes | with #14 | 800ms; nodes 300ms, 60ms stagger | `scale` X; nodes `scale` .6→1 | drawn |
| 18 | Busbar energize | `view()` | linear | `scale` X 0→1 | energized |
| 19 | Spotlight (island) | pointermove, rAF-throttled | 200ms opacity in/out | CSS vars `--mx/--my` | static border hover only |
| 20 | Card / tile hover | hover | 200ms `--ease-std` | border, icon colour, tap light | same (colour only) |
| 21 | Audience hover | hover | image 700ms `--ease-out`; edge 480ms | `scale` 1.04; top line `scale` X | colour only |
| 22 | Play ring | ∞ | 8s linear | `rotate` 360° | static ring |
| 23 | Aviation lights | ∞ | 2s cycle (on 0–20%) | opacity | static at .6 |
| 24 | Integration pulses | ∞ | 3.2s linear, 0.4s stagger | dashoffset | none |
| 25 | Pricing meter | `view()` | 40ms stagger per segment | opacity | lit |
| 26 | FAQ open / close | click | 320ms `--ease-std` | `::details-content` height + opacity; icon `rotate` 45°, 200ms | instant |
| 27 | Button hover | hover | bg 160ms; arrow 200ms; sheen 700ms once | `translate` | bg change only |
| 28 | Mobile menu | toggle | 240ms `--ease-out`; links 40ms stagger | opacity + `translate` −8px→0 | opacity 120ms |
| 29 | Form success | submit OK | ring 600ms `--ease-out` | dashoffset | static |
| 30 | Logo marquee (≥7 only) | ∞ | 40s linear | `translate` −50%; pause on hover/focus + button | static grid |

Islands allowed: count-up, spotlight, header mobile menu, Audience tabs, logo pause button, demo form (existing). No GSAP/Motion/Lenis. `scroll-behavior: smooth` only under `no-preference`.

---

## 7. Professional detailing checklist (score screenshots; yes/no)

1. The header logo is the unaltered Figma SVG at 131×48 (footer 161×59), not retyped text.
2. No gradient-filled text anywhere.
3. Exactly three families load: Archivo (wdth), Inter and Geist Mono.
4. Every heading is sentence case and Archivo ≤ 500; no orphan single word on the last line of any H1/H2.
5. Every photo shows the same night duotone; no warm or brown cast survives.
6. Every photo has a `FIG.` caption in Micro mono.
7. No body text sits on a photo region with scrim < .70 (spot-check the brightest area).
8. Hero wires visibly sit on the real photo wires at 1440, 1024 and 390.
9. The hero text column has no lines crossing it (mask works).
10. The hero image is fully opaque in the first frame (filmstrip check); the H1 is not faded.
11. The answer card's bottom edge sits exactly on the instrument-strip hairline, with a lit node at the join.
12. Stat cells are equal width with identical divider spacing.
13. Exactly one capsule (radius 999) exists: the hero eyebrow. Chips and status pills are radius-4 rectangles; buttons are radius 8.
14. Radii used are only 4 / 8 / 12 / 16 / 999; nested radii are concentric.
15. Three hairline levels are distinguishable; structural lines are never brighter than card borders.
16. Every numbered section has `§ NN` + node + tap aligned to the same x across the page.
17. The spine is continuous across section boundaries (no 1px gaps or offsets) at 1440 and 1280.
18. At most one moving element per viewport at rest (packet or ping).
19. Glow appears only on energized lines, lit nodes, the featured plan edge and the primary button.
20. Client logos are monochrome white at 56%, optically balanced (no logo visibly heavier).
21. No marquee unless ≥7 logos; if present, a visible pause button exists.
22. The product UI is HTML (crisp at 200% zoom), dark-themed, minimum 11px text, all data fictional.
23. The Platform badge doesn't read "REAL DASHBOARD".
24. KPI numerals and prices use tabular figures and don't shift width during count-up.
25. Status colours appear only inside product UI; every status pill passes ≥ 4.5:1.
26. Tool cards hang from the busbar; each tap is centred on its icon tile.
27. Icons share a 1.5px stroke, round caps and the same optical size; no emoji, no text glyph arrows or checks.
28. Workflow steps are connected by one bus; nodes light in sequence.
29. Audience cards show telemetry chips without hover (touch parity).
30. The testimonial quote has a hanging opening mark, and the author row aligns on one baseline with the EDF logo.
31. Pricing prices align on one baseline across all three plans.
32. Pricing CTAs are pinned to the cell bottoms at the same y.
33. The capacity meter reads 3 / 6 / 10 segments.
34. The pricing footnote uses node separators, centred.
35. FAQ: one item open at a time; the plus rotates to ×; the open item's index turns `current`.
36. Inputs are 48px tall, borders ≥ 3:1, and labels sit above (never placeholder-only).
37. Every interactive element shows the lime 2px focus ring with 3px offset.
38. All touch targets are ≥ 24×24 (nav links 36, menu button 40).
39. The scrolled header shows a blurred solid layer + a charge line; the top state is transparent.
40. The mobile menu exists below 1024 and traps focus; Esc closes it.
41. At 390: no horizontal scroll, the H1 wraps balanced, CTAs are full width, and the product UI uses the mobile composition (not a shrunken desktop).
42. With reduced motion on, every line is drawn energized and static, and nothing loops.
43. Section padding follows the scale (144 / 128 / 112 / 96 / 72); no ad-hoc spacing.
44. The footer ends the spine in a ground symbol, and the towers band fades in from the top.

---

## 8. Code-owned strings (decorative micro-copy) and CMS edits

**Code-owned strings:**
- **Section labels:** "§ 01"–"§ 09"; eyebrows "SECURITY", "PRICING".
- **FIG captions:** 01 Transmission corridor, night · 02–04 (O&M offshore / Solar utility-scale / Wind onshore tags) · 05 Substation · 06 Offshore wind, Irish Sea · 07 Wind, dusk.
- **About chips:** PPA · LGIA · O&M · BESS · ISO TARIFFS.
- **Hero card:** "ASK · PORTFOLIO", "CITED", question, answer, citation, "Answered from 3 agreements".
- **Product UI:** all strings in §5.5 (Westline Renewables, the 6 fictional projects, KPI labels and values, 5 obligation rows, timeline, Ask card, sidebar items); "5 MODULES · ONE WORKSPACE"; tool indices.
- **Workflow vignettes:** §5.6.
- **Audience:** "01–03 —" prefixes, telemetry chips, optional lead.
- **Security:** "CONTROL 01–04".
- **Pricing:** "MOST POPULAR", "CAPACITY".
- **FAQ:** indices, "Still deciding? Talk to us".
- **Demo form:** "REQUEST A DEMO", privacy line, "Sending…", "Request received".
- **Header / marquee:** "Log in", menu indices, "Pause logos"/"Play logos".

**CMS edits for the lead:**
1. Move `customers` after `hero`.
2. Change `previewBadge` to "ILLUSTRATIVE DATA".
3. Swap the image assets per §5.0.
4. `dashboardImage` is now unused.
5. Request SVG/monochrome client logos; add more logos (MN8, Atlas, CAMs, Clean Energy Counsel) when approved.
6. Optional: shorten the hero heading if the longest line overflows at 1024.
