# SETUP — what a developer's machine needs for Contract Power

Read this before asking. **Add to it in the same change** whenever you introduce something a fresh
clone needs (an env var, a file, an account). Never write a real secret value here.

## 1. Tools
| Tool | Version | Why |
|---|---|---|
| Node.js | 20+ (not pinned upstream; matches `@types/node ^20`) | Next.js 16 / Sanity 5 |
| npm | bundled with Node | workspaces (`sanity/`) |
| Git + GitHub CLI (`gh`) | recent | repo + PRs as `stnnuraiz-droid` (SSH alias `github-stn`) |
| Claude Code + `softonoma-orchestrator` plugin | latest | the AI workflow (`.claude/settings.json` declares the marketplace and packs) |

## 2. Clone and install
```
git clone git@github-stn:stnnuraiz-droid/contract-powers-website.git
cd contract-powers-website
npm install            # installs root + sanity workspace
```
Code changes happen in a worktree: `bash <plugin>/scripts/worktree.sh new <feature>`.

## 3. Environment files
| File | Copy from | Who provides the values |
|---|---|---|
| `.env.local` | `.env.example` (every key, commented) | Sanity IDs: project `od3wdv7x` / `production`; SMTP + recipient: the lead; write token: Sanity manage → API → Tokens (Editor); revalidate secret: any long random string (same value in the Sanity webhook) |
| `sanity/.env.local` | `sanity/.env.example` | same project ID/dataset |

## 4. Accounts and access
| Service | What you need | Who grants it |
|---|---|---|
| GitHub | collaborator on `stnnuraiz-droid/contract-powers-website` | the owner |
| Sanity | member of project `od3wdv7x` (Softonoma org, stn account for now) | the owner/lead |
| Vercel | member of the project (once created) | the owner |
| Figma | view access to file `MQPM2fsJqL9F4pYTBGpCAl` | the lead (company credentials) |

## 5. Check it works
```
npm run dev -- -p $(cat .worktree-port)    # in a worktree; the port file is created by worktree.sh
npx tsc --noEmit && npm run lint && npm run build   # the gate — must be green
npm run studio                              # Sanity Studio on http://localhost:3333
```
