# CLAUDE.md — Contract Power

How any agent (or human) works in this project. This file is the **map**; the detail lives in
**`.claude/`** (rules, skills, agents, knowledge base, plans). Everything an agent needs is in the repo,
so a new laptop or a lost chat changes nothing. The workflow itself is described in
`.claude/WORKFLOW.md` (copied from the softonoma-orchestrator plugin at onboarding).

## 0. Prime directive — read `.claude/` first
Before non-trivial work, read:
- `.claude/knowledgebase/README.md` → product, business rules, status, and the module docs you'll touch.
- `.claude/knowledgebase/07-change-log.md` → what was done, newest first: **read only its top** (about
  150 lines); older months live in `07-change-log-archive/` and are searched with grep, never read whole.
- `.claude/knowledgebase/research/` → existing research for the module (the grounding for a build).
- `.claude/plans/` → one plan file per feature (`inprogress/<feature>.md`); open follow-ups in `CARRY-OVER.md`.
- `docs/SETUP.md` → what a developer's machine needs (env files and their `.example`, accounts). Add to it
  when you introduce one.
- `.claude/rules/` → security · testing · conventions · git · change-log · design-language (UI).
  Rules with `paths:` at the top load only when you touch their files: read one by hand when you PLAN work
  in its area.
- `docs/reference-analysis.md` → the softonoma-v2 reference architecture this project mirrors.
- `docs/figma-analysis.md` → the design inventory (dark theme, 12 sections, node ids).

Ground every decision in these. If something is missing, decide sensibly and **write it down** (research
doc or KB file) in the same change.

## 1. What this is
Contract Power is a contract-intelligence SaaS for renewable-energy teams; this repo is its public
marketing website: a single long homepage (12 CMS-driven sections, dark theme) built from the Contract
Power Figma file, engineered to the softonoma-v2 reference patterns. Stack: Next.js 16.2.4 App Router ·
React 19.2.4 · TypeScript strict · Tailwind 4 · Sanity 5 (separate Studio workspace in `sanity/`) ·
deployed on Vercel.

| Repo / app | Stack | Runs |
|---|---|---|
| `contract-powers-website` (this) | Next.js 16 + Sanity 5 | dev: `npm run dev -- -p $(cat .worktree-port)` · Studio: `npm run studio` (:3333) · prod: Vercel |

**Read-only reference:** `D:\Projects\softonoma-v2` — follow its architecture/conventions; never write
to it; never copy its branding, content, secrets, redirects or Softonoma-only features.

## 2. Golden rules (never violate — detail in `.claude/rules/`)
1. **Never commit secrets** (`.env*` except `.env.example`, keys, tokens). Hook-blocked.
2. **Never touch softonoma-v2** (read-only reference) and never push through any account other than
   the stn GitHub identity (`stnnuraiz-droid` via the `github-stn` SSH alias).
3. **Figma is the visual source of truth** (dark "Secundo" scheme). Missing details get flagged, not
   invented; responsive adaptations are engineering judgement and are browser-verified.
4. **Design tokens only** — components never hardcode colors/radii/spacing; always `var(--token)`
   from `app/globals.css` (`.claude/rules/design-language.md`).
5. **CMS-first**: every user-facing string/image lives in Sanity; sections are page-builder objects
   rendered by the exhaustive section renderer (`_exhaustive: never` guard).
6. **Server Components by default**; `"use client"` only for real interactivity. No `any`; strict TS;
   kebab-case files; `@/` imports; files ≤ 250 lines; Zod on every external input.
7. **Nothing is done until it has been run for real** (the browser for UI, the response for an API);
   before that the report is "implemented and green".
8. **The knowledge base and `07-change-log.md` ship in the same change** as the code.
9. **Reuse, don't reinvent.** The reference pattern first; the smallest correct change.

## 3. How we work — the feature workflow
Every change follows `.claude/skills/feature-workflow/SKILL.md`:
**sync with the remote → research (first) → write the feature's plan file → worktree branch → implement
small slices → self-test (the gate) → verify for real → sync the KB → push ONCE → open the PR → the
developer merges → Vercel deploys.**
Reviews (reviewer agents, the PR-review cycle) are OFF by default; run one when asked or before a
milestone ships. Code is written only inside a worktree (`worktree.sh new <feature>`), never in the
primary checkout (guard-enforced).

## 4. Commands
```
npm run dev -- -p $(cat .worktree-port)   # run locally (per-worktree port; never bare :3000)
npx tsc --noEmit && npm run lint && npm run build   # the gate
npm run studio                            # Sanity Studio on :3333
npm run seed:home                         # seed the homepage content (needs SANITY_API_WRITE_TOKEN)
```

## 5. Skills, agents & plugin (`.claude/`)
- **Skills**: `feature-workflow` (the core loop) · `deep-research` · `pr-review-cycle` ·
  `browser-verify` · `qa-review` · `find-skills`.
- **Agents** (read-only): `context-gatherer` · `pr-reviewer` · `security-reviewer` ·
  `quality-reviewer` · `professional-qa`.
- **Hooks**: secret/credential writes are blocked automatically.
- **Plugin** `softonoma-orchestrator@softonoma` (+ pack: `softonoma-seo`), team
  `.claude/teams/contract-power.json`.
  **On any conflict, this file, `.claude/rules/` and the KB win over plugin skills.**

## 6. Git & docs
- Identity `M.Nuraiz Rasheed <stn.nuraiz@gmail.com>` (repo-local); remote
  `git@github-stn:stnnuraiz-droid/contract-powers-website.git`; default branch `main`.
- Feature worktrees from `main` (`feature/<kebab>`); push once when the feature is ready; the agent
  opens the PR; **the developer merges**; production deploys wait for the developer's go.
- Keep the KB current in the **same change** as the code.

## 7. For the owner
State the change in chat; the assistant runs the workflow in §3 end to end and reports a change done only
after the real check (before it: "implemented and green" plus what is left). It asks only when a decision
is genuinely yours; otherwise it makes a reasoned assumption and records it in the plan file or KB.
