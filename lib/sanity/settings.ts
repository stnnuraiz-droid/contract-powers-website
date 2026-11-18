import type { Settings } from "@/types/settings";

import { client } from "./client";
import { SETTINGS_CACHE_TAGS } from "./cache-tags";
import { sanityFetch } from "./fetch";
import { SETTINGS_QUERY } from "./queries/settings";

export async function getSettings(): Promise<Settings | null> {
  if (!client) return null;

  try {
    const settings = await sanityFetch<Settings | null>(
      SETTINGS_QUERY,
      {},
      { tags: SETTINGS_CACHE_TAGS },
    );
    return settings;
  } catch (error) {
    console.error("Failed to fetch site settings:", error);
    return null;
  }
}
