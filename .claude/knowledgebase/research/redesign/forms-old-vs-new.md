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
| Redesign (PR #2) | /, /about, /compare, /resources, /free-audit (each ends with #demo) | Demo / Free audit choice, Name, Work email, Company (+ honeypot) | Same route; the email subject says "Demo request" or "Free obligation audit request". |

## Differences to decide (client/lead)
1. The old audit form also asked project name, contract types, tracking method and notes; ours asks only
   name, email, company. Add them if the audit team needs them before sending the NDA.
2. Old "Book a demo" let the visitor book a time in HubSpot directly; ours sends an email and someone
   replies. Keep the HubSpot link (or embed it) if the client wants self-booking. **Done 2026-12-07:** "Book a demo" buttons now open the HubSpot scheduler (see below).
3. Old leads land in the `audit_requests` table and HubSpot; ours land in an inbox only. If the client
   works from that table or HubSpot, our route should also write there.
4. Not tested (it would mean reading the client's data): whether that table blocks public reads. Ask the
   client to confirm its row-level security, since the old page writes to it with a public key.

## Buttons copied from the old site (2026-12-07, developer: "use their pattern for other buttons")
Rule: a button gets the destination of its old-site counterpart. Old "Book a Demo", "Book a walkthrough"
and "See the Risk Matrix in Action" open Bryan Villano's HubSpot scheduler; old "free audit" buttons open
the /free-audit page; the old site's other demo-ish buttons ("See it extract…", "See the Tracker…",
pricing, FAQ "Contact us") went to its in-page #demo band, so ours stay on our #demo form. HubSpot and the
old legal pages open in a new tab (like the old /compare "Book a walkthrough"); Log in replaces the page
(like the old "Sign In"). Destinations live in `constants/site-links.ts`.

| New-site button (where) | Old-site counterpart | Now goes to |
|---|---|---|
| Book a demo (header, hero, pricing, audit band, footer CTA, footer "Book a Demo", About hero) | Book a Demo → | HubSpot scheduler (new tab) |
| Book a walkthrough (Compare hero, tour: Executive dashboard) | Book a walkthrough → (/compare) | HubSpot scheduler (new tab) |
| See the risk matrix in a demo (diligence) | See the Risk Matrix in Action → | HubSpot scheduler (new tab) |
| Or start with a free obligation audit (hero), Claim your free audit (audit band), Check your list with a free audit (tour: Tracker) | Get a free obligation audit / Claim your free audit → / Not sure your list is complete? | /free-audit |
| Claim your free audit (on /free-audit) | Claim your free audit → (#audit-form) | the form on the page, "Free audit" picked |
| Log in (header, menu, footer) | Sign In | app.contractpower.ai/login (same tab) |
| Contact (footer) | Contact | mailto:sales@contractpower.ai |
| Privacy Policy, Terms of Use (footer) | same | contractpower.ai/privacy-policy, /terms-of-use (old site's pages, new tab; must move here before launch) |
| Resources (footer) | All Articles | /resources (was #platform) |
| Explore obligation tracking, Explore the workflow, Explore security, See it read a real contract, Bring a data room to your demo, Still deciding? Talk to us | See it extract… / See the Tracker… / See File Manager… / pricing / Contact us, all → #demo band | unchanged: our #demo form |

Where each link lives: links only the redesign renders (diligence, feature tour, audit band, the hero's
audit link, the four pages) were changed in the CMS (`scripts/content/*`, patch scripts); links the live
site also renders (settings header CTA and Log in, pricing CTA, footer) keep their placeholders in the
dataset and are swapped in code by `lib/utils/site-links.ts` until launch (CARRY-OVER).

