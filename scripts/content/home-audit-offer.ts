/**
 * Free obligation audit offer band (round 4 of .claude/plans/inprogress/client-gap-sections.md).
 * Offer facts match the Free audit page (scripts/content/pages.ts); assurances repeat claims the
 * site already makes (SOC 2 Type II, no training on customer contracts, GDPR, Base plan trial).
 */

import { DEMO_BOOKING_URL, FREE_AUDIT_PATH } from "../../constants/site-links";

export const AUDIT_OFFER = {
  _type: "auditCtaSection",
  _key: "auditOffer",
  eyebrow: "No commitment required",
  heading: "Get a free obligation audit.",
  body: "Send us one project's contracts and your current obligation list. Within 72 hours we show you every obligation, what your list missed and the clause behind each one. You keep the results either way.",
  primaryCta: { label: "Claim your free audit", url: FREE_AUDIT_PATH },
  secondaryCta: { label: "Book a demo", url: DEMO_BOOKING_URL },
  assurances: ["SOC 2 Type II", "Zero training on your data", "GDPR compliant", "14-day free trial"],
  sampleBadge: "Sample, illustrative",
};
