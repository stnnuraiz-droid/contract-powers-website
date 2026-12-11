# Change Log — the standing rule

## When and where
- Every change is written into `.claude/knowledgebase/07-change-log.md`, dated and timed, AT THE MOMENT
  it is made, from the session that made it, never from memory later. New entries go at the TOP.
- The file holds the current month. When a new month starts, the previous one moves VERBATIM into
  `07-change-log-archive/<YYYY-MM>.md` in one commit, nothing edited. Read the file's top only; grep
  the archive.

## Times
- Times are `+05` (PKT, the owner's zone). Interpolate the clock inside the command that writes the
  heading (`$(TZ=PKT-5 date "+%Y-%m-%d %H:%M")`); never a remembered or estimated time. In Git Bash
  `TZ=Asia/Karachi` silently prints UTC: use `TZ=PKT-5`. (why: lessons/change-log.md#pkt-clock)

## The entry
- `### YYYY-MM-DD HH:MM (+05) — one-line title`, then **What**, **Where** (files / branch / PR, or the
  environment), **Why**, and **Verified**: the command, response or screen actually observed
  ("it built" does not count).
- Always include what was deliberately NOT done and why, the wrong turns when the diagnosis was hard,
  and who decided when it was not us.

## What gets an entry
- Code merged; anything done to the Sanity dataset (schema deploy, seed, manual edit); env vars set
  (KEY and where, never the value); Vercel/GitHub configuration changes; KB and doc changes; an
  investigation that concluded something.

## Never in the log
- No secrets, tokens, passwords or personal data: record the shape and location, never the value.
