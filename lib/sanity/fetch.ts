import type { QueryParams } from "@sanity/client";

import { client } from "./client";
import type { SanityCacheTag } from "./cache-tags";
import { SANITY_CACHE_TAGS } from "./cache-tags";

interface SanityFetchOptions {
  tags?: SanityCacheTag[];
}

function mergeTags(tags?: SanityCacheTag[]): string[] {
  const merged = new Set<string>([SANITY_CACHE_TAGS.sanity, ...(tags ?? [])]);
  return [...merged];
}

/**
 * Typed wrapper around `client.fetch` that registers Next.js cache tags
 * so Sanity webhooks can invalidate stale CMS data on publish.
 */
export async function sanityFetch<T>(
  query: string,
  params: QueryParams = {},
  options?: SanityFetchOptions,
): Promise<T> {
  if (!client) {
    throw new Error("Sanity client is not configured");
  }

  return client.fetch<T>(query, params, {
    next: { tags: mergeTags(options?.tags) },
  });
}
