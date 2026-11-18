### 2026-11-18 16:15 (+05) — Project onboarded to the Softonoma AI workflow
**What**
- Scaffolded the app on the reference stack (Next 16.2.4 / React 19.2.4 / TS strict / Tailwind 4 / Sanity 5 Studio workspace, exact softonoma-v2 versions) with env templates and dark-theme token structure.
- Created `CLAUDE.md`, `.claude/` (WORKFLOW.md, settings, rules incl. design-language, skills, agents, hooks, plans, knowledge base, team `contract-power`) and `docs/SETUP.md` with softonoma-orchestrator project-onboard (Mode B, non-interactive per the owner brief). Pack enabled: `softonoma-seo`.
- **Not done (deliberately):** no `.claude/database/` (Sanity is the content store; its model is documented per-module), no unit-test runner (matches the reference: gate + browser verification), reviews off by default.

**Where**
- Branch `feature/project-foundation` (worktree, port 3604); repo `stnnuraiz-droid/contract-powers-website`.

**Why**
- Put the project on one repeatable workflow that lives in the repo before any section work; owner brief mandates the company orchestrator conventions.

**Verified**
- `npm install` (1388 packages) then `npx tsc --noEmit` (0 errors), `npm run lint` (clean), `npm run build` (✓ compiled, static `/` + `/_not-found`). Hook path `.claude/hooks/block-secret-writes.mjs` exists; settings deny-list covers `.env*` and the softonoma-v2 reference.

<!-- New entries go at the TOP of this file. When a new month starts, move the previous month's entries
VERBATIM into 07-change-log-archive/<YYYY-MM>.md (.claude/rules/change-log.md). -->
