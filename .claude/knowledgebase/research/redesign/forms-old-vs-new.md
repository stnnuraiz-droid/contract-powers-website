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
   replies. Keep the HubSpot link (or embed it) if the client wants self-booking.
3. Old leads land in the `audit_requests` table and HubSpot; ours land in an inbox only. If the client
   works from that table or HubSpot, our route should also write there.
4. Not tested (it would mean reading the client's data): whether that table blocks public reads. Ask the
   client to confirm its row-level security, since the old page writes to it with a public key.
