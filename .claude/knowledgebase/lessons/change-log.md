# Lessons: change log

<a id="pkt-clock"></a>
## `TZ=Asia/Karachi` prints UTC in Git Bash (2026-12-11)
The 2026-12-11 entry was first headed 10:24 although it was 15:24 in Pakistan: Git Bash on Windows has no
time-zone database, so `TZ=Asia/Karachi date` silently falls back to GMT (it even prints "GMT"), five hours
early. Caught because the entry's dataset write, read back from Sanity, was stamped 10:13 UTC a few minutes
before. The POSIX form needs no database: `TZ=PKT-5 date "+%Y-%m-%d %H:%M"` (PowerShell agrees:
`ConvertTimeBySystemTimeZoneId(..., 'Pakistan Standard Time')`). Entries written before this with
`TZ=Asia/Karachi` from Git Bash may be five hours early; they were not rewritten.
