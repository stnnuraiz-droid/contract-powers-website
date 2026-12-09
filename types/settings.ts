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
  /** New site only (the old site's footer, 2026-12-09); the live site reads the fields above. */
  newSite?: {
    description?: string;
    email?: string;
    columns?: FooterColumn[];
    bottomText?: string;
    /** The Compare page's short footer (the old site's comparison footer). */
    compare?: {
      info?: string;
      legalLinks?: SanityLink[];
      note?: string;
    };
  };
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
