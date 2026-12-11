# Lessons: testing

<a id="all-widths"></a>
## Test the widths people actually use, not just the design widths (2026-11-18, T21)
QA measured 1440 / 768 / 390 only. The developer then saw a horizontal scrollbar in their browser:
fixed Figma column widths (`lg:w-[576px] shrink-0` ×2 = 1248px) overflowed every viewport from
1024 to 1365px — most laptops, including 1366 screens (1349px of viewport beside the Windows
scrollbar). The overflow scan now runs at 19 widths (320–1920, incl. 1263 and 1349) and also flags
any heading/paragraph whose text is wider than its own box.

<a id="real-scrollbars"></a>
## Headless Chrome hides scrollbars — test with them (2026-11-19, T26)
Playwright's Chrome runs with `--hide-scrollbars`, so the 19-width scan never saw what a Windows
user sees: `lg` (min-width 1024) applies while only 1009px of layout is left, 100vw is ~15px wider
than the column, and the page scrollbar was a light strip on the dark design. Launch with
`ignoreDefaultArgs: ["--hide-scrollbars"]` for layout scans, and flag content clipped by an
`overflow-hidden` section (the audience cards were cut, not scrolling, so the old scan passed).

<a id="render-check"></a>
## A scan of an error page proves nothing (2026-11-18, T21)
A JSX comment placed directly inside `cond ? ( … )` broke the parse; the dev server showed its error
overlay (which sets `body { overflow: hidden }`) and the overflow scan reported "all clear". Every
browser check now asserts the page really rendered (all 11 sections present) before measuring.

<a id="windows-orphan-server"></a>
## Stopping the background task does not stop `next start` on Windows (2026-11-19, T24)
`TaskStop` on the shell that ran `npx next start -p 3605` left the node process listening twice; a
later `next build` then ran under a live server (the earlier "never build while 3605 is up" rule).
After stopping the task, confirm the port is free (`Get-NetTCPConnection -LocalPort 3605`) and stop
the `next start -p 3605` process by its command line if it is still there.

<a id="no-real-sends"></a>
## Never send a valid demo request from a test unless SMTP is known to be absent (2026-11-19)
A valid POST to `/api/demo-request` emails the real recipient when `.env.local` holds SMTP values.
Browser tests mock the route (`page.route`); curl tests use invalid, honeypot or oversized bodies.

<a id="repeat-clicks"></a>
## Click a jump link twice, not once (2026-12-03)
Every test clicked "Book a demo" on a freshly loaded page, and it always worked. The developer clicked
it, scrolled back up and clicked again: nothing. The Next.js router ignores a click on a `<Link>` whose
hash is already in the address bar (and it appended a hash to an existing one: `/#solutions#demo`).
Same-page jump links are now scrolled by `hash-link-fallback.tsx`; the test clicks each one twice and
also starts from `/#demo` and `/#solutions`.

<a id="device-heights"></a>
## Widths are not devices: emulate phones, short screens and landscape (2026-12-03)
The 19-width scan ran at a 900px-tall desktop viewport, so it never showed what the developer saw on
a 375×667 phone: the header and the sticky chapter bar stacked (124px, a third of a landscape phone)
with page text reading through the gaps. The responsive pass now runs under device emulation (touch,
DPR, real heights incl. 667×375 landscape) and reads viewport screenshots at those sizes. Note: one
Chrome full-page screenshot repeats itself past ~16,384px (the phone homepage is 39,000px); capture
it in clipped chunks.

<a id="focus-after-click"></a>
## A mouse click leaves focus on the link (2026-12-03)
The header was meant to slide away in the feature tour unless it held focus (`:focus-within`, for
keyboard users). Every test scrolled straight into the tour, so it passed; the developer clicked the
header's "Book a demo" first, and the clicked link kept focus, so the header stayed on top of the chapter
bar. Keep a hidden-until-focused element visible only for keyboard focus (`:has(:focus-visible)`), and
test interactions in the order a person does them: click something, then scroll.

<a id="new-tab-background"></a>
## A link that opens a new tab pauses the old one in tests (2026-12-07)
After "Book a demo" started opening the HubSpot scheduler in a new tab, the header hand-off test failed at
two sizes: the site's tab went to the background, where the browser stops running `requestAnimationFrame`,
so the scroll handler never updated. Not a site bug (a person comes back to a visible tab). In a test that
clicks a new-tab link: wait for the popup, close it and `bringToFront()` the site's page before measuring.
