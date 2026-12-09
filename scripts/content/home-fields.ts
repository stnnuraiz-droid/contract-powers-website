/**
 * New fields on existing home sections for the client-gap round (re-exported by home-additions.ts).
 * Facts from contractpower.ai; our wording, sentence case, no em dashes.
 */

import { FREE_AUDIT_PATH } from "../../constants/site-links";

const item = <T extends object>(type: string, key: string, fields: T) => ({ _type: type, _key: key, ...fields });

/** New fields on existing sections, keyed by section `_type` (set only where missing). */
export const NEW_FIELDS: Record<string, Record<string, unknown>> = {
  heroSection: {
    secondaryLink: { label: "Or start with a free obligation audit", url: FREE_AUDIT_PATH },
  },
  audienceSection: {
    moreRolesHeading: "Also built for",
    moreRoles: [
      item("audienceRole", "tax-equity", {
        role: "Tax equity & lenders",
        description: "Defined terms cascade across tax equity, sponsor equity and loan documents. Cross-reference them before closing, not after.",
      }),
      item("audienceRole", "epc-om", {
        role: "EPC & O&M teams",
        description: "From NTP to operations, contracts govern every milestone, performance guarantee and operating obligation. Keep them on one tracked schedule.",
      }),
      item("audienceRole", "land", {
        role: "Land teams",
        description: "Dozens of leases, easements and option agreements per project, each with its own renewal rights and notice terms. See them before deadlines pass.",
      }),
    ],
  },
  securitySection: {
    facts: [
      item("securityFact", "encryption", { label: "Encryption at rest and in transit", value: "AES-256" }),
      item("securityFact", "gdpr", { label: "Data protection", value: "GDPR compliant" }),
      item("securityFact", "uptime", { label: "Uptime SLA", value: "99.9%" }),
      item("securityFact", "retention", { label: "Data retention", value: "You decide" }),
    ],
  },
  // The free audit form: the old site's /free-audit questions, word for word (2026-12-07).
  // The retired demo / audit choice fields stay in the dataset unread (patch scripts only add).
  demoFormSection: {
    projectLabel: "Project name",
    projectPlaceholder: "e.g. Cedar Ridge Wind",
    contractTypesLabel: "Contract types you'll send",
    trackingLabel: "How do you track obligations today?",
    trackingPlaceholder: "Choose one",
    notesLabel: "Anything we should know",
    notesPlaceholder: "Optional",
    auditSubmitLabel: "Claim your free audit",
    auditSuccessMessage: "Thanks. We'll email you an NDA and an upload link within one business day.",
    demoLinkLabel: "Prefer a live demo first? Book a demo",
  },
  // The old site's FAQ (2026-12-09), its seven answers word for word except em dashes, plus one
  // of ours in the same length (the source citations).
  faqSection: {
    questions: [
      item("faqItem", "trial", {
        question: "Is there a free trial?",
        answer:
          "Yes. The Base plan comes with a 14-day free trial, no credit card required. You can upload up to 10 contracts during the trial to fully evaluate the platform before committing. Not ready for a trial? Start with a free obligation audit of one project.",
      }),
      item("faqItem", "contract", {
        question: "What counts as a \"contract\"?",
        answer:
          "A contract is any single uploaded document: a PPA, LGIA, O&M agreement, BESSA, ISO tariff excerpt, or amendment. Amendments count as separate contracts. Large ISO tariff filings are included in your plan and do not count toward your limit.",
      }),
      item("faqItem", "annual", {
        question: "How does the annual billing discount work?",
        answer:
          "Annual billing saves 20%, equivalent to ~2.5 months free. Annual plans are billed upfront for the year. You can switch from monthly to annual at any time and we'll prorate the difference.",
      }),
      item("faqItem", "change-plan", {
        question: "Can I upgrade or downgrade mid-cycle?",
        answer:
          "Yes. Upgrades take effect immediately and we prorate the cost. Downgrades take effect at the start of the next billing period. Your data is always preserved regardless of plan changes.",
      }),
      item("faqItem", "training", {
        question: "Is my contract data used to train AI models?",
        answer:
          "Never. Your contracts contain commercially sensitive pricing, counterparty terms, and deal structures. Your documents are stored with AES-256 encryption and are never used to train or fine-tune AI models. You retain full ownership and can export or delete your data at any time.",
      }),
      item("faqItem", "diligence", {
        question: "Do you offer pricing for M&A due diligence or one-time projects?",
        answer:
          "Yes. The M&A Due Diligence add-on ($299/project) includes bulk document upload, structured extraction, and a clean export of all key terms across the portfolio. Contact us for custom scope or volume pricing.",
      }),
      item("faqItem", "security", {
        question: "How does ContractPower handle security and data privacy?",
        answer:
          "ContractPower is SOC 2 Type II certified and GDPR compliant. All data is encrypted with AES-256 at rest and in transit. We provide role-based access controls, SSO/SAML (Enterprise), full audit logs, and data isolation per organization. Your documents never leave your environment and are never shared or used to train AI models.",
      }),
      item("faqItem", "sources", {
        question: "Are answers linked to the source?",
        answer:
          "Yes. Every answer comes with an exact, clause-level citation, so you can open the source document at the clause it came from and check it yourself. Obligations in the tracker keep their clause reference too, so every deadline traces back to the contract that set it.",
      }),
    ],
  },
  // The old site's Monthly / Annual switch (2026-12-09).
  pricingSection: {
    monthlyLabel: "Monthly",
    annualLabel: "Annual",
    saveLabel: "Save 20%",
  },
};

/**
 * New fields on existing array items, keyed by section `_type`, then array field, then item `_key`
 * (set only where the item exists and the field is missing).
 * Pricing (2026-12-09), read on contractpower.ai: Monthly is $625 / $2,750, "Billed monthly · cancel
 * anytime"; Enterprise stays $4,400 on an annual contract in both positions, so it has no monthly price.
 * Buttons: "Get Started", "Start Free Trial", "Talk to Sales" (sentence case here), all to the #demo band.
 */
export const NEW_ITEM_FIELDS: Record<string, Record<string, Record<string, Record<string, unknown>>>> = {
  // The old site's value emoji (🎯 🔒 ⚡ 🤝), redrawn as our line icons (2026-12-09).
  valuesSection: {
    values: { v1: { icon: "target" }, v2: { icon: "lock" }, v3: { icon: "bolt" }, v4: { icon: "handshake" } },
  },
  pricingSection: {
    plans: {
      lite: { monthlyPrice: "$625", monthlyPeriod: "per month · cancel anytime", buttonLabel: "Get started" },
      base: { monthlyPrice: "$2,750", monthlyPeriod: "per month · cancel anytime", buttonLabel: "Start free trial" },
      enterprise: { buttonLabel: "Talk to sales" },
    },
  },
};
