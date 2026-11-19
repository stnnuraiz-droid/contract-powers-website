---
name: feature-workflow
description: The end-to-end loop for any feature/bug/change on Contract Power — sync, research first, write the feature's plan file, worktree branch, implement small slices, self-test the gate, verify in the browser against Figma, sync the knowledge base, push once, open the PR (developer merges). Use whenever starting non-trivial work.
---

# Feature Workflow — Contract Power

Run the steps in order; never skip the real check, the KB sync or the change-log entry.

> Golden rules: research before coding · ground in the KB · design tokens only · CMS-first ·
> nothing is done until it has been run for real · the KB and the change log ship with the change ·
> push once · the developer merges · never touch secrets · never touch softonoma-v2.

## 0. Sync with the remote
`git fetch origin`, read `git log --oneline HEAD..origin/main`, merge it in. Repeat before you believe
a gate and before you push (`.claude/rules/git.md`).

## 1. Research (first)
For a new section/module or anything unclear, run **`deep-research`** (dossier in
`.claude/knowledgebase/research/<module>/research.md`). For a small change, the **context-gatherer**
agent is enough. Always check how softonoma-v2 solves the same problem (read-only) and reuse the
pattern; the Figma node ids live in `docs/figma-analysis.md`.

## 2. Capture and decide
Write the plan file `.claude/plans/inprogress/<feature>.md` from `.claude/plans/TEMPLATE.md`: problem,
scope, decisions, section/node mapping. Resolve ambiguities yourself and record the assumption; ask the
owner only for genuine business decisions (copy, pricing, design variants).

## 3. Worktree branch
`bash <plugin>/scripts/worktree.sh new <feature>` → `feature/<kebab>` in
`../contract-powers-website-worktrees/<feature>/` with its own dev port.

## Briefing a subagent (every spawn)
A brief stands on its own: the task, the worktree path, the plan file, and **the list of files the agent
may edit** ("edit only these; if another file needs changing, stop and report it"). Read-only agents
run no state-changing git. Name the plan file instead of pasting history.

## 4. Implement (small slices)
A section lands as one slice: schema → registry → type → query → component → renderer case → seed.
Logic in `lib/`, thin components, tokens only, `"use client"` only at interactive leaves.

## 5. The gate
`npx tsc --noEmit && npm run lint && npm run build` — loop until green.

## 6. Reviews — off by default
Run **security-reviewer** + **quality-reviewer** (parallel) when asked or before a milestone ships;
**professional-qa** via `qa-review` for the launch gate.

## 7. Verify for real
`browser-verify`: dev server on the worktree port, Playwright screenshots at 1440/768/390, read them,
compare against the Figma frame, exercise interactions. APIs: hit the route, read the response.
Until then the report is "implemented and green", never "done".

## 8. Sync the knowledge base and log it
Update the module doc under `.claude/knowledgebase/modules/`, `docs/SETUP.md` for anything a new
machine needs, `CARRY-OVER.md` for follow-ups, and write the `07-change-log.md` entry — in the SAME
change as the code.

## 9. Push once and open the PR
Commit per slice (`Co-Authored-By:` trailer). Push **once**, when the feature is ready and green
(each push triggers a Vercel preview). Open the PR into `main` with what changed, why, and how it was
verified.

## 10. Merge and deploy
**The developer merges.** After the merge: confirm the Vercel deploy, move the plan file to
`.claude/plans/done/` with an Outcome, remove the worktree.
