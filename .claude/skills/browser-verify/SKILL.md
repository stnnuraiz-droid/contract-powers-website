---
name: browser-verify
description: Verify UI changes in a real browser using headless Playwright + screenshots read back, compared against the Contract Power Figma frames. Use after any UI change to confirm it renders and works — not just that the build passes.
---

# Browser Verify — Contract Power

Drive a **headless browser and screenshot**, then **read the PNGs** against the Figma frame
(`docs/figma-analysis.md` lists every section's node id; dark theme frame `82:134`).

## One-time
`npx playwright install chromium` (playwright is already a devDependency).

## Standard smoke
1. Start the dev server on the worktree port (background):
   `npm run dev -- -p $(cat .worktree-port)` — wait for the ready line.
2. Script (throwaway, in the scratchpad or `scripts/verify/`): open
   `http://localhost:<port>`, wait for network idle, capture full-page screenshots at
   **1440×900**, **768×1024**, **390×844**.
3. **Read** the screenshots; compare layout, spacing, type, colors against the Figma frame; list and
   fix every mismatch; repeat.

## Ad-hoc flow check (for a specific change)
Navigate to the changed section (anchor or scroll), exercise the interaction (accordion toggle, tab
switch, form submit with valid + invalid data), screenshot each state, read them.

## Tips
- Also capture the browser console (`page.on("console")`) and failed requests; a verification with
  console errors is a FAIL.
- Never leave test documents in the production Sanity dataset.
- The dev server stays on the worktree port — never bare :3000.
