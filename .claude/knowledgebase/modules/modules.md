# Modules — durable knowledge (current truth)

One doc per **module**: how it works now, the rules that must hold, its content model, and key flows —
everything an agent needs to build or extend it **without re-deriving context**.

## How to use
- **Building/extending a module?** Read its doc here first, then the Figma nodes
  (`docs/figma-analysis.md`) and the reference pattern (`docs/reference-analysis.md`). Update this doc
  in the **same change** as the code.
- Keep docs **descriptive of current truth**; delivery detail lives in `../../plans/`.

## Index
| Module | Doc | Notes |
|--------|-----|-------|
| site-foundation | [site-foundation.md](site-foundation.md) | Scaffold, tokens, layout shell, quality gate |
| design-system | — (lands with the design-system feature) | Tokens, type scale, UI primitives, header/footer |
| cms | — (lands with the Sanity base feature) | Schemas, fetchers, queries, section registry |
| sections | — (one doc per batch as sections land) | The 12 homepage sections |
| forms-email | — (lands with the demo-form feature) | /api/demo-request, Zod, nodemailer |
| seo | — (lands with the SEO feature) | Metadata builders, sitemap, robots, JSON-LD |
