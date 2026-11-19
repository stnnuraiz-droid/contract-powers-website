import { groq } from "next-sanity";

import { SECTION_FIELDS } from "./section-fields";

export { SECTION_FIELDS } from "./section-fields";

export const PAGE_BY_SLUG_QUERY = groq`
  *[_type == "page" && (slug.current == $slug || slug.current == "/" + $slug)][0] {
    _id,
    _type,
    _createdAt,
    _updatedAt,
    title,
    slug,
    seo {
      metaTitle,
      metaDescription,
      ogImage {
        asset->,
        alt
      },
      allowSearchEngineIndexing,
      includeInSitemap
    },
    sections[] {
      ${SECTION_FIELDS}
    },
    publishedAt
  }
`;

export const PAGE_SLUGS_QUERY = groq`
  *[_type == "page" && defined(slug.current)] {
    "slug": slug.current
  }
`;
