/**
 * Creates the pages beyond home (About, Resources, Compare, Free audit, Privacy Policy,
 * Terms of Use) and the header's page links, without touching anything the live site renders:
 *   · page documents are created only if missing (--replace overwrites ONLY
 *     these page documents, and footer.newSite links whose destination changed in code),
 *     kept out of the sitemap and search;
 *   · `navigation.pageLinks` and `footer.newSite` are set only if missing
 *     (the live site's queries do not read them);
 *   · page photos are uploaded once (re-used by filename).
 * Content: scripts/content/pages.ts. Logic: scripts/lib/sync-pages.ts.
 *
 * Run: npx tsx scripts/patch-pages.ts                      (dry run)
 *      npx tsx scripts/patch-pages.ts --apply              (writes)
 *      npx tsx scripts/patch-pages.ts --apply --replace    (rewrites the pages and moved footer links)
 * Needs SANITY_API_WRITE_TOKEN in .env.local (never committed).
 */
import { createClient } from "@sanity/client";
import { config as loadEnv } from "dotenv";

import { syncPages } from "./lib/sync-pages";

loadEnv({ path: ".env.local" });

const apply = process.argv.includes("--apply");
const replace = process.argv.includes("--replace");
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!projectId) throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is not set (.env.local).");
if (!token) throw new Error("SANITY_API_WRITE_TOKEN is not set (.env.local).");

const client = createClient({ projectId, dataset, token, apiVersion: "2025-05-05", useCdn: false });

console.log(`Dataset "${dataset}"`);
syncPages(client, { apply, replace })
  .then(() => {
    if (!apply) console.log("Dry run. Re-run with --apply to write.");
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
