---
name: deep-research
description: Exhaustive, multi-angle research on a module or feature for Contract Power BEFORE any implementation, stored as a durable dossier in .claude/knowledgebase/research/<module>/research.md. Use at the start of every new module or any non-trivial or unclear feature.
---

# Deep Research — Contract Power

Research first, code second. The dossier is what lets the next session (or developer) start grounded.

## 1. Check what exists
Read `.claude/knowledgebase/research/<module>/` (update it rather than starting over), the module doc in
`knowledgebase/modules/`, and the newest entries of `07-change-log.md`.

## 2. Research from every angle (in parallel where independent)
- **The requirement**: the owner's words, the guidelines PDF, the brief; quote them.
- **The reference**: how softonoma-v2 implements the same concern — files and lines (read-only).
- **The design**: the exact Figma frames/nodes (`docs/figma-analysis.md`), measured values, assets.
- **The data**: the Sanity schema shape, projections, and the TS types that mirror it.
- **Edge cases and failure modes**: what the visitor sees when content is missing or a request fails.
- **Open questions**: each with the assumption to build on, or marked "awaiting the owner/lead".
Use the **context-gatherer** agent for the code map; never invent a fact.

## 3. Write the dossier
`.claude/knowledgebase/research/<module>/research.md`: summary, sources, findings by angle, risks, open
questions, recommended approach. Link it from the plan file. Log it in `07-change-log.md`.
