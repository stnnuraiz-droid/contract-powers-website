---
name: pr-review-cycle
description: OPTIONAL, only when the developer asks for a review (reviews are off by default). Open the PR into main, run the pr-reviewer agent, POST its findings as inline comments on the PR, fix them, push the fixes once per round, and MARK each thread resolved; at most 3 rounds, then hand the PR to the developer to test and merge. Requires the GitHub CLI (gh) authenticated as stnnuraiz-droid.
---

# PR Review Cycle — Contract Power

> **Optional.** Reviews are off by default; the normal loop opens the PR once the gate is green and the
> developer merges (`feature-workflow` §10). Run this only when the developer asks for a review.

## 1. Push once and open the PR
The branch is pushed **once**, when the feature is ready and green. Then:
```
gh pr create --base main --head <branch> --title "<type>: <short>" \
  --body "<what & why; the plan file; slices; how it was verified>"
PR=$(gh pr view --json number -q .number)
```

## 2. Review
1. `gh pr diff $PR` (and `--name-only` for the scope list).
2. Spawn the **pr-reviewer** agent (and **security-reviewer** when the diff touches API routes, forms,
   or env handling) on the diff.
3. Post the findings as ONE review with inline comments (`gh api repos/{owner}/{repo}/pulls/$PR/reviews
   -X POST -f event=COMMENT …`), one comment per finding: `**[severity] title** — fix`.

## 3. Fix (scope and rounds)
- A fix touches only files already in the PR; a finding needing another file is fixed only if in scope.
- Re-run the gate until green; re-verify in the browser; update the KB if behaviour changed.
- Commit the round's fixes, push **once** for the round. **At most 3 rounds**, then hand over with the
  open findings listed.

## 4. Reply and resolve
Reply on each fixed thread (`Fixed in <sha>: …`), resolve it (GraphQL `resolveReviewThread`). A false
positive gets an explanation, then resolved. Re-read every thread before claiming "all addressed".

## 5. Hand off
Final summary comment (findings, fixed, left). **The developer tests and merges.**
