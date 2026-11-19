# Contract Power — Knowledge Base

The **single source of truth** for what we're building, why, and how. Read the relevant parts **before**
writing code; **update** them in the same change as the code. (If `CLAUDE.md` is "how we work", this is
"what we're building.")

## The product
Contract Power is a contract-intelligence SaaS for renewable-energy teams (asset management, M&A,
legal/finance). This repo is its **public marketing website**: one long dark-theme homepage with 12
CMS-driven sections (hero, about, logo strip, platform/dashboard, video, audience cards, testimonial,
security + integrations, pricing, FAQ, demo form, footer), built to the softonoma-v2 reference
architecture. Design: Figma file `MQPM2fsJqL9F4pYTBGpCAl`, dark frame `82:134`
(`docs/figma-analysis.md`).

## Layout
```
knowledgebase/
├── README.md                 ← this index
├── 07-change-log.md          ← what was done, newest first (current month only)
├── 07-change-log-archive/    ← older months, verbatim
├── lessons/                  ← the story behind each rule
├── modules/                  ← DURABLE living knowledge: how each module works now (the real KB)
└── research/                 ← dossiers written before building
```
Sibling areas: **`../plans/`** (delivery: `backlog → upcoming → inprogress → done`) and the project
docs **`docs/reference-analysis.md`** (the reference architecture) and **`docs/figma-analysis.md`**
(the design inventory — section ↔ Figma node map).

## Status (keep current)
- **Phase**: foundation (scaffold green; design system + sections next).
- **Environments**: dev per-worktree port · Studio :3333 · prod Vercel (not yet created).
- **Sanity**: project `od3wdv7x`, dataset `production` (stn account; company migration later).
- **Open with the lead**: final-file confirmation ("(Copy)"), demo-form recipient, section-05 video,
  SMTP credentials.

## Rules for keeping it current
- **Shipped a change?** Update the `modules/<module>` doc in the same change, and log it in
  `07-change-log.md` (`.claude/rules/change-log.md`).
- Concise + factual; cite real file paths; link between docs with relative paths.
- No secrets, no PII. Never delete changelog history — supersede with a new entry.
