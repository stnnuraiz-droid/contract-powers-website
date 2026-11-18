# Developer Guide — working with Claude on Contract Power

The operating manual for every developer (and for Claude). Short version: **describe what you want in
plain language; Claude grounds in the knowledge base, agrees the scope with you, builds it, proves it
works, and keeps the knowledge base current.**

## 1. Mental model
1. **The knowledge base is the source of truth** (`.claude/knowledgebase/`), read before work and
   updated in the *same change* as the code — so any session resumes with full context.
2. **Every change runs one loop** (the `feature-workflow` skill): capture → ground → decide →
   implement → self-test → verify → sync KB → commit.
3. **Lightweight by default** — requirements come from you in chat; ceremony is added only when the
   work justifies it.

## 2. Two tiers
- **Tier 1 — small change (default):** describe it → Claude logs, implements, runs the gate
  (`npx tsc --noEmit && npm run lint && npm run build`), verifies in the browser, updates the KB,
  commits in the feature worktree.
- **Tier 2 — feature:** discuss first → plan file in `.claude/plans/upcoming/` → you say go → it moves
  to `inprogress/` and gets built section by section. The homepage build runs as Tier 2 features
  (design system, then sections in batches).

## 3. How to phrase a request
Describe the **problem and the outcome**, not the implementation ("the pricing cards don't match
Figma on mobile", "add a case-studies section after the testimonial"). Claude asks only when a decision
is genuinely yours (business copy, pricing, which design variant); reversible details it decides and
records.

## 4. The "done" gate
Gate green · behaviour verified in a real browser against the Figma frame · KB + change-log updated in
the same change. Claude won't claim done on a green build alone.

## 5. Git & shipping
Feature worktrees from `main` (`worktree.sh new <feature>`); dev server on the worktree's port
(`npm run dev -- -p $(cat .worktree-port)`); push once per feature; Claude opens the PR; **you merge**;
Vercel deploys. Production is never deployed without your go.

## 6. Cheat sheet
| You want to… | Say… |
|---|---|
| Make a small change | just describe it |
| Spec something bigger | "write this up as a plan" |
| Start a planned feature | "move it to in-progress and build it" |
| Get a review/QA pass | "run a full QA pass before we ship" |
| Verify a UI | "browser-verify the homepage" |
| Ship it | "push it / open the PR" |
| Know the state | "what's the status?" |
