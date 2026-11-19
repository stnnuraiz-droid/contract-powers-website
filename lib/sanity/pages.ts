import { z } from "zod";

import { HOME_PAGE_SLUG } from "@/constants/home-page";
import type { Page } from "@/types/page";

import { client } from "./client";
import { SANITY_CACHE_TAGS } from "./cache-tags";
import { sanityFetch } from "./fetch";
import { PAGE_BY_SLUG_QUERY, PAGE_SLUGS_QUERY } from "./queries/page";
import { SITEMAP_PAGES_QUERY } from "./queries/seo";

const PageSlugSchema = z.object({
  slug: z.string(),
});

export async function getPageBySlug(slug: string): Promise<Page | null> {
  if (!client) return null;

  try {
    const page = await sanityFetch<Page | null>(
      PAGE_BY_SLUG_QUERY,
      { slug },
      { tags: [SANITY_CACHE_TAGS.page] },
    );
    return page;
  } catch (error) {
    console.error(`Failed to fetch page with slug "${slug}":`, error);
    return null;
  }
}

export async function getHomePage(): Promise<Page | null> {
  return getPageBySlug(HOME_PAGE_SLUG);
}

const SitemapPageSchema = z.object({
  slug: z.string(),
  publishedAt: z.string().nullish(),
  _updatedAt: z.string(),
});

export interface SitemapPage {
  slug: string;
  lastModified: Date;
}

/** Indexable pages that opted into the sitemap. Fail-soft: [] on error. */
export async function getSitemapPages(): Promise<SitemapPage[]> {
  if (!client) return [];

  try {
    const result = await sanityFetch<unknown>(SITEMAP_PAGES_QUERY, {}, { tags: [SANITY_CACHE_TAGS.page] });
    return z
      .array(SitemapPageSchema)
      .parse(result)
      .map((page) => ({ slug: page.slug.replace(/^\/+/, ""), lastModified: new Date(page._updatedAt) }));
  } catch (error) {
    console.error("Failed to fetch sitemap pages:", error);
    return [];
  }
}

export async function getPageSlugs(): Promise<string[]> {
  if (!client) return [];

  try {
    const result = await sanityFetch<unknown>(
      PAGE_SLUGS_QUERY,
      {},
      { tags: [SANITY_CACHE_TAGS.page] },
    );
    const validated = z.array(PageSlugSchema).parse(result);
    return validated.map((item) => item.slug);
  } catch (error) {
    console.error("Failed to fetch page slugs:", error);
    return [];
  }
}
