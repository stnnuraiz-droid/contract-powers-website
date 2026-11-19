---
name: qa-review
description: Run a multi-agent review/QA pass before declaring a milestone shippable — spawn the security, quality, and professional-QA agents in parallel, triage findings, fix the clear gaps, and ask the owner about scope expansions. Use at milestones (design system done, all sections done, pre-launch) or when the owner asks.
---

# QA Review — Contract Power

Cheap insurance before shipping. Make the QA think like a human visitor and surface missing/incomplete
things — not just lint the diff.

## Run (parallel subagents)
Spawn together (one message, multiple agent calls): **security-reviewer**, **quality-reviewer**, and
for milestones **professional-qa** (it walks the visitor journey: land → read every section → open FAQ →
submit the demo form → hit every nav/footer link).

## Triage
- **Fix clear gaps yourself** (bugs, dead ends, missing hover/empty/error states, console errors,
  broken responsive layouts).
- **Ask the owner** for anything that expands scope or might conflict with intent — "QA suggests X —
  want it?".
- Re-run the gate + browser verification after fixes.

## Output to the owner
A short PASS/FAIL summary + the honest punch-list: what was fixed and what needs their call.
