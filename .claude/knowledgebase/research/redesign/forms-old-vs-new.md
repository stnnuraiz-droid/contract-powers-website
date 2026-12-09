# Forms: old site (contractpower.ai) vs new site — researched 2026-12-07

How it was checked: the old site is a Lovable-built single-page app (one JS bundle, no lazy chunks). The
bundle was searched for forms and submit code, then every page in its sitemap was opened in Chrome and the
forms counted; the free-audit form was filled with test data and submitted with **every outgoing request
blocked** (Playwright route abort), so the request could be read without reaching the client's database
(the page showed its error message, confirming nothing went through). Scripts:
scratchpad `oldsite/inspect-forms.cjs`, `count-forms-new.cjs`.

## Old site — 1 form
| Page | Form | Fields | Where the data goes |
|---|---|---|---|
| /free-audit | "Claim your free audit" | Name, Work email, Company, Project name, Contract types (chips: PPA, Interconnection agreement, O&M, Lease, EPC, Other; at least one), How do you track obligations today? (Spreadsheet, Compliance software, Calendar reminders, We don't yet), Anything we should know (optional, 2000 chars) | Straight from the browser into a database: `POST https://c--b3ce8441-409e-48b6-9736-e6df3c635fef-prod.lovable.cloud/rest/v1/audit_requests` (Lovable Cloud = a Supabase project; JSON body of the fields above; public client key in the `apikey` header). No email is sent by the page; any notification would be server-side in Lovable and cannot be seen from outside. Success text: "Thanks. We'll email you an NDA and an upload link within one business day." |

- Every other page (/, /compare, /resources, /resources/isotrol, /resources/metadata, /terms-of-use,
  /privacy-policy): 0 forms.
- "Book a Demo" / "Book a walkthrough" (3 links on /, 1 on /compare) are not forms on the site: they open
  a HubSpot meetings page (`meetings-na2.hubspot.com/bryan-villano`) where the visitor picks a time and
  HubSpot collects their details into the client's HubSpot.
- "Sign In" goes to `app.contractpower.ai/login` (the product, not the marketing site).
- Lovable's analytics (`/__l5e/trackevents`) records clicks (element path), not the typed values.

## New site — 1 form, on every page
| Version | Pages with the form | Fields | Where the data goes |
|---|---|---|---|
| Live (`main`) | / (#demo) | Name, Work email, Company (+ hidden honeypot) | Our server `POST /api/demo-request` → validated (Zod) → one email via SMTP to `CONTACT_EMAIL_RECIPIENT` (Vercel env), Reply-To = the visitor. Not stored anywhere. |
| Redesign (PR #2) | /, /about, /compare, /resources, /free-audit (each ends with #demo) | Since 2026-12-07 the old /free-audit form: Name, Work email, Company, Project name, Contract types (chips, 1+), How do you track obligations today? (select), Anything we should know (optional); no demo choice (+ honeypot) | Same route. Since 2026-12-09, once `AUDIT_DB_URL`/`AUDIT_DB_KEY` are set: a row in the client's `audit_requests` table, as the old page (success only if saved), plus a copy by email. Until then: one email listing every answer, subject "Free obligation audit request · name (company)". |

## Differences to decide (client/lead)
1. The old audit form also asked project name, contract types, tracking method and notes; ours asked only
   name, email, company. **Done 2026-12-07** (developer: "use same design pattern as in old site"): ours
   now asks the same seven questions, same options, same error and success texts, and the demo / audit
   choice is gone (see "Form matched to the old site" below).
2. Old "Book a demo" let the visitor book a time in HubSpot directly; ours sends an email and someone
   replies. Keep the HubSpot link (or embed it) if the client wants self-booking. **Done 2026-12-07:** "Book a demo" buttons now open the HubSpot scheduler (see below).
3. Old leads land in the `audit_requests` table and HubSpot; ours land in an inbox only. If the client
   works from that table or HubSpot, our route should also write there. **Done 2026-12-09** (developer:
   "whatever is doing related to book n demo nd offer free audit submission follow same method from old site"):
   the old page's submit code does one thing, `supabase.from("audit_requests").insert({...})`, then shows
   done or error (no edge function, no email, no HubSpot call; "resend" and "functions/v1" in its bundle are
   supabase-js internals). Ours makes the same insert from our server (see "Saved like the old site" below).
   "Book a demo" already matched (HubSpot scheduler, 2026-12-07).
4. Not tested (it would mean reading the client's data): whether that table blocks public reads. Ask the
   client to confirm its row-level security, since the old page writes to it with a public key.

## Form matched to the old site (2026-12-07, developer: "why you added demo here use same design pattern as in old site")
Checked on the old site's bundle (`/assets/index-U3QtsOph.js`, its zod schema and form markup): the
/free-audit form has no demo option, and the homepage's #demo band offers "Claim your free audit" (to
/free-audit) beside "Book a Demo" (HubSpot). So ours, on every page, is now the audit form only:
- Questions, order and options copied word for word; labels: "Your name", "Work email", "Company" (shared
  CMS labels, unchanged), "Project name", "Contract types you'll send", "How do you track obligations
  today?" ("Choose one"), "Anything we should know". Errors as the old site's ("Please enter your name.",
  "Pick at least one contract type.", "Please choose one." …), success "Thanks. We'll email you an NDA and
  an upload link within one business day.", failure "Something went wrong. Please try again or email
  bryan@contractpower.ai.", button "Claim your free audit".
- A text link under the form, "Prefer a live demo first? Book a demo", opens the HubSpot scheduler (new
  tab), standing in for the old band's "Book a Demo".
- The look stays ours (amber tokens, our inputs, chips drawn as checkboxes for keyboard use); only the
  pattern is copied.
- Compare's form intro was about booking a walkthrough; it now reads "Test it on your own contracts." with
  the audit description. The homepage intro ("Tell us a little about your team…") is shared with the live
  site, so it stays until launch (CARRY-OVER).
- Not changed then: leads went by email to `CONTACT_EMAIL_RECIPIENT`, not to the client's `audit_requests`
  table (difference 3, done 2026-12-09 below).

## Saved like the old site (2026-12-09)
- Same table, columns and values as the old page's insert: name, email, company, project_name,
  contract_types (array of labels), tracking_method (label), notes (null when empty). Same success rule:
  the visitor sees the thank-you only when the row is saved, otherwise "Something went wrong…".
- Different transport, on purpose: our server makes the insert after the form's checks (Zod, honeypot, body
  cap), not the visitor's browser, so a bot that skips our page can't use our site to write there, the
  endpoint and key stay out of our bundle and no CSP change is needed.
- The email to `CONTACT_EMAIL_RECIPIENT` stays as a copy ("add", not "replace"); its failure is only logged.
- Switched on by two Vercel variables the developer enters from the client: `AUDIT_DB_URL` (the Lovable Cloud
  project URL) and `AUDIT_DB_KEY` (its public anon key). Unset = email only, as before. Once set, every real
  submission (including any test) is a real row in the client's table.
- Still open (difference 4): the client should confirm the table's row-level security blocks public reads,
  since both sites write to it with a public key.

## Buttons copied from the old site (2026-12-07, developer: "use their pattern for other buttons")
Rule: a button gets the destination of its old-site counterpart. Old "Book a Demo", "Book a walkthrough"
and "See the Risk Matrix in Action" open Bryan Villano's HubSpot scheduler; old "free audit" buttons open
the /free-audit page; the old site's other demo-ish buttons ("See it extract…", "See the Tracker…",
pricing, FAQ "Contact us") went to its in-page #demo band, so ours stay on our #demo form. HubSpot and the
old legal pages open in a new tab (like the old /compare "Book a walkthrough"); Log in replaces the page
(like the old "Sign In"). Destinations live in `constants/site-links.ts`.

| New-site button (where) | Old-site counterpart | Now goes to |
|---|---|---|
| Get a demo (header and phone menu; label changed 2026-12-09 from "Book a demo") | Get a Demo → (header; old link: its #demo band, which offers "Claim your free audit" and "Book a Demo") | HubSpot scheduler (new tab) |
| Book a demo (hero, audit band, About hero; the footer CTA and footer "Book a Demo" until 2026-12-09) | Book a Demo → | HubSpot scheduler (new tab) |
| Get started, Start free trial, Talk to sales (pricing plans; until 2026-12-09 "Book a demo" to HubSpot) | Get Started, Start Free Trial, Talk to Sales (all to its #demo band) | our #demo form, which links to HubSpot (same tab) |
| Book a walkthrough (Compare hero, tour: Executive dashboard) | Book a walkthrough → (/compare) | HubSpot scheduler (new tab) |
| See the risk matrix in a demo (diligence) | See the Risk Matrix in Action → | HubSpot scheduler (new tab) |
| Or start with a free obligation audit (hero), Claim your free audit (audit band), Check your list with a free audit (tour: Tracker) | Get a free obligation audit / Claim your free audit → / Not sure your list is complete? | /free-audit |
| Claim your free audit (on /free-audit) | Claim your free audit → (#audit-form) | the form on the page, "Free audit" picked |
| Log in (header, menu) | Sign In | app.contractpower.ai/login (same tab) |
| Footer, from 2026-12-09 the old site's columns: Features, Pricing, Security, Integrations | same (#features, #pricing, #about, #features) | #features, #pricing, #security, #security (our Security + Integrations section) |
| Footer: About us, Blog, Careers, Contact | About Us #about, Blog #blog, Careers and Contact to the sales mailbox | /about, /resources, mailto:sales@contractpower.ai (both) |
| Footer: All articles, ISO search guide, Compare ContractPower | All Articles and ISO Search Guide to its resources page, /compare | /resources, /resources, /compare |
| Privacy Policy, Terms of Use (footer, Resources column) | same | /privacy-policy, /terms-of-use: our copies of the old pages, same tab (2026-12-09; they opened the old site until then) |
| Footer email sales@contractpower.ai | same | mailto:sales@contractpower.ai |
| Compare page footer (2026-12-09): Privacy Policy, Terms of Use | the old /compare footer's two links (its only links) | /privacy-policy, /terms-of-use, same tab |
| Not copied: Changelog, "All systems operational" | Changelog reopens its homepage; the status badge is fixed text | left out (no changelog page; no live status to show) |
| Explore obligation tracking, Explore the workflow, Explore security, See it read a real contract, Bring a data room to your demo, Still deciding? Talk to us | See it extract… / See the Tracker… / See File Manager… / pricing / Contact us, all → #demo band | unchanged: our #demo form |

Where each link lives: links only the redesign renders (diligence, feature tour, audit band, the hero's
audit link, the four pages) were changed in the CMS (`scripts/content/*`, patch scripts); links the live
site also renders (settings header CTA and Log in, pricing CTA, footer) keep their placeholders in the
dataset and are swapped in code by `lib/utils/site-links.ts` until launch (CARRY-OVER).

