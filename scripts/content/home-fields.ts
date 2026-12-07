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
};
