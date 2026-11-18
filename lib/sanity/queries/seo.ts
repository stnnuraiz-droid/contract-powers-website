import { groq } from "next-sanity";

export const SITEMAP_PAGES_QUERY = groq`
  *[_type == "page" && defined(slug.current) && seo.includeInSitemap != false] {
    "slug": slug.current,
    publishedAt,
    _updatedAt
  }
`;
