/**
 * Pages beyond home: About, Resources, Compare, Free audit, the legal pages (Privacy Policy,
 * Terms of Use: the old site's text, scripts/content/page-legal.ts) and the two articles
 * (/resources/isotrol, /resources/metadata: scripts/content/page-articles.ts). Built from the new
 * page hero, existing section types and a few sections copied from home
 * (logos, testimonial, demo form), so editors change those in one place per page.
 * New docs are kept out of the sitemap and search until launch (the live site
 * has no route for them yet): flip `seo` at launch (CARRY-OVER).
 * Used by `scripts/patch-pages.ts` (and kept in step with `seed-home.ts`).
 */
import { DEMO_BOOKING_URL, FREE_AUDIT_PATH } from "../../constants/site-links";

import { NEW_SECTIONS } from "./home-additions";
import { ISOTROL_SECTIONS, METADATA_SECTIONS } from "./page-articles";
import { COMPARE_SECTIONS } from "./page-compare";
import { PRIVACY_SECTIONS, TERMS_SECTIONS } from "./page-legal";

export interface ImageRef {
  _type: "image";
  asset: { _type: "reference"; _ref: string };
  alt?: string;
}

/** Sections reused from the home page document, by _type. */
export type HomeSections = Record<string, Record<string, unknown> | undefined>;

const item = <T extends object>(type: string, key: string, fields: T) => ({ _type: type, _key: key, ...fields });

const fromHome = (home: HomeSections, type: string, overrides: Record<string, unknown> = {}) => {
  const section = home[type];
  if (!section) throw new Error(`Home page has no ${type} to reuse.`);
  return { ...section, ...overrides };
};

const newSection = (type: string, overrides: Record<string, unknown> = {}) => {
  const section = NEW_SECTIONS.find((s) => s._type === type);
  if (!section) throw new Error(`No ${type} in home-additions.`);
  return { ...section, ...overrides };
};

const seo = (metaTitle: string, metaDescription: string) => ({
  metaTitle,
  metaDescription,
  allowSearchEngineIndexing: false,
  includeInSitemap: false,
});

const page = (slug: string, title: string, meta: ReturnType<typeof seo>, sections: object[]) => ({
  // Document ids allow no "/": resources/isotrol → page-resources-isotrol.
  _id: `page-${slug.replace(/\//g, "-")}`,
  _type: "page",
  title,
  slug: { _type: "slug", current: slug },
  seo: meta,
  publishedAt: new Date().toISOString(),
  sections,
});

export const PAGE_IMAGES = {
  about: { file: "assets/photos/turbine-sunset.jpg", alt: "Wind turbines against a sunset sky" },
  resources: { file: "assets/photos/substation-dusk.jpg", alt: "Electrical substation at dusk" },
  compare: { file: "assets/photos/solar-aerial.jpg", alt: "Aerial view of a solar farm" },
  audit: { file: "assets/photos/solar-rows.jpg", alt: "Rows of solar panels" },
} as const;

export function buildPages(images: Record<keyof typeof PAGE_IMAGES, ImageRef>, home: HomeSections) {
  const demo = (overrides: Record<string, unknown> = {}) => fromHome(home, "demoFormSection", overrides);

  return [
    page("about", "About", seo("About ContractPower | Built by people who managed the contracts", "ContractPower began on a 482 MW solar project. Meet the team, the story and the principles behind contract intelligence for renewable energy."), [
      item("pageHeroSection", "hero", {
        eyebrow: "About ContractPower",
        heading: "Built by people who managed the contracts.",
        intro: "ContractPower began inside a 482 MW solar project. Today it helps renewable energy teams understand every agreement in their portfolio, with every answer cited to the clause.",
        primaryCta: { label: "Book a demo", url: DEMO_BOOKING_URL },
        secondaryCta: { label: "Start with a free audit", url: FREE_AUDIT_PATH },
        image: images.about,
      }),
      newSection("storySection"),
      newSection("valuesSection"),
      fromHome(home, "logoStripSection"),
      fromHome(home, "testimonialSection"),
      demo(),
    ]),
    page("resources", "Resources", seo("Resources | ContractPower", "Articles and commentary on renewable energy contracts, compliance and AI from the ContractPower team."), [
      item("pageHeroSection", "hero", {
        eyebrow: "Resources",
        heading: "Notes from the field.",
        intro: "Perspectives from renewable energy professionals on contracts, compliance and the AI changing how deals get done.",
        primaryCta: { label: "Follow on LinkedIn", url: "https://www.linkedin.com/company/contractpower/" },
        image: images.resources,
      }),
      newSection("resourcesSection", { eyebrow: "Articles", heading: "Latest articles.", intro: "Partnership news and deep dives from the ContractPower team.", allLink: undefined }),
      fromHome(home, "testimonialSection"),
      demo(),
    ]),
    page("compare", "Compare", seo("ContractPower vs Radian Digital vs Power Factors vs building in-house", "A factual comparison of contract intelligence options for renewable energy asset managers, with a build-versus-buy cost framework."), [
      item("pageHeroSection", "hero", {
        eyebrow: "Vendor evaluation",
        heading: "ContractPower vs Radian Digital vs Power Factors vs building in-house",
        intro: "A factual comparison of the realistic options for renewable energy asset managers evaluating contract intelligence software, plus a build-versus-buy cost framework for IPPs weighing an internal tool.",
        primaryCta: { label: "Book a walkthrough", url: DEMO_BOOKING_URL },
        meta: "Published by ContractPower · Last updated 22 April 2026 · For asset managers, VPs of Asset Management and heads of Commercial Operations at IPPs, utilities and investor-operators.",
        image: images.compare,
      }),
      ...COMPARE_SECTIONS,
      fromHome(home, "testimonialSection"),
      demo({
        eyebrow: "Next step",
        heading: "Test it on your own contracts.",
        intro: "Send one project's contracts and your obligation list. Within 72 hours you see every obligation, what your list missed and the clause behind each one.",
      }),
    ]),
    page("free-audit", "Free audit", seo("Free obligation audit | ContractPower", "Send one project's contracts and your obligation list. In 72 hours, see every obligation, what your list missed and the clause behind each one."), [
      item("pageHeroSection", "hero", {
        eyebrow: "Free obligation audit",
        heading: "Find out what your obligation list is missing.",
        intro: "Send us one project's contracts and your current obligation list. Within 72 hours you get back every obligation in those contracts, what your list missed and the clause behind each one. You keep the results either way.",
        primaryCta: { label: "Claim your free audit", url: "#audit" },
        meta: "For owners and operators of renewable energy projects. One project per company.",
        image: images.audit,
      }),
      item("valuesSection", "how", {
        eyebrow: "How it works",
        heading: "Three steps. 72 hours.",
        values: [
          item("valueItem", "nda", { title: "Sign a mutual NDA", description: "We send it within one business day." }),
          item("valueItem", "send", { title: "Send one project's contracts", description: "PPA, interconnection agreement, O&M, leases and amendments, plus your current tracker or spreadsheet in whatever state it's in." }),
          item("valueItem", "get", { title: "Get your audit in 72 hours", description: "Every obligation checked against your list, with the clause behind it." }),
        ],
      }),
      item("tableSection", "sample", {
        eyebrow: "Sample output",
        heading: "What the audit looks like.",
        intro: "Every obligation, cited, with a verdict on each item in your list: matches the contract, out of date, incomplete or not in your list. The missing obligations come ready to track with dates and owners, and you keep a full export. No purchase required.",
        columns: ["Obligation", "Contract and section", "In your list?", "Verdict"],
        groups: [
          item("tableGroup", "rows", {
            rows: [
              item("tableRow", "cure", { label: "30-day notice to cure", values: ["Midway Solar PPA §14.2", "No", "Not in your list"] }),
              item("tableRow", "insurance", { label: "Annual insurance certificate to offtaker", values: ["Midway Solar PPA §18.4", "Yes", "Out of date"] }),
              item("tableRow", "report", { label: "Quarterly O&M performance report", values: ["Cedar Ridge Wind O&M §6.1", "Yes", "Incomplete"] }),
              item("tableRow", "rent", { label: "Lease rent escalation on 1 January", values: ["Cedar Ridge Lease §3.3", "Yes", "Matches the contract"] }),
            ],
          }),
        ],
        note: "Sample with illustrative projects. Your audit covers every obligation in the contracts you send.",
      }),
      demo({
        eyebrow: "Claim your audit",
        heading: "Start with one project.",
        intro: "Tell us who you are and we'll send the NDA within one business day. Your contracts are never used to train AI models.",
      }),
    ]),
    page("privacy-policy", "Privacy Policy", seo("Privacy Policy | ContractPower", "How ContractPower collects, uses, shares and protects personal information, and the privacy rights you have."), PRIVACY_SECTIONS),
    page("terms-of-use", "Terms of Use", seo("Terms of Use | ContractPower", "The terms that govern use of the ContractPower website, platform and services."), TERMS_SECTIONS),
    page("resources/isotrol", "Isotrol integrates ContractPower", seo("Isotrol × ContractPower: AI Contract Intelligence in Bluence", "ContractPower and Isotrol bring AI-driven contract intelligence into the Bluence platform: obligations, key dates and termination rights beside asset performance."), ISOTROL_SECTIONS),
    page("resources/metadata", "The power of contract metadata", seo("The Power of Contract Metadata for Energy Teams | ContractPower", "What contract metadata is and why renewable energy teams need it: faster diligence, proactive compliance and answers across the whole portfolio."), METADATA_SECTIONS),
  ];
}

/** Header links to the new pages (navigation.pageLinks; the live site does not read this field). */
export const NAV_PAGE_LINKS = [
  item("navPageLink", "about", { label: "About", url: "/about", openInNewTab: false }),
  item("navPageLink", "resources", { label: "Resources", url: "/resources", openInNewTab: false }),
  item("navPageLink", "compare", { label: "Compare", url: "/compare", openInNewTab: false }),
  item("navPageLink", "free-audit", { label: "Free audit", url: "/free-audit", openInNewTab: false }),
];
