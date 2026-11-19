# Git & Delivery — Contract Power

## Identity & remotes
- Commit as `M.Nuraiz Rasheed <stn.nuraiz@gmail.com>` (repo-local config); remote
  `git@github-stn:stnnuraiz-droid/contract-powers-website.git` (the stn SSH alias). Never the shared
  company GitHub account; before any first push run `git remote -v` and `gh auth status`
  (must say `stnnuraiz-droid`).
- The softonoma-v2 checkout is a **read-only reference**: no commits, pushes, branches or file writes
  there, ever.

## Flow
- Sync before you start, before you believe a gate, and before you push: `git fetch origin`, read
  `git log --oneline HEAD..origin/main`, merge it in. Gate the MERGED tree.
- Code lives in a worktree (`worktree.sh new <feature>` → `feature/<kebab>` branch, sibling
  `../contract-powers-website-worktrees/<feature>/`); never commit code to `main` directly
  (guard-enforced). Dev servers always use the worktree port: `npm run dev -- -p $(cat .worktree-port)`.
- Commit per logical slice with a conventional message (`feat:`, `fix:`, `docs:`…), ending
  `Co-Authored-By: <the model that made the commit> <noreply@anthropic.com>`.
- **Push ONCE, when the feature is ready and its gate green** (every push triggers a Vercel preview
  deploy). One extra push allowed as session-end backup, and one per review round.
- The agent opens the PR into `main`; **the developer merges**; production deploys wait for the
  developer's go. After the merge is confirmed: `worktree.sh remove <feature>`.
- Never force-push a shared branch; never `--no-verify`; never rewrite a pushed commit; never commit
  secrets (git-ignored and hook-blocked).

## The index
- Commit with a pathspec (`git commit -m "…" -- <paths>`) or after reading
  `git diff --cached --name-only`; check `git show --stat HEAD` after.

## Before committing / pushing
- Run the gate (`npx tsc --noEmit && npm run lint && npm run build`), a real check of the change, and
  the KB + change-log update in the same change.
