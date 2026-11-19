# Animation approach — research (2026-11-19)

Verdict: **CSS first, no animation package.** Sections stay Server Components; motion lives in globals.css.

- Scroll reveal: `animation-timeline: view()` + `animation-range: entry 0% entry 60%` inside
  `@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) {…} }`.
  Content visible by default (no-JS / unsupported browsers). Optional single IntersectionObserver
  fallback (one observer for the page, gated by `html[data-js]`). Baseline: Chrome/Edge 115, Safari 26,
  Firefox 159 (Oct 2026) — progressive enhancement.
- Hero entrance: CSS keyframes with `animation-delay: calc(var(--i)*80ms)`. **Never fade the LCP element
  from opacity 0** (Chrome ignores opacity:0 paints for LCP) — hero image opaque from frame 1; Ken Burns
  = scale only from 1.
- Ken Burns / parallax: scale 1→1.08 over ~20s alternate on an inner wrapper; parallax via view() in @supports.
- Energy-flow lines: SVG `stroke-dasharray` + animated `stroke-dashoffset`; glow = opacity/transform of
  a blurred layer (never animate filter/box-shadow on large areas per frame).
- Count-up: server-render final number; small client island animates once in view, only under
  no-preference; `tabular-nums` + fixed width; sr-only final value.
- Logo marquee: two copies (second `aria-hidden` + `inert`), translate −50% linear; pause on
  hover/focus **and a visible pause button** (WCAG 2.2.2); static grid under reduced motion.
- Smooth scroll: `scroll-behavior: smooth` only under no-preference. Skip Lenis (Safari fps cap,
  iframes, anchor issues), skip GSAP (28+18 KB gz) and Motion unless real choreography is needed
  (escape hatch: `motion@14.9.1`, LazyMotion + `m`).
- Animate only transform/opacity (individual `translate`/`scale` properties); never read matchMedia
  during render.

Sources: web.dev Oct 2026 platform update; developer.chrome.com scroll-driven animations; MDN view(),
@starting-style; web.dev prefers-reduced-motion; WCAG 2.2.2; motion.dev bundle docs; npm registry.
