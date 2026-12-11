### 2026-12-11 15:24 (+05) — Team review: one-word name, both articles on the site, FAQ, mock numbers, footer link
**What** The lead's eight-point review of the preview (second time asked), each point done as written:
(1) "ContractPower" as one word in the tab title, link-share name and title, logo link label, the search data's
company name and the video caption "See ContractPower in action", on every page including the 404;
(2) the Enterprise card says "SSO / SAML + advanced access controls" again; (3) the Isotrol and Metadata articles
are pages on the new site, /resources/isotrol and /resources/metadata, and the cards and "All articles" link to
them; (4) FAQ: "~2.4 months free" and "full audit logs (Enterprise)"; (5) mock screens agree: "18 projects ·
1.38 GW" (KPI 18), Sunridge PPA 214 pages in both places, Documents 1,932 = 412 + 1,284 + 236; (6) "482 MW" is
joined by a no-break space; (7) footer "Integrations" goes to the Integrations block; (8) Compare page in
American spelling (customization, amortize, productize).
**Where** feature/redesign (PR #2). New: lib/utils/brand.ts, lib/utils/keep-together.ts (keepRanges moved here
from the audience card), sanity/schemaTypes/sections/article-section.ts, sanity/schemaTypes/shared/text-block.ts
(the legal text's block, now shared), components/sections/article-section.tsx, app/resources/[slug]/page.tsx,
scripts/content/page-articles.ts. Changed: layout, page.tsx, [slug]/page.tsx, build-page-metadata, header,
video-overview, product-window, integrations-panel, story, page-hero, security, audience, pricing (schema
`featuresNew`, query, type, component), legal-text (blockquote), slug-field (accepts resources/<name>), section
registration (index, section-members, section-fields-extra, types, renderer), legal.css, home-fields, home-additions,
pages.ts, page-compare.ts, footer.ts, seed-home.ts (one-word name only; not run). Dataset production:
patch-home-additions --apply --refresh=resourcesSection --set-fields=faqSection.questions (rev
kqFWWMcoIWC2b4w90LghDo: resources links, FAQ, Enterprise featuresNew set if missing); patch-pages --apply --replace
(9 mutations: six page docs rewritten from code, page-resources-isotrol and page-resources-metadata created,
footer.newSite Integrations #security -> #integrations). KB: design-spec §5.16, CARRY-OVER.
**Why** Lead: "make sure everything is aligned as he said". The CMS fields that still read "Contract Power"
(settings.title, the home SEO title, playCaption, image alts) are rendered by the live site from the shared
dataset, so the new site corrects them in code (brandName) and the dataset is fixed after the merge (CARRY-OVER).
"SSO / SAML" sits in `features`, which the live site renders, so the new wording is a new field shown instead.
The articles are page documents with a two-part slug served only by the new /resources/[slug] route; the old text
is kept word for word except the em dashes (the site uses none; legal text is the only exception), and both pages
stay out of search and the sitemap until launch like the other new pages. 2.4 and "(Enterprise)" depart from the
old site's FAQ on purpose. Also fixed: the 2026-12-10 entry's add-on prices, which the shell had eaten
("9 per 25 contracts"): $49, $99 and $299.
Before --replace, every page doc's _updatedAt was 2026-12-09 11:28 (my last write) and there were no drafts, so no
Studio edit was overwritten. Main has no route but the home page, so the new page docs cannot affect the live site.
Not done: the logo artwork (stacked "CONTRACT / POWER") is the brand's logo file, unchanged.
**Verified** Gate green (tsc, lint, build; /resources/isotrol and /resources/metadata prerendered, /resources still
served by [slug]). Local production build: senior-check 57/57, one check per point: zero "Contract Power" in the
served HTML of all 9 pages and the 404; title, og:site_name, og/twitter title, application-name, logo label,
JSON-LD name and caption read "ContractPower"; Enterprise line present; cards link to the new pages, both return 200
with the article, no em dashes, back link /resources, zero links to contractpower.ai/resources on any page; FAQ
wording; 18 projects, 214 pp, visible rows sum to the 1,932 shown; 482 MW joined on / and /about and on one line at
320/360/375/390/414; footer Integrations lands on the block (96 px from the top) from home and from /about; Compare
spellings and no British -ise words; no console errors. Wrong turns: three first-run failures were the check itself
(rows counted twice because the integrations rows render once per layout; words glued by textContent; the
intended 404's console line). 19-width scan of both articles and /about clean. Screenshots read back: both
articles at 1440 and 390, Enterprise card, Integrations block.

### 2026-12-10 11:27 (+05) — Nine things the redesign dropped from the old site are back on the home page
**What** The developer's list of selling points taken out of contractpower.ai, put back on the new home page in
the old site's words: the hero line naming PPAs, LGIAs and ISO filings with exact citations; real examples on the
three role cards (10–50 operating projects; 60 days, 9 contracts, 14,000 pages; the curtailment question); the
full EDF quote ("It's like having a senior analyst who has read every contract in the portfolio"); the result
figures 78% faster contract review and 10,000+ energy contracts analyzed, each with the old site's source note;
"Report available on request" on the SOC 2 card; the pricing line "No seat fees for view-only users. No hidden
charges per contract."; who each plan is for; the Enterprise extras (dedicated onboarding & migration, 99.9%
uptime SLA + audit logs); the optional add-ons ($49 per 25 contracts / month, Priority processing $99 / month, M&A
due diligence $299 / project, which FAQ 6 already named).
**Where** feature/redesign. Schemas (hero, audience, testimonial, security, pricing sections): new fields marked
"(new site)": heroSection.lede, audienceCard.detail, testimonialSection.fullQuote and results[], assurance.detail,
pricingSection.lede, addOnsLabel, addOns[], pricingPlan.audience and moreFeatures. Query section-fields.ts, types
(PricingAddOn, TestimonialResult in sections-extra.ts), components (hero, audience, testimonial, security,
pricing + new pricing-add-ons.tsx), CSS (pricing, testimonial). Content scripts/content/home-fields.ts. Dataset:
patch-home-additions --apply set 14 fields where missing (rev W7HFrHB7loh53SLRyaOFNf); nothing existing changed.
KB: design-spec §5.15 (new), CARRY-OVER (Bryan to confirm the two figures).
**Why** Developer: "fix these" on a list of things "Taken out of the current site, and worth putting back".
Words read from the old site's saved bundle (2026-12-07), word for word except: role cards shortened in the old
cards' second person with the em dash removed; add-on names in sentence case and "per 25/mo" written out; the
hero keeps the old line's first three sentences ("Stop spending weeks…" left out so the hero stays at two lines);
"10K+" written "10,000+". Every item is a new field because the live home renders the seeded ones (subheading,
quote, description, intro, features): the new site shows the new field instead of, or after, the live one.
Layout: who-it's-for reserves 3 lines at 1024 and 2 from 1280 so the capacity meters stay level; the four-sentence
quote steps down a size (20/30, 28/38 from 1024); results sit under the author row, outside the figure (valid
HTML); "10–50" no longer breaks at the dash on phones.
Not done: the two figures are the old site's claims and the list itself asks for Bryan's confirmation, so they are
in, flagged in CARRY-OVER, editable or removable in the Studio. The old Lite/Base feature lists were not on the list.
**Verified** Patch dry run listed exactly the 14 new fields, then applied; the live site's queries (origin/main)
read none of these names; live home after the patch still shows "Understand your agreements…", the one-sentence
quote and "Independent security controls." and none of the new lines (0 matches each). Gate green (tsc, lint,
build). Local build: restored-check 23/23 (every line present, Enterprise keeps its 3 features, 3 add-ons with
prices, no em dashes in the five sections, meters level at 1024/1180/1280/1440/1920, no console errors); "10–50"
on one line at 320/375/390/414; 19-width scan of the five sections clean; links-check 69/69; footer-check 28/28.
Screenshots at 1440 and 390 read back (pricing, testimonial, audience, hero, security).

### 2026-12-09 12:25 (+05) — Free audit form saves to the client's audit_requests table, like the old site
**What** /api/demo-request now inserts each free audit request as a row in the client's Lovable Cloud
(Supabase) table `audit_requests`, the same columns and values as the old contractpower.ai /free-audit page
(name, email, company, project_name, contract_types as labels, tracking_method as label, notes or null), when
`AUDIT_DB_URL` and `AUDIT_DB_KEY` are set. The visitor sees the thank-you only when the row is saved (old site:
error iff the insert fails); the email to CONTACT_EMAIL_RECIPIENT is sent alongside as a copy and its failure is
only logged. Unset (today on Vercel): email only, exactly as before. "Book a demo" needed nothing: it already
opens the same HubSpot scheduler as the old site (2026-12-07).
**Where** feature/redesign: lib/audit-requests/save-audit-request.ts (new: env check, https only except localhost,
PostgREST insert with apikey + Authorization Bearer + Prefer return=minimal, 10 s timeout, no redirects, response
body never read), app/api/demo-request/route.ts, lib/utils/error-summary.ts (new: logs by error name and code),
lib/email/email-send-error-response.ts (logs name and code, not the error object), lib/email/send-mail.ts (SMTP
timeouts 10/10/20 s instead of nodemailer's minutes), .env.example and docs/SETUP.md (the two keys, set both or
neither, server-only). KB: modules/cms-seo-forms.md, research/redesign/forms-old-vs-new.md (difference 3 done,
"Saved like the old site"), CARRY-OVER (client URL + key + OK, the first real row; RLS insert-only for anon). No
Sanity or Vercel change; the env values are for the developer to enter.
**Why** Developer: "whatever is doing related to book n demo nd offer free audit submission follow same method
from old site see whatver they are doing add it in our site". Read the old site's bundle (saved 2026-12-07): its
submit does only `supabase.from("audit_requests").insert({...})` and shows done or error; no edge function call,
email or HubSpot ("resend", "functions/v1" are supabase-js internals). Decided: same insert from our server, not
the browser, so our checks (Zod, honeypot, size cap) stand in front of the client's table and the key stays out of
our bundle; the email kept as a copy ("add it", not replace).
Not done: no real submission to the client's table (rule: never write test rows there); the first real row is the
client's call once the key is set. The key was not copied from the old site's bundle: the developer gets it from
the client with their OK.
**Verified** Gate green. Security review (security-reviewer agent): no blockers; its two should-fix items applied
(no redirects, so the apikey header can't be forwarded; email failures logged by name and code, not a message that
can quote the visitor's address) and its timeout note (SMTP timeouts). Local build against a mock of the endpoint
(scratchpad audit-db-mock.cjs, site started with AUDIT_DB_URL=http://localhost:3698, a dummy key, email disabled by
an invalid CONTACT_EMAIL_RECIPIENT): audit-db-check 14/14 (one POST /rest/v1/audit_requests with the supabase-js
headers and exactly the old page's body, empty notes null; trimmed values; honeypot and invalid requests save
nothing; database 500, 400, a redirect and no answer all give the visitor the generic error, the hang after 10.1 s;
the real /free-audit form in Chrome saves the row and shows "Thanks…", and shows "Something went wrong…" when the
database fails; the server log holds no key, visitor data or database text). Without the two variables: email
path as before, nothing sent to the database (3/3). With an http:// URL: refused, generic 500, nothing sent (3/3).

### 2026-12-09 11:39 (+05) — Privacy Policy and Terms of Use are pages on the new site
**What** New pages /privacy-policy and /terms-of-use with the old site's text, word for word, in a new CMS
section type "Legal text" (`legalSection`: eyebrow, title, "Last updated" line, Portable Text body with
headings, lists, bold/italic/underline, links and a table). Every Privacy Policy and Terms of Use link
(footer Resources column, Compare page footer) now opens these pages in the same tab instead of the old site
in a new tab. Same paths as on contractpower.ai, so outside links keep working after the domain moves.
**Where** feature/redesign: sanity/schemaTypes/sections/legal-section.ts (+ index.ts, section-members.ts),
types/legal.ts (+ types/sections.ts union), lib/sanity/queries/section-fields-extra.ts,
components/sections/legal-section.tsx + legal-text.tsx (first use of @portabletext/react), section-renderer.tsx
(case, unnumbered), lib/utils/heading-ids.ts (heading anchors), app/styles/legal.css (+ globals.css import),
constants/site-links.ts (PRIVACY_POLICY_URL / TERMS_OF_USE_URL now /privacy-policy, /terms-of-use),
scripts/content/legal/privacy-policy.json + terms-of-use.json (the copied text), scripts/content/page-legal.ts,
pages.ts (two pages), footer.ts (same tab), scripts/lib/sync-pages.ts (with --replace: sets footer.newSite links
whose destination changed, by keyed path), patch-pages.ts docs. Sanity dataset production: patch-pages
--apply --replace after a dry run (created page-privacy-policy and page-terms-of-use, kept out of the sitemap
and search until launch like the other new pages; rewrote the four redesign pages with unchanged content; set
url and openInNewTab on footer newSite resources/privacy, resources/terms, compare/privacy, compare/terms).
The live site has no route for pages and its footer query does not read newSite; its own legal links ('#')
were read back unchanged. KB: design-spec §5.14 (new) and §5.13, forms-old-vs-new.md, CARRY-OVER (launch blocker
removed; legal text confirmation added; launch SEO and Studio-on-main items list the two pages).
**Why** Developer: "when i am clicking privacy policy nd terms of use it is taking me to old site why is that
isnot it worng ??? if yes change it whereever it is need". Yes: once contractpower.ai serves this site those
links would point at pages it did not have (the CARRY-OVER launch blocker of 2026-12-07).
How: the old pages are client-rendered (curl gets an empty shell) and have no Termly embed (the text is pasted
in), so a headless-browser script read each page's article and wrote Portable Text, then compared every word
with the old page: Privacy 7,068 words, Terms 2,597, identical ignoring case (the old Terms page uppercases its
headings with CSS). Wrong turns: two table rows (B, C) were first lost because Termly split the table in three
and put them in header rows; five Privacy table-of-contents links point at ids that do not exist on the old page
and were aimed at the sections they name. One correction: "AustraliaandNew Zealand" (Termly glitch) reads
"Australia and New Zealand". Kept as written: Termly's five em dashes (the client's legal text, not our copy).
Decided: heading anchors come from the heading words (editors' new headings get one automatically), which keeps
every old Terms section address; Termly's own Privacy ids (#infocollect…) are not kept.
Not done: no change to the text itself; whether it is still current is the client's call (CARRY-OVER).
**Verified** Gate green (tsc, lint, build: 14 static pages). Local build on localhost:3603: legal-check 18/18
(each page 200 with one h1 and its date; heading counts 16/16 and 19/7; the table's 3 columns and 12 rows; every
word of the live old page in order; all 32 in-text jump links have a heading on the page, no duplicate ids;
outside links open a new tab; a table-of-contents click stays on /privacy-policy and lands the heading 24px under
the header; /terms-of-use#limitation-of-liability opens at that heading; at 390px no sideways scroll and the
table scrolls in its box; footer Terms of Use from /about and Compare footer Privacy Policy open our pages in the
same tab; no page or console errors). footer-check 28/28 (the site footer on the two legal pages too; Compare
footer links to /privacy-policy and /terms-of-use, same tab). links-check 69/69 (legal links on /, /compare and
both legal pages). 19-width scan clean on both pages. Screenshots at 1440 and 390 and the phone table read back.

### 2026-12-09 10:56 (+05) — Compare page closes with the old site's comparison footer
**What** On /compare the site footer is replaced by the old /compare page's short footer: "ContractPower ·
AI-powered contract intelligence for renewable energy · 1602 Charro St, Encinitas, CA 92024 ·
bryan@contractpower.ai · contractpower.ai", then "Privacy Policy · Terms of Use · This comparison was last
reviewed on April 22, 2026. Vendor information is based on publicly available sources. Radian Digital and Power
Factors are trademarks of their respective owners and are not affiliated with ContractPower. Corrections or
feedback welcome at bryan@contractpower.ai." Words as on the old page (only the two legal names are links there;
ours open the old site's pages in a new tab), drawn in our tokens. Every other page and the 404 keep the site
footer.
**Where** feature/redesign: components/layout/footer/compare-footer.tsx (new), footer-switch.tsx (new client
leaf, usePathname), footer-link.tsx (FooterLink moved out of index.tsx to share it), index.tsx, app/layout.tsx,
constants/site-links.ts (COMPARE_PATH), app/styles/security-pricing-faq-demo-footer.css (.foot-cmp), sanity
schema footer.ts (newSite.compare: info, legalLinks, note), lib/sanity/queries/settings.ts, types/settings.ts,
scripts/content/footer.ts (FOOTER_COMPARE), scripts/lib/sync-pages.ts (sets newSite.compare on its own path,
because newSite already exists). Sanity dataset production: patch-pages --apply after a dry run (one mutation:
footer.newSite.compare; new rev Em5Oy7K6OxBEh8zKDNlgjS); the live site's footer query does not read newSite.
KB: design-spec §5.13 as-built, forms-old-vs-new.md, CARRY-OVER.
**Why** Developer, on screenshots of both Compare pages: "when you click compare page from both side both
comapres have diffrent footer then on that page use old one nd add the things nd design of old one into new
one". Read on contractpower.ai/compare: its footer is cmp-foot (two paragraphs) after a "Next step" card.
Not done: the old page's "Next step" card ("Book a walkthrough") was not brought back; our Compare page keeps
the free audit form (changed on 2026-12-07 to the old site's audit form). Asked the developer.
Decided: keep the footer in the layout and choose it with a client switch, not move it into each page, so the
built-in 404 keeps its footer and the footer CSS stays where it was verified.
**Verified** Gate green. Local build on localhost:3603: footer-check 24/24 (the site footer on /, /about,
/free-audit, /resources; on /compare one footer, the old text exactly, no em dash, Privacy/Terms to the old
pages in a new tab; with JavaScript off the server HTML already has the comparison footer and not the site
footer; header link from home to Compare swaps it in, then About swaps it back; a 404 keeps the site footer;
no overflow at 1440/1024/768/390 on /about and /compare; no page errors). links-check 61/61. 19-width scan
clean on /compare. Screenshots at 1440 and 390 read back; the first had the lines capped at 960px and wrapping
where the old page keeps the company line on one line, so the cap was removed.

### 2026-12-09 10:26 (+05) — Preview check: header label, pricing switch, FAQ, value icons, footer
**What** The four pushes of the day checked on the Vercel preview (share link), nothing sent.
**Where** Preview of feature/redesign at 191cdf6, 22c1457 and b6af09f; the live site (main) at
contract-powers-website.vercel.app.
**Why** Each change is reported done only after the real check (CLAUDE.md §7).
**Verified** 191cdf6: links-check 52/52 (header and phone menu "Get a demo" to HubSpot, hero keeps "Book a
demo"). 22c1457: pricing-faq-values 28/28 and links-check 52/52. b6af09f: footer-check 16/16 and links-check
59/59. Live homepage fetched afterwards: old footer description and columns (PLATFORM, GET STARTED), old FAQ
("Which contracts can I upload?"), $2,200 with no $2,750 or "Save 20%", no "Get a demo" or "Get started":
unchanged. Wrong turn: the first preview run of the new phone check opened a fresh browser context without the
share cookie and hit Vercel's login; it now reuses the shared context.

### 2026-12-09 10:20 (+05) — Footer matches the old site's
**What** The redesign footer now carries the old contractpower.ai footer: its description ("AI-powered contract
intelligence built specifically for renewable energy asset managers, developers, and their advisors."), the
email sales@contractpower.ai under it, three columns (Product: Features, Pricing, Security, Integrations;
Company: About us, Blog, Careers, Contact; Resources: All articles, ISO search guide, Compare ContractPower,
Privacy Policy, Terms of Use) and the bottom line "© 2026 ContractPower, Inc. All rights reserved. · Built by a
renewable energy veteran who lived the problem." Like the old footer it has no button and no separate legal row;
our "Book a demo" button and "Get started" column (Book a Demo, Log in) are gone from it (the header keeps both).
Each link goes to our equivalent: #features, #pricing, #security (Security and Integrations: our Security +
Integrations section), /about, /resources (Blog, All articles, ISO search guide), the sales mailbox (Careers,
Contact, as on the old site), /compare, and the old site's legal pages in a new tab.
**Where** feature/redesign: components/layout/footer/index.tsx, app/styles/security-pricing-faq-demo-footer.css
(.foot-email), sanity/schemaTypes/footer.ts (object "New site footer" = newSite), lib/sanity/queries/settings.ts,
types/settings.ts, scripts/content/footer.ts (new; content and link map), scripts/lib/sync-pages.ts +
patch-pages.ts (set footer.newSite only if missing). Sanity dataset production: patch-pages --apply after a dry
run (one mutation: footer.newSite set; pages and navigation skipped). The live site's footer query lists its
fields and has no spread (checked on origin/main), so it does not read newSite; its footer is unchanged. KB:
design-spec §5.13 as-built, forms-old-vs-new.md button map, CARRY-OVER launch item.
**Why** Developer, on screenshots of both footers: "compare nd match them as well nd add in new site".
Not done: "Changelog" (the old link just reopens its homepage; there is no changelog page) and the "All systems
operational" badge (fixed text on the old site, not tied to a real status check, so it would show
"operational" during an outage) were left out. "ISO search guide" goes to /resources, as the old one goes to its
resources page; there is no guide page yet.
**Verified** Gate green. Local build on localhost:3603: footer-check 16/16 (the three columns, description,
email link, bottom line, no button or legal row, no em dash on /, /about, /compare, /free-audit, /resources;
from /about the footer "Pricing" lands on the homepage pricing section after the smooth scroll; no overflow at
1440/1024/768/390; no page errors). links-check 59/59 with the 13 footer links. Screenshots at 1440 and 390 read
back. Wrong turn: the first cross-page check read the scroll position at 1.2 s, before the ~18,000px smooth
scroll had finished; the header's own Pricing link behaves the same, so the check now waits 3.5 s.

### 2026-12-09 10:08 (+05) — Pricing switch and button wording, the old site's FAQ, value icons
**What** Three old-site matches on the redesign. (1) Pricing: the Monthly / Annual switch with a "Save 20%" chip
above the plans, Annual first. Monthly shows Lite $625 and Base $2,750 with "per month · cancel anytime";
Enterprise stays $4,400 on an annual contract in both positions, as on the old site. The plan buttons read
"Get started", "Start free trial", "Talk to sales" (old: Get Started, Start Free Trial, Talk to Sales) and go to
#demo, the form with the "Book a demo" link, as the old ones went to its #demo band (before: "Book a demo" to
HubSpot). (2) FAQ: the old site's seven questions and answers in its order, word for word except em dashes, plus
"Are answers linked to the source?" in the same length; eight in all. (3) "What we stand for": each card shows a
line icon in an accent tile where its number was (target, lock, bolt, handshake; the old site's emoji redrawn);
cards without an icon, such as the free audit's three steps, stay numbered.
**Where** feature/redesign: components/sections/pricing-billing.tsx (new client switch), pricing-section.tsx,
faq-section.tsx, values-section.tsx, components/ui/value-icons.tsx (new), types/sections.ts + sections-extra.ts,
lib/sanity/queries/section-fields.ts + section-fields-extra.ts, sanity schemas pricing-section.ts (switch
fieldset; plan fields monthlyPrice, monthlyPeriod, buttonLabel), faq-section.ts (questions), values-section.ts
(icon), app/styles/security-pricing-faq-demo-footer.css + story-resources.css, scripts/content/home-fields.ts
(NEW_FIELDS faqSection + pricingSection; new NEW_ITEM_FIELDS for fields inside array items),
home-additions.ts (value icons), scripts/patch-home-additions.ts (sets NEW_ITEM_FIELDS where the item exists and
the field is missing). Sanity dataset production: patch-home-additions --apply twice after dry runs (rev
W7HFrHB7loh53SLRyNQd68: 3 switch labels + 7 plan fields; rev Q9AUvtRNEEu65SLEiX0d5e: faq questions + 4 value
icons), then patch-pages --apply --replace (the four redesign pages, so About gets the icons). The live site's
query reads none of these (checked on origin/main: pricing reads price/period/cta, FAQ reads items, values is a
type it does not render). KB: design-spec §5.10 and §5.11 as-built, forms-old-vs-new.md button map, CARRY-OVER.
**Why** Developer, on screenshots of both sites: "new site dont have this button montly to annually convertion
with save 20%", "these three buttons on old site has diffrent workind so cahnge it as well", "use the questions
nd answers from old site nd if you want to add 1,2 by yourself anser them by seeing old site answers as sample
for length add total of 8 answers", "add thse icons in new site that are missing now". Read on contractpower.ai:
switch default Annual (aria-checked true), monthly $625 / $2,750 "Billed monthly · cancel anytime"; seven FAQ
items; value emoji 🎯 🔒 ⚡ 🤝.
Not done: the shared fields (plan price/period/cta.label, faq items) were not changed (the live site shows them).
The monthly note was shortened from the old "Billed monthly · cancel anytime" so it fits one line next to the
annual "per month · billed annually". Icons are monochrome line icons, not the old colour emoji (our design rule).
Wrong turn: the first item-field patch skipped sections with no section-level new fields (the values icons did
not appear in the dry run); fixed before applying.
**Verified** Gate green. Local build on localhost:3603, pricing-faq-values check 28/28: switch labels, Annual
first, $500/$2,200/$4,400; Space turns it to Monthly ($625/$2,750, notes, Enterprise unchanged), Enter back,
focus ring visible, name "Annual Save 20%"; buttons "Get started/Start free trial/Talk to sales" to #demo in the
same tab; rows level within 1px (the raised cell's border, as before) and no overflow at 390/768/1024/1280/1440
in both positions; FAQ 8 questions in order, JSON-LD 8, first open, no em dashes; 4 icons on home and About,
free audit steps numbered 01–03; no console errors. links-check 52/52. 19-width scan clean on /, /about,
/compare. Screenshots read back (pricing both positions at 1440/1024/390, FAQ, values at 1440/390).

### 2026-12-09 09:36 (+05) — Header button says "Get a demo", like the old site's header
**What** The top-right header button (and the same button in the phone menu) now reads "Get a demo" instead of
"Book a demo". It still opens Bryan's HubSpot scheduler in a new tab. Sentence case like our other labels
("Log in"); the old site writes "Get a Demo →", our button draws its own arrow. The hero's second button keeps
"Book a demo", as the old site's hero does.
**Where** feature/redesign: lib/utils/site-links.ts (new `headerCtaLabel()`), app/layout.tsx, a comment in
components/layout/header/index.tsx. KB: research/redesign/design-spec.md §5.1 as-built, forms-old-vs-new.md
button map (header row split from "Book a demo"), CARRY-OVER launch item. No dataset write.
**Why** Developer, on screenshots of both headers: "our site in the top right corner is saying book a demo while
old site is having get a demo so change our sites button". Read on contractpower.ai: the header link is
"Get a Demo →" (href #demo, its band with "Claim your free audit" and "Book a Demo").
Not done: the settings field `headerCtaLabel` was not changed, because the live site (main) shows it in its
header and the hero's second button here reads it too; the code swaps it for the header only until launch.
The destination was not changed back to an in-page #demo: the header goes to HubSpot since 2026-12-07.
**Verified** Gate green (tsc, lint, build). Local build on localhost:3603: links-check 52/52 (header "Get a demo"
on /, /about, /resources goes to HubSpot in a new tab, the click opens it; phone 390 top bar and menu sheet show
"Get a demo" and no "Book a demo"; the hero still shows "Book a demo"); screenshots at 1440/1024/390 read back
(button 138×40, no overflow); 19-width overflow scan clean on /, /about, /free-audit.

### 2026-12-07 16:06 (+05) — Free audit form matches the old site: its seven questions, no demo choice
**What** The form at the foot of every redesign page is now the old contractpower.ai /free-audit form: Your name,
Work email, Company, Project name (two per row on wide screens), "Contract types you'll send" (chips: PPA,
Interconnection agreement, O&M, Lease, EPC, Other; one or more), "How do you track obligations today?"
(Choose one: Spreadsheet, Compliance software, Calendar reminders, We don't yet), "Anything we should know"
(optional, 2,000 characters). Same error, success and failure texts as the old site; button "Claim your free
audit". The "A demo / A free obligation audit" choice is gone (demos are booked in HubSpot); a text link under
the form, "Prefer a live demo first? Book a demo", opens the HubSpot scheduler in a new tab, as the old site's
band paired "Claim your free audit" with "Book a Demo". The route validates the new fields (Zod, lists
code-owned), its body cap went from 4 KB to 20,000 bytes (2,000 characters of notes can reach ~12 KB of
escaped JSON), and the email lists every answer with one-line answers kept on one line. Compare's form copy
("Book a 30-minute walkthrough") became "Test it on your own contracts." with the audit description.
**Where** feature/redesign: lib/validation/demo-request.ts, lib/email/send-demo-request-email.ts,
app/api/demo-request/route.ts, components/sections/demo-request-form.tsx, demo-form-fields.tsx (new),
demo-form-section.tsx, types/sections.ts, lib/sanity/queries/section-fields.ts, sanity schema
demo-form-section.ts (new group "Audit form (new site)", retired choice fields hidden), app/styles/
story-resources.css + security-pricing-faq-demo-footer.css, scripts/content/home-fields.ts + pages.ts. Sanity
dataset production: `patch-home-additions --apply --set-fields=demoFormSection.auditSubmitLabel` (9 new
redesign-only fields set on page-home's demo section, auditSubmitLabel overwritten; dry run first; the live
site's query does not read any of them, checked on origin/main) and `patch-pages --apply --replace` (the four
redesign pages). KB: research/redesign/forms-old-vs-new.md (new section, difference 1 done), design-spec §5.12
as-built, modules/cms-seo-forms.md, CARRY-OVER (parity item removed; retired fields and the shared homepage
intro to tidy at launch; client note updated).
**Why** Developer, on screenshots of both forms: "check our form fields are different nd why you added demo
here use same design pattern as in old site change it know by visiting old site". Read from the old site's
bundle: its only form is /free-audit (seven questions, no demo), and its homepage band sends demos to HubSpot.
The demo choice had been added so one form could serve every page before "Book a demo" moved to HubSpot.
**Verified** Local (localhost:3603), the API route mocked in the browser, nothing sent: form-test 26/26 (all
five pages: no demo choice, the seven questions, chips, select options, notes limit, button, demo link to
HubSpot in a new tab; on /free-audit an empty submit shows the six old-site errors and focuses the name; a
keyboard Space toggles a chip; the payload is exactly the answers; success and failure texts). API with
invalid or honeypot requests only: {} → 400 listing all six fields; unknown chip, empty list, unknown tracking
answer, 2,001-character notes → 400; worst-case escaped notes with the honeypot (12,177 bytes) → silent 200;
21,161 bytes → 413. Email built (not sent) for a hostile request: subject on one line, HTML escaped. zod
advisory GHSA-mrhx-c7xc-m3w5 (oversized collections): 6,600 items at 26 KB rejected in 34 ms, 4 MB, and the
cap stops it earlier. links-check 51/51 (5 new demo-link rows), qa home clean (form fills the new questions,
mocked success shown), qa-pages clean, widths19 clean on /, /free-audit, /compare, /about, /resources.
Screenshots at 1440, 1024, 768, 390 read back. Gate: tsc, lint, build green. Live site (contract-powers-website
.vercel.app, main) checked after the dataset patch: still the three-field form and "REQUEST A DEMO", no audit
questions. Security review (security-reviewer agent on the commit): green, no blockers; two minor findings
fixed in a follow-up commit: the notes are quoted with "> " in the plain-text email so a typed line such as
"Work email: x" can't pass for a field, and a repeated contract type is rejected ("Pick each contract type
once."); both checked with tsx, form-test 26/26 again, build green. Its notes (full nodemailer error in server
logs, pre-existing; no rate limit, already in CARRY-OVER as the Vercel WAF rule) left as they are.
Preview (15c1476, Vercel success, share link): links-check 51/51, form-test 26/26 with the route mocked (the
first run timed out waiting for /free-audit to go network-idle; the rerun passed every check).
**Not done** Our leads still go by email to `CONTACT_EMAIL_RECIPIENT` (today the developer's test inbox), not
the client's `audit_requests` table (difference 3, client decision). The old site's look (blue, condensed caps)
was not copied, by the standing design rule. The homepage form intro stays as written because the live site
shows it. Retired fields stay in the dataset (patch scripts only add). audit-test.cjs (the old choice) retired.
A real send was not made (rule: never without a mock); the developer can submit once on the preview.

### 2026-12-07 12:59 (+05) — Buttons copied from the old site: "Book a demo" opens Bryan's HubSpot scheduler
**What** Every button now goes where its old-site counterpart does (map in research/redesign/forms-old-vs-new.md).
"Book a demo" (header, menu, hero, pricing, audit band, footer CTA, footer "Book a Demo", About hero), "Book
a walkthrough" (Compare hero, tour Executive dashboard) and "See the risk matrix in a demo" open
`meetings-na2.hubspot.com/bryan-villano` in a new tab with "(opens in a new tab)" for screen readers. The
free-audit links (hero, audit band, tour Tracker) open /free-audit; on that page "Claim your free audit"
still scrolls to the form with "Free audit" picked. Log in (header, menu, footer) →
app.contractpower.ai/login (same tab); footer Contact → mailto:sales@contractpower.ai; Privacy Policy and
Terms of Use → the old site's pages (new tab); footer Resources → /resources (was #platform). Kept on our
#demo form because the old site kept their counterparts on its in-page #demo band: Explore obligation
tracking, Explore the workflow, Explore security, See it read a real contract, Bring a data room to your
demo, Still deciding? Talk to us. How: links only the redesign renders were changed in the CMS
(`scripts/content/*`; `patch-home-additions --refresh=diligenceSection,featureTourSection,auditCtaSection
--set-fields=heroSection.secondaryLink`, a new narrow option that only accepts NEW_FIELDS; `patch-pages
--replace`); links the live site also renders keep "#demo"/"#" in the dataset and are swapped in code
(`lib/utils/site-links.ts`, URLs in `constants/site-links.ts`). ButtonLink/TextLink, the header CTA, footer
links and tour cards open other sites in a new tab. **Not done** No embed of HubSpot (a link, like the old
site; no CSP change). The form keeps its Demo option. Privacy/Terms point at the old site and must move here
before launch (CARRY-OVER blocker); shared CMS links to be set at launch (CARRY-OVER). **Wrong turn** The
first hand-off test run failed at 2 sizes: the new tab pushed the site's tab to the background, where
requestAnimationFrame stops; a test artifact, fixed in the test (lessons/testing.md#new-tab-background).
**Where** `feature/redesign` (PR #2): constants/site-links.ts, lib/utils/site-links.ts (new), button.tsx,
header, footer, layout, page.tsx, [slug]/page.tsx, pricing-section, tour-index, resources-section,
scripts/content/*, patch-home-additions.ts; dataset od3wdv7x/production: home page sections diligence,
featureTour, auditOffer and hero.secondaryLink, and the four page documents (redesign-only; the live site
skips them). KB research forms-old-vs-new.md, design-spec §5.1, CARRY-OVER, lessons + rules/testing.md.
**Why** Developer: "book a demo on their site is giving this [HubSpot calendar] use their pattern for other
buttons as well". **Verified** gate green. A read-only diff of dataset vs content files before writing
showed only the link URLs (plus publishedAt on the pages); dry runs listed 4 refreshes and 4 page
replacements; applied (home rev 6qs9WWtENKvYL0ZWXK8rKk, 4 page mutations). Local prod: link check 46/46
(destination, new-tab attributes and screen-reader note on every copied button across 5 pages; header click
opens the HubSpot scheduler in a new tab and the site tab stays; hero audit link lands on /free-audit; its
CTA shows the form with "Free audit" picked); hand-off 42/42 at 7 sizes; tour 17/17 (audit check updated to
/free-audit); homepage QA clean (mocked form success); page QA clean, Compare "Talk to us" still lands on the
form; 19-width scan clean. Live site after its 1-minute refresh: unchanged (0 HubSpot/free-audit/login
links; still "#demo" and "#"). Preview (39460cb, Vercel success): link check 46/46; phone 390x844: the menu's
"Book a demo" opens "Meet with Bryan Villano" (HubSpot) in a new tab, menu Log in → app sign-in.

### 2026-12-07 12:26 (+05) — Forms: old site vs new site, and where the old site's data goes
**What** Investigation. Old site: 1 form (/free-audit), 7 questions, sent straight from the browser into the
client's Lovable Cloud (Supabase) table `audit_requests`; "Book a demo" there is a HubSpot meetings link,
not a form. New site: 1 form (name, email, company; the redesign adds a Demo / Free audit choice), on the
homepage live and at the foot of all 5 redesign pages, emailed through `/api/demo-request` and SMTP,
stored nowhere. Four differences for the client listed in research/redesign/forms-old-vs-new.md.
**Not done** No test row was written to the client's database: every outgoing request was blocked during
the test submit. Whether the old table blocks public reads was not probed (it would mean reading the client's data);
listed as a question. No code change. **Where** KB research/redesign/forms-old-vs-new.md (new), change log.
**Why** Developer: "how many forms are on previous website nd new site compare ... where the form data is
being submitted in old site". **Verified** Old bundle searched (1 `form`, 1 `onSubmit`, 1 insert into
`audit_requests`); Chrome on all 8 sitemap pages: forms 1 (/free-audit) and 0 elsewhere; blocked submit
captured `POST …lovable.cloud/rest/v1/audit_requests` with the 7 fields and the page then showed "Something
went wrong" (so nothing was saved); new site in Chrome: live / has 1 form (name, email, company; other paths 404), redesign preview has 1 form on each of
/, /about, /compare, /resources, /free-audit.

### 2026-12-04 12:10 (+05) — Vercel toolbar (round button on the preview link) switched off
**What** The developer asked to remove a dark round button (Vercel triangle + menu
lines) that they and their senior see on the preview share link. It is the Vercel Toolbar (preview
comments and tools), which Vercel injects into preview deployments: the preview HTML loads
`https://vercel.live/_next-live/feedback/feedback.js`; the repo has no toolbar code (only the CSP
`frame-src https://vercel.live` allowance in next.config.ts); production
(contract-powers-website.vercel.app, our title and CSP) serves no reference to it, so site visitors never
see it. **Done (developer asked to remove it permanently)** In the developer's Vercel project, Settings > General >
Vercel Toolbar: Pre-Production Deployments and Production Deployments both set Default > Off and saved
(this also ends preview comments). Vercel applies it to new deployments only; its "Redeploy" button was
not used (it would redeploy production); this push makes the new preview. Production picks it up at its
next deploy (visitors never saw it there). A Vercel 2FA prompt appeared on the way and was set to "Remind
Me in 1 Day" (no security setting changed; the developer should set up 2FA). No code change. **Where**
Vercel project settings (developer's account); KB change log, CARRY-OVER. **Why** Developer: "why is this icon here ... i want it to be removed". **Verified**
Playwright on the share link: the feedback.js request is present; `curl` on both production addresses:
0 matches for vercel.live in the HTML. After the setting and the new preview (a519ef7, Vercel "Deployment has
completed"): the share link renders (our title) at 412x968 and 1366x768 with 0 requests to vercel.live
(was 1). Docs: vercel.com/docs/vercel-toolbar/managing-toolbar.

### 2026-12-03 16:30 (+05) — Client logos load up front
**What** The logo strip's images now load eagerly (`loading="eager"` in logo-strip-section.tsx) instead of
lazily. **Where** `feature/redesign` (PR #2). **Why** The preview check of the previous entry found 3–7 of
9 logos loaded on arrival: lazy images only load as they near the screen, so a logo could pop in as the
row slides it into view (slow phones). Nine small files right under the hero. **Verified** gate green;
local prod: 9/9 logos loaded on arrival at 412 and 1440 (was 3 and 6 on the preview), marquee moves,
pauses and resumes, reduced motion still; homepage QA clean.

### 2026-12-03 16:17 (+05) — One chapter bar at every width, demo jumps land on the form, scrolling client logos
**What**
- Feature tour bar: the site header now slides away inside the tour at every width (was under 1024px only),
  and it no longer stays on screen after a mouse click on one of its buttons. Cause, checked on the
  deployed preview: the header was kept visible while it held focus (`:focus-within`), and a clicked
  "Book a demo" link keeps focus; now only keyboard focus counts (`:has(:focus-visible)`).
- The chapter bar sizes itself to its room (container queries on `.ft-nav`): ≥1120px every chapter by
  name; 480–1119px numbered circles with the current chapter named (names kept for screen readers, title
  on hover); under 480px one button "05 PowerReg ⌄" that opens the full list (Esc, a tap outside or a
  pick closes it). Nothing is cut off at any width. Hooks moved to `feature-tour/tour-nav-hooks.ts`;
  a space between number and name so screen readers say "05 PowerReg", not "05PowerReg".
- "Book a demo" landing: on desktop the label lands just under the header and the frame fits the screen
  (height clamp(540px, 100svh − 200px, 680px); tighter form padding on screens ≤ 820px tall); on phones
  and tablets (photo stacked above the form) the jump lands on the form. `#audit` lands the same way.
  Phone photo half 420 → 340px.
- Client logos: the static grid is now a slow marquee (≈40 s loop, ~39 px/s, pauses on hover, a pause
  button for WCAG 2.2.2, reduced motion = one still wrapped list; the copy is aria-hidden + inert) with
  nine companies: the six CMS logos plus MN8 Energy, Atlas Renewable Energy and EDF, downloaded from the
  client's site (contractpower.ai/logos/, developer approved), turned into transparent marks in
  `assets/logos/` and kept in code until launch (live site shares the dataset). Our look stays (one soft
  white on dark), not the old site's white cards.
- 320–359px phones: "ContractPower" in the comparison cards and "GDPR compliant" in the security facts
  overflowed their boxes; one step smaller there.
**Where** `feature/redesign` (PR #2): tour-nav.tsx, tour-nav-hooks.ts (new), logo-strip-section.tsx,
logo-marquee-toggle.tsx (new), assets/logos/*, feature-tour.css, globals.css,
security-pricing-faq-demo-footer.css, diligence-compare.css, story-resources.css; KB design-spec
§5.1/§5.3/§5.12, photos.md (logo sources), lessons/testing.md (#focus-after-click), rules/testing.md,
CARRY-OVER (logos to CMS at launch; vector logos). No dataset change.
**Why** Developer: the feature bar still stacked under the header on mobile, tablet and large screens;
"Book a demo" scrolled to half the section; show all the client's companies with a moving strip like
the old site.
**Not done** The 3 logos are 225px sources (fine at 20–32px tall); vector versions asked for in
CARRY-OVER. The frame is 16px taller than a 1280×720 screen (the button is in view).
**Verified** gate green. Local prod server: header hand-off 35/35 at 375×667, 412×968, 667×375, 768×1024,
1024×768, 1366×768 and 1920×1080 (one bar, nothing clipped, back outside the tour, stays away after a
click on the header "Book a demo", back on keyboard focus); the previous build on the preview fails that
click case (header 68px on screen); tour test 17/17 (phone button names the chapter, opens all 7 by name,
Esc closes and returns focus, picking a chapter closes the list and lands below the bar); round-4 test
11/11; demo landing at 9 sizes: button in view everywhere, frame fully in view at 1920/1440/1366/1024,
form at the top on phones and tablets; logos: 9 loaded, moves ~39 px/s, button pauses and resumes,
reduced motion still; click tests 18/18 + menu, footer, back button, keyboard; homepage QA and 4 pages
clean; 19-width scan clean; device matrix 19 devices × 5 pages clean (no overflow, nothing past the edge, no clipped or overlapping text, no target under 24px); /about → #pricing lands on pricing (~3 s smooth scroll, same as the previous build; the page test now waits 3.5 s).

### 2026-12-03 14:39 (+05) — "Book a demo" works every time; one bar on small screens in the feature tour
**What**
- Same-page jump links (`#demo`, `#pricing`, `#audit`, tour chapters, skip link) are now scrolled by
  `hash-link-fallback.tsx` instead of the Next.js router. Cause: the router ignores a `<Link>` click whose
  hash is already in the address bar, so "Book a demo" did nothing the second time (or on a page opened
  at `/#demo`) until another anchor changed the address; it also built `/#solutions#demo`. The handler
  pushes a clean `/#demo`, scrolls on the next frame (the mobile menu releases its scroll lock first),
  and on keyboard activation moves focus to the target (sections and `#main` get `tabindex=-1`, no ring;
  the hidden `#audit` marker hands focus to its section). Cross-page `#pricing` fallback unchanged.
- Responsive sweep (from the developer's 375×667 screenshot): under 1024px the site header slides away
  while the Platform features chapters are read, and the chapter bar sticks at 12px in its place
  (`data-tour-reading` set by `tour-nav.tsx`; the header is back outside the tour, with the menu open, or
  when keyboard focus moves into it). The header pill now blurs what scrolls under it (text read through
  it). The chapter bar fades the edge that has more pills behind it (its chrome moved to a new
  `.ft-nav-bar` wrapper so the mask only touches the pills); phone pills get 12px side padding.
**Where** `feature/redesign` (PR #2): hash-link-fallback.tsx, tour-nav.tsx, feature-tour.css,
globals.css; KB design-spec §5.1, lessons/testing.md (#repeat-clicks, #device-heights), rules/testing.md.
No dataset change.
**Why** Developer: "Book a demo" buttons did not work until another button was clicked; make sure the
site is responsive on mobile, tablet, laptop and large screens.
**Not done** The 11px small-caps labels (design type scale) stay; the 2-of-4 last logo row at 768 stays
(earlier layout); tap targets were checked to the WCAG 24px floor only (text links are 24px tall).
A dark round button at the right edge of the developer's screenshot is not part of the site (the only
fixed-position element is the skip link): a browser extension or the Vercel toolbar.
**Verified** gate green. Local prod server: click test 18/18 (before 12/18; header twice, hero, starting
at `/`, `/#solutions` and `/#demo`, desktop and phone); phone menu "Book a demo" twice, footer link, back
button, skip link by keyboard (focus on #main), keyboard hero link (focus on #demo, no ring); header
hand-off 16/16 (phone, landscape, tablet; desktop unchanged; top bar 19% → 9% of a 375×667 screen,
33% → 16% of 667×375); device matrix 19 devices × 5 pages (360×740 to 2560×1440, touch, DPR, landscape phones and tablets): no overflow, nothing past the edge, no clipped or overlapping text, no target under 24px; homepage QA clean (11 widths, a11y, FAQ, mocked form, video), 4 pages clean incl. /about → #pricing, 19-width scan clean; tour test 14/14, round-4 test 11/11; phone, landscape,
tablet and laptop screenshots read.

### 2026-12-03 11:17 (+05) — Compact footer: towers band tucked behind the links
**What** The footer's towers photo band no longer sits in its own strip below the links. From 768 px it
slides up behind the bottom of the link area (the band's top is transparent, links keep z-index 4);
band 280 → 220 px (180 px on phones, where the lead asked for presence), top padding 96 → 72 px
(72 → 56 on phones). CSS only (`security-pricing-faq-demo-footer.css`).
**Where** `feature/redesign` (PR #2). No dataset change.
**Why** Developer: the footer took too much space (a mostly empty photo strip).
**Verified** gate green; local prod server, footer height 687 → 435 px at 1024/1440, 823 → 611 at 768,
861 → 769 at 390; gap from the last link to the legal bar 311 → 83 px (desktop); every footer link
passes an elementFromPoint hit test (nothing covers them); screenshots read at 1440 and 390; 19-width
scan clean; homepage QA clean (11 widths, a11y, FAQ, mocked form, video); 4 pages clean.

### 2026-12-03 10:30 (+05) — Six role cards in one design + free obligation audit band
**What**
- Roles: the three extra roles (tax equity & lenders, EPC & O&M teams, land teams) are now full photo
  cards like the main three (04–06: number, illustrative telemetry chip, photo, title, description,
  link) in one six-card grid; the compact "Also built for" list and its CSS are removed. Extra-role
  data still comes from `moreRoles` (redesign-only); new optional `title`/`link` fields, the link
  defaulting to the main cards' link (#demo). Telemetry moved to `audience-telemetry.tsx` with three
  new chips (defined terms linked across 3 sets, NTP to COD 6/9 milestones, 4 lease renewals due).
  Tablet tabs (768–1023) wrap to 3 × 2. Role pills render in sentence case like every site label
  (CMS has "Asset Management"); EPC/NTP/COD/RTO added to the kept acronyms.
- New photos (developer approved the download): Pexels 7433837, 6961085, 3030296 at 1200 px in
  `assets/photos/role-*.jpg`; logged in research/redesign/photos.md.
- Free-audit band: new `auditCtaSection` (full chain), unnumbered, right before the demo form:
  "No commitment required", "Get a free obligation audit.", the 72-hour offer (Free audit page facts),
  "Claim your free audit" → #audit (form preselects the audit), "Book a demo" → #demo, four assurances,
  beside an illustrative sample result (41 in your list / 58 in the contracts / 17 missing, three
  findings with verdicts) reusing the feature preview frame.
- **Dataset (production, page-home):** `patch-home-additions --apply` appended `auditCtaSection`
  (→ rev 7kdtQWF…owS3LL); re-run: nothing to do. No change to `audienceSection` data.
**Where** `feature/redesign` (PR #2); dataset od3wdv7x/production.
**Why** Developer: give the extra roles the same look as the main cards, and add the old site's
free-audit call to action (in our design).
**Not done** CMS tidy at launch (role casing, unused `moreRolesHeading`) → CARRY-OVER.
**Verified** tsc + lint + build green. Local prod server: round-4 test 11/11 (6 cards, 6 chips,
6 photos loaded, 2 rows at 1440, sentence-case pills, all links #demo, band between Resources and the
form and unnumbered, sample aria-hidden, "Claim your free audit" lands on the form with the audit
selected, "Book a demo" selects demo, 0 console errors; at 820 px 6 tabs in 2 rows, none clipped, one
panel shown, End key reaches Land teams). Tour test 14/14, homepage QA clean at 11 widths, 19-width
scan clean over roles, band and tour, 4 pages clean. Screenshots read at 1440/820/390 (an empty-looking
tablet photo was lazy-load timing in the capture; verified loaded). Live site after the write and an
ISR refresh (Age 0, then 3): 11 sections, identical headings and text length, sitemap identical.

### 2026-12-03 09:35 (+05) — Platform features tour: overview of every module, then the 7 features one by one
**What**
- New section type `featureTourSection` (full chain: schema, registry, section members, types, GROQ,
  component, renderer, seed content), unnumbered, placed right after Platform. Overview of 9 cards
  (New: due diligence risk matrix → #diligence; 01–07 linking to their chapters; Amendment management
  marked "On the roadmap", not linked), then 7 chapters: ClauseSense AI engine, Tracker, File manager,
  Diligence module, PowerReg, Pre-made agents, Executive dashboard. Each chapter: kicker, headline,
  body, tags, link, an illustrative product preview built in HTML/CSS (fictional Westline portfolio,
  "Illustrative data" badge, hidden from screen readers) and a full-width row of point tiles.
- Sticky chapter bar with scroll-spy (`aria-current`; plain anchors without JS; the active chip is
  scrolled into the bar on phones). Phones: the overview becomes a swipe row, points a compact list,
  tags hidden; odd point tiles span the row at 2-column widths. Previews adapt via container queries.
- The redesign's 5-card tools bento is removed (component + CSS); its modules are all in the tour.
  `platformSection.tools` stays in the schema and dataset because the live site renders it (query and
  types no longer read it on this branch). New icons (ClauseSense, Tracker, Executive, Amendment).
- `patch-home-additions.ts` gains `--refresh=<type>`, which rewrites an appended section of a NEW
  type only (other types are refused; tested with platformSection).
- **Dataset (production, page-home):** appended `featureTourSection` at the END of `sections[]`
  (rev 7kdtQWF… → dJOlVhT…), then `--refresh=featureTourSection` for a copy fix (→ yQU7zAU…).
**Where** `feature/redesign` (PR #2); dataset od3wdv7x/production.
**Why** Developer: the client's site introduces the platform features briefly, then explains each of
its 7 features in turn; add them and improve the design further. Advisor-reviewed: new section type
(live-safe), only client-published facts (agents and amendments kept thin, amendments flagged roadmap),
executive chapter shows compliance by project so it does not repeat the product window.
**Not done** Removing `tools` from the schema/dataset and repointing the Platform link (launch);
confirming the roadmap/benchmark/ISO claims with the client → CARRY-OVER.
**Verified** tsc + lint + build green. Local prod server: tour test 14/14 (9 cards, 7 chapters/previews/
pills, no duplicate ids, card 03 and pill 05 land below the sticky bar, scroll-spy follows clicks and
manual scroll, risk-matrix card reaches #diligence, Tracker audit link preselects the audit, previews
aria-hidden, 0 console errors, phone swipe row with no page overflow, active chip scrolled into view);
19-width scan clean; homepage QA clean at 11 widths (1 h1, 0 heading skips, 0 unnamed controls, FAQ,
mocked form, video); 4 pages QA clean. Screenshots read at 1440/1024/768/390/320 (wrong turns fixed:
5-point chapters left a short preview beside a long column → points moved to a full-width row; 3,000 px
phone overview → swipe row; chip centring used offsetLeft → now measured from the bar). Live site after
the write and an ISR refresh (Age 0, then 3): 11 sections, identical headings and text length (3,956),
no tour copy, sitemap identical (one URL).

### 2026-12-02 17:47 (+05) — Pages: About, Resources, Compare, Free audit (+ header links); dataset write create-only
**What**
- Lead flagged four pages missing versus the client's site. New dynamic route `app/[slug]/page.tsx`
  renders any CMS page by slug (home → redirect to /); homepage-only reordering via a `reorder` prop.
- New section types (full chain): `pageHeroSection`, `tableSection` (keyboard-scrollable region,
  pinned row names, highlighted column, sideways hint on phones), `cardsSection` (profile cards).
  Demo form gains `defaultInterest` (Free audit page opens on the audit). Values grid adapts to 2–4
  items; values/table/cards ids come from the section key (no duplicate ids on a page).
- Pages: /about (hero, story, values, logos, testimonial, demo), /resources (hero, articles, testimonial,
  demo), /compare (hero, recommendations by portfolio size, 4-way feature table with methodology note,
  vendor profiles, year-one build vs buy costs, when building makes sense, 10 FAQs with JSON-LD,
  testimonial, walkthrough form), /free-audit (hero, three steps, sample output table, audit form).
  Copy from the client's pages; facts kept exactly, wording in house style, no em dashes.
- Header: new `navigation.pageLinks` (About, Resources, Compare, Free audit) appended to the CMS items.
  `HashLinkFallback` sends CMS links like `#pricing` on sub-pages to the homepage section.
- **Dataset (production):** `scripts/patch-pages.ts --apply` created page-about, page-resources,
  page-compare, page-free-audit (seo.includeInSitemap=false, allowSearchEngineIndexing=false), uploaded
  4 photos from assets/photos, set navigation.pageLinks (5 mutations). `seed:home` not run; it now
  calls the same `syncPages` so a full re-seed recreates the pages and links.
**Where** `feature/redesign` (PR #2); dataset od3wdv7x/production.
**Why** Lead's review ("yeh pages bhi missing hai"). Advisor-reviewed: keep the live sitemap/nav clean.
**Not done** Footer links to the pages, sitemap/indexing flags (launch), the client's extra audit-form
fields, re-confirmation of Compare's competitor statements → CARRY-OVER.
**Verified** tsc + lint clean (scripts type-checked too), build lists /about /compare /free-audit
/resources as static ISR pages. Local prod server: each page 200, 1 h1, 0 heading skips, 0 unnamed
controls, 0 duplicate ids, hero photo loaded, 0 console errors; overflow/clipped-text scan clean on
4 pages × 11 widths (found and fixed: screen-reader labels escaping the table scroll box at ≤414 px);
#pricing on /about lands on the homepage section, #demo on /compare stays on the page; full-page and
390 px screenshots read back; homepage QA still clean. Live site after the write: sitemap.xml identical
(one URL), live nav has no new links, /about etc. still 404 there, homepage content length unchanged.

### 2026-12-02 17:23 (+05) — Client-gap sections on the homepage + free-audit option; dataset patched append-only
**What**
- Six new CMS section types (full chain: schema, registry, section members, types, GROQ, component,
  renderer, seed): `diligenceSection` (risk matrix, ratings, 6 points, how it works, illustrative
  register), `comparisonSection` (vs generic legal AI / manual review, raised "ours" column, cards on
  phones), `planComparisonSection` (feature-by-plan table as a disclosure under pricing),
  `storySection` (founder story, timeline, stats), `valuesSection` (joins the story sheet),
  `resourcesSection` (2 articles + LinkedIn, external links in a new tab).
- New fields on existing sections: hero `secondaryLink` ("Or start with a free obligation audit" →
  #audit), audience `moreRoles` (tax equity & lenders, EPC & O&M, land teams), security `facts`
  (AES-256, GDPR, 99.9% uptime, retention), demo form `interest` choice (demo / free audit). The API's
  Zod schema accepts `interest: "demo" | "audit"`; the email subject/body say which.
- Branch page order via `PAGE_ORDER` in section-renderer.tsx. SectionLabel keeps "ContractPower" cased.
- Copy: client's facts (contractpower.ai), our wording, sentence case, no em dashes; design in our tokens.
- **Dataset (production, page-home):** `scripts/patch-home-additions.ts --apply` appended the 6 sections
  at the END of `sections[]` and set the 9 new fields only where missing (rev gwfUwCC… → 7kdtQWF…).
  `seed:home` was deliberately NOT run (it replaces the whole document and has drifted from live).
**Where** `feature/redesign` (PR #2); dataset od3wdv7x/production.
**Why** Lead and developer asked for the sections the client's current site has and ours lacked
(research/old-site-gap). Advisor-reviewed plan: append-only patch so the live site is untouched.
**Not done** Edits to content the live site renders (tools 5→8, role 3 title, FAQ +2, plan CTAs,
nav/footer links) → CARRY-OVER. Separate pages (About, Resources, Compare, Free Audit) are the next slice.
**Verified** tsc + lint clean, build compiled. Live production homepage before/after the patch (after an
ISR refresh, Age 3s): 11 sections, identical headings, identical content length (78,483), none of the new
copy present. Local prod server: screenshots of every new section at 1440/1024/390 read back; QA script
clean at 11 widths (no overflow/clipping, 1 h1, 0 heading skips, 0 unnamed controls, FAQ, form
invalid/success with the API mocked, video plays, 0 console errors); audit flow: hero link → #audit,
audit preselected, note + "Request my free audit" shown, mocked API received `interest: "audit"`;
plan table opens (22 rows). Patch re-run reports nothing left to do.

### 2026-12-02 16:39 (+05) — Investigation: section gap analysis against the client's current site
**What** Compared contractpower.ai (18 sections + /compare, /free-audit, /resources, legal pages) with
the redesign (12 sections). Missing: feature deep dives, risk-matrix diligence section, "vs generic
legal AI" table, full plan comparison, founder story, values, resources/articles, free-audit offer;
partial: modules (5 vs 8), roles (3 vs 6), pricing toggle/CTAs, FAQ (5 vs 7), security details,
footer links. Dossier: `.claude/knowledgebase/research/old-site-gap/research.md`.
**Where** KB only, branch `feature/redesign` (not pushed). No code changed.
**Why** Developer asked what our design is missing before deciding next steps.
**Not done** Nothing built; awaiting the developer's choice of which gaps to fill.
**Verified** Playwright outline (headings, links) of both sites plus element screenshots of every
client section, read back.

### 2026-11-30 14:52 (+05) — Layout pass: sheets, bento tools, centred heads
**What**
- Developer asked for a more presentable, "amazing" layout. The page read as one long dark column
  with the same left-heading/right-copy pattern in every section.
- Page rhythm: Platform and Security now sit in large rounded "sheets" on a lighter warm surface,
  so the page alternates plain sections, sheets and photo bands.
- Platform tools: the busbar + five equal cards became a bento grid (two large, three compact), each
  with a small illustrative preview (files, data-room progress, tariff search, agent chips, risk
  matrix + legend). New component `components/sections/platform-tools.tsx`.
- Centred section heads for Roles and Pricing; the Integrations intro is centred above a wider
  settings window.
- New stylesheet `app/styles/layout-v4.css` in its own `layout` cascade layer; the 275 lines of
  dead busbar/tools CSS were removed from `about-platform.css`.
**Where** branch `feature/redesign` (PR #2): platform-section.tsx, platform-tools.tsx (new),
audience-section.tsx, pricing-section.tsx, security-section.tsx, globals.css, layout-v4.css,
about-platform.css.
**Why** Variety in layout and clearer product storytelling, without changing content or the theme.
**Not done** No CMS/content changes (the headline question is still open); hero, testimonial, FAQ
and demo layouts unchanged; the preview mini-UIs are fixed illustrative data, not CMS fields.
**Verified** `npx tsc --noEmit` + lint clean, `npm run build` compiled; production server on :3603:
screenshots of Platform/Security/Pricing/Roles at 1440, bento at 1024 and 1440, Platform/Security
at 390, all read back; QA script: no horizontal overflow or clipped text at 11 widths (320–1920,
real scrollbars), 1 h1, 0 heading skips, 0 unnamed buttons/links, FAQ opens, form shows
aria-invalid then mocked success (API route mocked), video plays, 0 console errors.

### 2026-11-20 23:00 (+05) — Differentiate from the client's old site: warm dark theme, floating nav, centred hero
**What**
- Compared section by section with contractpower.ai (the client's current site): both were all-dark
  navy with a cool accent, dark product shots and card grids. Built two candidates on the real site
  (light; warm dark) via a tokenised theme system; the developer chose **warm dark**.
- Theme system: every colour now comes from per-theme base values (`--bg-rgb`, `--fg-rgb`,
  `--accent-rgb`, `--panel-rgb`, surfaces, text, accent) with derived values recomputed per scope;
  `<html data-theme="warm">` (charcoal #0E0C0A, gold #F2A93B). Light and night themes remain
  available; `.theme-island` keeps photo sections dark inside a light page.
- Floating rounded navigation bar (logo · links · Log in + demo inside one pill); pill buttons
  site-wide with the primary arrow in its own circle; centred hero with a bottom "dock" (stats + live
  AI answer) instead of the old left-aligned copy + product shot.
- Earlier today, from team feedback: no decorative lines, no mono font, no em dashes (site + CMS),
  number pills for section labels, smooth + full-HD overview video (now re-coloured gold).

**Why**
- Client feedback: the new site still resembled the old one it replaces.

**Verified**
- tsc, lint, build green. On `next start`: overflow scan at 9 widths (only the hidden screen-reader
  line flagged), a11y (1 h1, no skips, all controls named — the play button via aria-labelledby),
  functional suite (FAQ, form states with mocked route, tabs, reduced motion), screenshots of every
  section at 1440 and the header/hero at 1440/1280/390 + mobile menu.

### 2026-11-19 21:55 (+05) — "Live Line" redesign (branch feature/redesign, not merged)
**What**
- Client + team rejected the first design and three quick concepts ("junior"). Research (contractpower.ai,
  16 energy/SaaS reference sites, Pexels photography, CSS-first motion) and a design-director spec
  (`research/redesign/design-spec.md`) led to "Live Line": the page as an electrical single-line
  diagram at night — page spine + section nodes that energize on scroll, busbars/packets, one night
  duotone for every photo, Archivo (wide) + Inter + Geist Mono, fictional HTML product UI.
- Every section rebuilt on the existing CMS content (three parallel implementation agents + lead
  integration); mandated Figma logo SVG; Figma client logos as a monochrome hairline grid.
- Confidential dashboard: replaced in Sanity by a fictional image (live site), badge → PRODUCT PREVIEW;
  the PNG is removed from this branch and from the seed script; the redesign renders HTML instead.
- Two design-critic passes (6.5 → 8/10) and all P1/P2 fixes applied.

**Where**
- app/globals.css (+ app/styles/*.css layered as components), app/layout.tsx, components/ui/*,
  components/sections/* (+ product/, audience-tabs.tsx), components/layout/*, assets/photos/*,
  section-renderer (numbering + logos-after-hero order), scripts/seed-home.ts, CARRY-OVER.

**Why**
- Owner request: a professional, eye-catching energy & power design the team will applaud.

**Decisions**
- New photos ship in code and the CMS image fields are not used yet: the live site shares the Sanity
  dataset, so changing CMS images/order would change production before approval (CARRY-OVER).

**Verified**
- tsc, lint, next build green. On `next start`: 41-width real-scrollbar scan ALL CLEAN; 1 h1, no heading
  skips, every image/button/link/input named, no target < 24px, first tab stop = skip link; FAQ
  exclusive open; form invalid-email → aria-invalid, mocked 500 → error, mocked 200 → success (route
  mocked, nothing sent); tablet tabs keyboard; reduced motion hides no text; no console errors or
  failed requests; section screenshots at 1440/1024/390 reviewed twice by a critic agent.

### 2026-11-19 12:10 (+05) — Laptop audience cards, dark scrollbar, real-scrollbar QA (T26)
**What**
- Developer saw "still scroll" at 1280px (their laptop: 1920 screen at 150% → 1265px viewport).
  Re-tested in real Chrome WITH classic scrollbars (earlier Playwright runs hid them):
  - Audience cards (3 × 304 + gaps) did not fit at 1009–1340px: the third card was cut off at the
    section edge and the arrows did nothing on desktop. Now the selector shrinks first (to 150px),
    gaps tighten to 32/16px and card padding to 20px below 1366px, cards shrink to ≥ 280px; all three
    fit from ~1250px; below that the track scrolls like on phones. Figma values unchanged at ≥ 1366.
  - Arrows at 1024: Next from card 1 jumped to card 3 (the scroll observer overrode the button);
    the observer now ignores button-driven scrolls.
  - Page scrollbar was a light-grey strip on the dark page: `color-scheme: dark` + `scrollbar-color`.
  - Fluid phone headings used 100vw, which includes a desktop scrollbar: with `pointer: fine`
    (mouse, classic scrollbar) the fluid sizes leave ~17px room; ≤ 359px desktop overrides.

**Where**
- components/sections/{audience-carousel,audience-section}.tsx, app/globals.css, lessons/testing.md.

**Why**
- Reported by the developer in the browser.

**Verified**
- Gate green. On `next start` with real scrollbars: 41 widths (320–2560) — document width = viewport,
  no element past the edge, no heading wider than its box, no clipped cards ("ALL CLEAN"); headless
  19-width scan clean; audience slider at 1024/1280/1366/1440/1920: 1→2→3→1 with arrows, titles
  fit, cards 304 + 24 gap at 1440 (Figma); section screenshots at 1280 read back; interaction
  (FAQ, form, no broken images, only the mocked 500), menu (390/768), a11y and column-width tests pass.

### 2026-11-19 00:32 (+05) — Pre-launch review wave: security (Next 16.4.6), performance, robustness (T22–T25)
**What**
- Three independent reviewer agents (code, security, performance) read the whole branch; every finding
  was checked in the source before acting. Fixed:
  - T22: fallback photos PNG → mozjpeg JPEG (28 MB → 2.3 MB; solar poster 14.8 MB → 0.8 MB).
  - T23: Sanity client no longer shipped to browsers (client `Header` gets plain props; `urlFor` uses
    public env only); `photoUrl()` JPEG q85 sources for photos; `logoUrl()` sized raster logos;
    logo strip reserves height (no CLS); CMS header/footer logos `unoptimized`.
  - T24: **next 16.2.4 → 16.4.6** (critical audit advisories incl. image-optimizer RCE/SSRF);
    security headers + CSP; `poweredByHeader` off; image sources limited to this Sanity project;
    `dangerouslyAllowSVG` removed; demo-request body cap in bytes before reading; Studio link-field
    validation; swiper removed.
  - T25: no 500 on a page with null `sections` or an unknown section type; icon map guards; form clears
    the previous result message; mobile nav honours "open in new tab"; no empty testimonial quote;
    sitemap back to ISR (connection() made every crawl a live Sanity query).
- Deferred with reasons in CARRY-OVER: Vercel WAF rate limit (SETUP §6 step 6), nodemailer/zod/sanity
  major upgrades (advisories not reachable here), GROQ `asset->` slimming, poster quality, GTM id.

**Where**
- next.config.ts, package.json/lock, app/{layout,page,sitemap}.tsx, app/api/demo-request/route.ts,
  lib/sanity/image.ts, lib/seo/build-page-metadata.ts, types/page.ts, components (header, footer,
  9 sections, form, renderer), sanity/schemaTypes (link validation), assets/figma-refs (JPEGs),
  scripts/seed-home.ts, docs/SETUP.md §6, KB modules, lessons/testing.md, rules/testing.md.

**Why**
- Launch readiness while the developer was offline (asked to keep working and decide routine calls).

**Verified**
- `tsc` (app + Studio), lint, `next build` (16.4.6) green. On `next start`: security headers present,
  no X-Powered-By; no SVG through `/_next/image`; another project's cdn.sanity.io path → 400; hero via
  optimizer → 200 webp 21 KB; demo API: bad JSON 400, validation 400, honeypot 200, oversize with
  Content-Length 413, chunked 413, 4.5 KB multibyte 413 (no valid send — SMTP absent locally, confirmed
  in the log); 19-width overflow scan clean; menu test passes; browser: 0 console errors apart from the
  deliberately mocked 500, no broken images, FAQ toggles, form error → next invalid submit clears the
  old message; a11y script: 1 h1, 0 heading skips, 0 unnamed controls, no targets < 24px, contrast ≥ 5.2:1.
  `npm audit --omit=dev`: no Next advisories left.

### 2026-11-18 22:32 (+05) — Horizontal scroll on laptops fixed; headings fit at every width (T21)
**What**
- The page scrolled sideways at 1024–1365px (incl. 1366 laptops, which have 1349px of viewport next to
  the Windows scrollbar): platform (408 + 792) and security (576 + 576) used fixed `shrink-0` columns
  that only fit 1248px of content. Rows now use proportional flex columns (exact Figma widths at 1440)
  and the same was applied to about and demo, which did not overflow but squeezed (collage 136px,
  form 224px at 1024). Gutter 48px at 1024–1279 (96px from 1280). Logo strip shrinks instead of overflowing.
- Words wider than their box: fluid phone display-lg and card-title sizes, FAQ heading 34 → 33px,
  ≤359px overrides (plan name, price, FAQ heading), platform text column ≥ 320px, audience cards 86%.

**Where**
- app/globals.css; components/sections/{about-collage,platform,security,demo-form,logo-strip}-section.tsx,
  audience-carousel.tsx; KB homepage-sections.md.

**Why**
- Reported by the developer in the browser. Earlier QA only measured 1440/768/390, so 1024–1365 was
  never checked. The scan now covers 19 widths and also flags text wider than its own box.

**Verified**
- `npm run lint`, `tsc --noEmit`, `next build` green; on `next start`: document width = viewport at
  320/360/375/390/414/600/768/820/1007/1024/1100/1180/1263/1280/1349/1366/1440/1536/1920, no text
  overflow; column widths at 1440 = Figma (600/552, 408/792, 576/576, 512/640); screenshots at
  1024/1280/390/320; mobile menu test passes at 390/768.

### 2026-11-18 20:50 (+05) — Advisor review follow-ups: mobile menu, tablet re-check, deploy order
**What**
- Mobile menu: Esc closes and returns focus; the CTA now closes it (it stayed open); items ≥ 32px.
- Tablet demo photo: 16:9 centre crop cut the face at the eyes → anchored at 18% from the top.
- SETUP §6 reordered: push → PR → squash-merge → Vercel import (main holds only docs before merge);
  added optional hosted Studio step (`sanity deploy`, as softonoma-v2).

**Where**
- components/layout/header/index.tsx, components/sections/demo-form-section.tsx, docs/SETUP.md, KB.

**Why**
- Fable advisor review: the menu (only navigation below 1024px) had never been opened in a test, and
  the T18 tablet fixes had not been looked at after they were made.

**Verified**
- On `next build` + `next start`: menu at 390/768 — open, Esc closes + focus on toggle, Pricing link
  closes and lands at top=0, CTA closes and lands on #demo; no broken `#` anchors; 768 screenshots of
  hero (48px), collage (full width), pricing (Enterprise spans row), demo photo (face in frame),
  footer; 0 console errors. `git status --ignored`: only secrets, local config and generated files.

### 2026-11-18 20:41 (+05) — Homepage built end to end: 11 sections, SEO, revalidation, demo form, QA pass
**What**
- Design tokens from Figma dark frame 82:134; Sanity base (schemas, fetchers, section registry); header,
  footer and all 11 homepage sections as CMS-driven page-builder sections (T3–T16).
- SEO: metadata/canonical/OG/Twitter from the CMS, sitemap, robots, brand-mark icon, Organization +
  FAQPage JSON-LD; `/api/revalidate` Sanity webhook; `/api/demo-request` with Zod + nodemailer (T17).
- QA pass on a production build: tablet layout fixes, ≥24px touch targets, error-text contrast (T18).
- Sanity dataset `production`: seeded with `npm run seed:home` (settings, navigation, footer,
  page-home + images). Test-only edits (a marker in the pricing footnote, a temporary YouTube URL on
  the video section) were made to verify revalidation and the video dialog, then removed/re-seeded.
- **Not done (deliberately):** no push yet (push once per feature); email delivery not tested (no SMTP
  credentials); FAQ answers 2–5 and the stand-in fonts await the lead.

**Where**
- Branch `feature/project-foundation` (worktree, port 3604), commits 72dd16a…04cae65 (local only).
- KB: modules/homepage-sections.md, modules/cms-seo-forms.md; plan moved to plans/done/.

**Why**
- Owner brief: build the dark-theme Contract Power site from Figma on the softonoma-v2 patterns,
  deployable to Vercel within 48–72 h.

**Wrong turns (kept for the next person)**
- `text-[var(--text-*)]` was parsed by Tailwind as a colour and overrode muted/teal text site-wide;
  fixed with the `length:` hint (T9). Writing that class name in a `.claude` rule then broke the CSS
  build — Tailwind scans prose; `@source not` now excludes `.claude/` and `docs/`.
- `git add -A sanity` swept Sanity Studio's runtime/Vite cache into e1d47d0 (≈440k lines); untracked
  in 29adafd. History not rewritten (brief) — the PR should be squash-merged.
- First revalidation test failed: the re-render read the old query result from Sanity's API CDN.
  Measured, then switched the client to `useCdn: false`; fresh on the first request in 2/2 runs.
- One `next build` failed only because `next start` was serving the same `.next`; rebuilt clean with
  the server stopped (same tree as 04cae65).

**Verified**
- Gate (`tsc` root + studio, `eslint`, `next build`) green per commit. On `next build` + `next start`
  with simulated Vercel production env: head tags correct, 0 localhost in head/robots/sitemap,
  `/icon.svg` 200, revalidate 401 unsigned/forged and 200 signed, publish → webhook → fresh on first
  request; 0 console errors and no horizontal overflow at 1440/768/390; carousel, FAQ (click +
  keyboard), video dialog (real embed plays, Esc/close/backdrop), form flows (validation, failed send,
  mocked success); a11y DOM checks clean (1 h1, no heading skips, all images/buttons/links/inputs
  named, contrast ≥ 5.2:1). Lighthouse could not run (DevTools MCP closed its tab 3×) — run on the
  Vercel preview.

### 2026-11-18 16:15 (+05) — Project onboarded to the Softonoma AI workflow
**What**
- Scaffolded the app on the reference stack (Next 16.2.4 / React 19.2.4 / TS strict / Tailwind 4 / Sanity 5 Studio workspace, exact softonoma-v2 versions) with env templates and dark-theme token structure.
- Created `CLAUDE.md`, `.claude/` (WORKFLOW.md, settings, rules incl. design-language, skills, agents, hooks, plans, knowledge base, team `contract-power`) and `docs/SETUP.md` with softonoma-orchestrator project-onboard (Mode B, non-interactive per the owner brief). Pack enabled: `softonoma-seo`.
- **Not done (deliberately):** no `.claude/database/` (Sanity is the content store; its model is documented per-module), no unit-test runner (matches the reference: gate + browser verification), reviews off by default.

**Where**
- Branch `feature/project-foundation` (worktree, port 3604); repo `stnnuraiz-droid/contract-powers-website`.

**Why**
- Put the project on one repeatable workflow that lives in the repo before any section work; owner brief mandates the company orchestrator conventions.

**Verified**
- `npm install` (1388 packages) then `npx tsc --noEmit` (0 errors), `npm run lint` (clean), `npm run build` (✓ compiled, static `/` + `/_not-found`). Hook path `.claude/hooks/block-secret-writes.mjs` exists; settings deny-list covers `.env*` and the softonoma-v2 reference.

<!-- New entries go at the TOP of this file. When a new month starts, move the previous month's entries
VERBATIM into 07-change-log-archive/<YYYY-MM>.md (.claude/rules/change-log.md). -->
