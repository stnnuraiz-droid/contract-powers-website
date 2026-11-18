# Testing & Verification — Contract Power

The gate is **`npx tsc --noEmit && npm run lint && npm run build`** plus a real-world check of the
feature. The reference stack has no unit-test runner; verification is gate + browser, like softonoma-v2.

## The suites
- **Gate** (`npx tsc --noEmit && npm run lint && npm run build`) — type-check, lint, production build.
- **Browser verification** (`.claude/skills/browser-verify/SKILL.md`) — Playwright headless against the
  worktree dev server (`-p $(cat .worktree-port)`), screenshots read back and compared to the Figma
  frames (dark theme, node ids in `docs/figma-analysis.md`).
- **Form/API checks** — hit `/api/*` with valid and invalid payloads; read the JSON response and status.

## Real-world verification (don't ship on green builds alone)
A section is verified when its rendered screenshot matches the Figma frame at 1440 px (layout, spacing,
type, colors) and behaves at ~768 px and ~390 px; interactive states (hover, focus, accordion, tabs,
form validation) exercised in the browser; no console errors or failed network requests.

## Definition of done
- Gate all-green.
- The affected behaviour verified for real (screenshots or API responses, read, not assumed).
- Knowledge base + `07-change-log.md` updated in the same change.

## Test data
Homepage content comes from `npm run seed:home` (deterministic). Never leave throwaway test documents in
the production dataset; scripts that create test content clean up after themselves.
