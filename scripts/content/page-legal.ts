/**
 * The legal pages (2026-12-09): the old site's Privacy Policy and Terms of Use, word for word.
 * Copied from contractpower.ai/privacy-policy and /terms-of-use (a client-rendered page, so read in a
 * headless browser) into Portable Text (legal/*.json), then checked word for word against the old page.
 * One correction: the Privacy Policy heading "AustraliaandNew Zealand" (a Termly export glitch on the
 * old page) reads "Australia and New Zealand". In-text jump links point at our heading anchors
 * (lib/utils/heading-ids.ts); five that had no target on the old page (#legalbases, #whoshare,
 * #request, #withdrawconsent, #sensitiveinfo) go to the section they name.
 * The client's lawyer or Termly owns this text: change it in the Studio, not here (CARRY-OVER).
 */
import privacy from "./legal/privacy-policy.json";
import terms from "./legal/terms-of-use.json";

const legal = (heading: string, doc: { date: string; body: unknown[] }) => ({
  _type: "legalSection",
  _key: "legal",
  eyebrow: "Legal",
  heading,
  updated: doc.date,
  body: doc.body,
});

export const PRIVACY_SECTIONS = [legal("Privacy Policy", privacy)];
export const TERMS_SECTIONS = [legal("Terms of Use", terms)];
