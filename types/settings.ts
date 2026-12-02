import type { SanityImage, SanityLink } from "./sanity";

export interface NavigationItem extends SanityLink {}

export interface Navigation {
  _id: string;
  title?: string;
  items?: NavigationItem[];
  pageLinks?: NavigationItem[];
}

export interface FooterColumn {
  _key: string;
  heading?: string;
  links?: SanityLink[];
}

export interface Footer {
  _id: string;
  title?: string;
  brandDescription?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  columns?: FooterColumn[];
  bottomText?: string;
  legalLinks?: Array<Pick<SanityLink, "_key" | "label" | "url">>;
}

export interface Settings {
  _id: string;
  title?: string;
  description?: string;
  logo?: SanityImage;
  siteUrl?: string;
  contactEmail?: string;
  headerCtaLabel?: string;
  headerCtaUrl?: string;
  loginUrl?: string;
  googleTagManagerId?: string;
  navigation?: Navigation;
  footer?: Footer;
}
