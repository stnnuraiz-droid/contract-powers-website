/**
 * The new-site footer (`footer.newSite`, 2026-12-09): the old contractpower.ai footer, its words and
 * columns, with each link pointed at our equivalent. Written by `patch-pages.ts` only if missing;
 * the live site's query does not read `newSite`.
 *
 * Old link → ours: Features #features → our feature tour (#features); Security #about → #security;
 * Integrations #features → #integrations (the integrations part of our Security section; it went to
 * #security until 2026-12-11); About Us #about → /about;
 * Blog #blog and All Articles → /resources; ISO Search Guide → /resources (the old one opens its
 * resources page too); Careers and Contact → the sales mailbox, as on the old site; Compare → /compare;
 * Privacy Policy and Terms of Use → our copies of the old pages (/privacy-policy, /terms-of-use, same tab;
 * they opened the old site in a new tab until 2026-12-09).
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

/**
 * The Compare page's footer (`footer.newSite.compare`, 2026-12-09): the old /compare page closes
 * with this short footer instead of the site footer. Words as on the old page; only Privacy Policy and
 * Terms of Use are links there (the email and the domain are plain text).
 */
export const FOOTER_COMPARE = {
  info: "ContractPower · AI-powered contract intelligence for renewable energy · 1602 Charro St, Encinitas, CA 92024 · bryan@contractpower.ai · contractpower.ai",
  legalLinks: [
    link("privacy", "Privacy Policy", PRIVACY_POLICY_URL),
    link("terms", "Terms of Use", TERMS_OF_USE_URL),
  ],
  note: "This comparison was last reviewed on April 22, 2026. Vendor information is based on publicly available sources. Radian Digital and Power Factors are trademarks of their respective owners and are not affiliated with ContractPower. Corrections or feedback welcome at bryan@contractpower.ai.",
};

export const FOOTER_NEW_SITE = {
  description:
    "AI-powered contract intelligence built specifically for renewable energy asset managers, developers, and their advisors.",
  email: "sales@contractpower.ai",
  columns: [
    column("product", "Product", [
      link("features", "Features", "#features"),
      link("pricing", "Pricing", "#pricing"),
      link("security", "Security", "#security"),
      link("integrations", "Integrations", "#integrations"),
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
      link("privacy", "Privacy Policy", PRIVACY_POLICY_URL),
      link("terms", "Terms of Use", TERMS_OF_USE_URL),
    ]),
  ],
  bottomText: "© 2026 ContractPower, Inc. All rights reserved. · Built by a renewable energy veteran who lived the problem.",
  compare: FOOTER_COMPARE,
};
