import { createClient, type SanityClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export function isSanityConfigured(): boolean {
  return Boolean(projectId);
}

export const client: SanityClient | null = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2025-05-05",
      // Live API, not the CDN: Next caches every fetch (tags + ISR), and a webhook-triggered
      // re-render must read the just-published content — the API CDN can still serve the
      // previous result for an already-cached query for a few seconds (measured; see change log).
      useCdn: false,
    })
  : null;
