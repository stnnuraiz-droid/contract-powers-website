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
  sections: PageSection[];
  publishedAt?: string;
}
