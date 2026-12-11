import {
  APP_LOGIN_URL,
  DEMO_BOOKING_URL,
  PRIVACY_POLICY_URL,
  SALES_EMAIL_URL,
  TERMS_OF_USE_URL,
} from "@/constants/site-links";

/**
 * The header, footer, hero "Book a demo" and pricing links come from CMS fields the live site
 * (main) also renders, so their placeholders ("#demo", "#") stay in the dataset until launch.
 * The redesign swaps them here for the destinations the client's current site uses, and the
 * header button's label for the old site's "Get a Demo".
 * CARRY-OVER: at launch put these URLs and the label in the CMS and delete this file.
 */

/** In-page placeholders the shared CMS fields still hold. */
const isPlaceholder = (url: string | null | undefined) => !url || url === "#" || url === "#demo" || url === "/#demo";

/** "Book a demo" (header, hero, pricing, footer): the old site's HubSpot scheduler. */
export function bookingUrl(url: string | null | undefined): string {
  return isPlaceholder(url) ? DEMO_BOOKING_URL : (url as string);
}

/**
 * Header button label: the old site's header says "Get a Demo" (sentence case here, like "Log in").
 * The shared settings label still says "Book a demo", which the hero's second button keeps,
 * as the old site's hero does.
 */
export function headerCtaLabel(label: string | null | undefined): string {
  return !label || label.trim().toLowerCase() === "book a demo" ? "Get a demo" : label;
}

/** Header "Log in": the product's sign-in page. */
export function loginUrl(url: string | null | undefined): string {
  return isPlaceholder(url) ? APP_LOGIN_URL : (url as string);
}

/** Footer links named like the old site's, when the CMS still holds a placeholder or in-page anchor. */
const FOOTER_BY_LABEL: Record<string, string> = {
  "book a demo": DEMO_BOOKING_URL,
  contact: SALES_EMAIL_URL,
  "log in": APP_LOGIN_URL,
  "privacy policy": PRIVACY_POLICY_URL,
  "terms of use": TERMS_OF_USE_URL,
  resources: "/resources",
};

export function footerLinkUrl(label: string | null | undefined, url: string | null | undefined): string {
  const mapped = label ? FOOTER_BY_LABEL[label.trim().toLowerCase()] : undefined;
  if (mapped && (!url || url.startsWith("#") || url.startsWith("/#"))) return mapped;
  return url ?? "#";
}

/**
 * Links that leave for another site open in a new tab (the old site's "Book a walkthrough" did),
 * except the product's sign-in, which replaces the page like the old "Sign In".
 */
export function opensNewTab(url: string): boolean {
  return /^https?:\/\//i.test(url) && !url.startsWith("https://app.contractpower.ai");
}
