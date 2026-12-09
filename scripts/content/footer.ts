/**
 * The new-site footer (`footer.newSite`, 2026-12-09): the old contractpower.ai footer, its words and
 * columns, with each link pointed at our equivalent. Written by `patch-pages.ts` only if missing;
 * the live site's query does not read `newSite`.
 *
 * Old link → ours: Features #features → our feature tour (#features); Security #about → #security;
 * Integrations #features → #security (our Security + Integrations section); About Us #about → /about;
 * Blog #blog and All Articles → /resources; ISO Search Guide → /resources (the old one opens its
 * resources page too); Careers and Contact → the sales mailbox, as on the old site; Compare → /compare;
 * Privacy Policy and Terms of Use → the old site's pages (new tab) until ours exist.
 * Left out: "Changelog" (the old link reopens its homepage; there is no changelog) and the
 * "All systems operational" badge (fixed text on the old site, not a live status).
 */
import {
  PRIVACY_POLICY_URL,
  SALES_EMAIL_URL,
  TERMS_OF_USE_URL,
} from "../../constants/site-links";

const link = (key: string, label: string, url: string, openInNewTab = false) => ({
  _type: "footerLink",
  _key: key,
  label,
  url,
  openInNewTab,
});

const column = (key: string, heading: string, links: ReturnType<typeof link>[]) => ({
  _type: "footerColumn",
  _key: key,
  heading,
  links,
});

export const FOOTER_NEW_SITE = {
  description:
    "AI-powered contract intelligence built specifically for renewable energy asset managers, developers, and their advisors.",
  email: "sales@contractpower.ai",
  columns: [
    column("product", "Product", [
      link("features", "Features", "#features"),
      link("pricing", "Pricing", "#pricing"),
      link("security", "Security", "#security"),
      link("integrations", "Integrations", "#security"),
    ]),
    column("company", "Company", [
      link("about", "About us", "/about"),
      link("blog", "Blog", "/resources"),
      link("careers", "Careers", SALES_EMAIL_URL),
      link("contact", "Contact", SALES_EMAIL_URL),
    ]),
    column("resources", "Resources", [
      link("articles", "All articles", "/resources"),
      link("iso-guide", "ISO search guide", "/resources"),
      link("compare", "Compare ContractPower", "/compare"),
      link("privacy", "Privacy Policy", PRIVACY_POLICY_URL, true),
      link("terms", "Terms of Use", TERMS_OF_USE_URL, true),
    ]),
  ],
  bottomText: "© 2026 ContractPower, Inc. All rights reserved. · Built by a renewable energy veteran who lived the problem.",
};
