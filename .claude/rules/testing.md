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
- Overflow scan at 19 widths (320–1920 incl. 1263/1349), not only the design widths. (why: lessons/testing.md#all-widths)
- Layout scans run with real scrollbars (`ignoreDefaultArgs: ["--hide-scrollbars"]`) and flag clipped content. (why: lessons/testing.md#real-scrollbars)
- Every browser check first asserts the page rendered (11 sections) — never measure an error overlay. (why: lessons/testing.md#render-check)
- After stopping a `next start` task on Windows, confirm the port is free before building. (why: lessons/testing.md#windows-orphan-server)
- Valid demo-form submissions only with the route mocked or SMTP known absent. (why: lessons/testing.md#no-real-sends)
- Click every same-page jump link twice (the second time with its hash already in the address bar). (why: lessons/testing.md#repeat-clicks)
- Responsive checks run under device emulation (touch, DPR, real heights incl. landscape phones), not only widths. (why: lessons/testing.md#device-heights)
- Test sticky/hidden-header behaviour after a mouse click on a header button, not only from a fresh load. (why: lessons/testing.md#focus-after-click)
- A test that clicks a new-tab link closes the popup and brings the site's tab to the front before measuring. (why: lessons/testing.md#new-tab-background)

## Definition of done
- Gate all-green.
- The affected behaviour verified for real (screenshots or API responses, read, not assumed).
- Knowledge base + `07-change-log.md` updated in the same change.

## Test data
Homepage content comes from `npm run seed:home` (deterministic). Never leave throwaway test documents in
the production dataset; scripts that create test content clean up after themselves.
