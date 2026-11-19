import type { SanityDocument, SanityImage, SanitySlug } from "./sanity";
import type { PageSection } from "./sections";

export interface PageSEO {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImage;
  allowSearchEngineIndexing?: boolean;
  includeInSitemap?: boolean;
}

export interface Page extends SanityDocument {
  _type: "page";
  title: string;
  slug: SanitySlug;
  seo?: PageSEO;
  /** GROQ returns null (not []) when the page has no sections field — always guard. */
  sections: PageSection[] | null;
  publishedAt?: string;
}
