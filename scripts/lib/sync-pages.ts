/**
 * Writes the pages beyond home (About, Resources, Compare, Free audit, Privacy Policy,
 * Terms of Use), the header's page links and the new-site footer. Shared by `patch-pages.ts`
 * (CLI, append-only) and `seed-home.ts` (full seed). Only these page documents,
 * `navigation.pageLinks` and `footer.newSite` are ever written; nothing the live site renders
 * (the live site has no route for these pages and its footer query does not read `newSite`).
 */
import { createReadStream, existsSync } from "node:fs";
import path from "node:path";

import type { SanityClient } from "@sanity/client";

import { FOOTER_COMPARE, FOOTER_NEW_SITE } from "../content/footer";
import { buildPages, type HomeSections, type ImageRef, NAV_PAGE_LINKS, PAGE_IMAGES } from "../content/pages";

interface SyncOptions {
  /** Write to the dataset (otherwise report only). */
  apply: boolean;
  /** Overwrite the page documents if they exist, and footer.newSite links whose destination changed. */
  replace: boolean;
}

interface DocLink {
  _key: string;
  url?: string;
  openInNewTab?: boolean;
}

interface FooterDoc {
  _id: string;
  newSite?: { columns?: { _key: string; links?: DocLink[] }[]; compare?: { legalLinks?: DocLink[] } };
}

/**
 * footer.newSite links whose destination in code changed after they were first written
 * (Privacy Policy and Terms of Use moved from the old site to ours, 2026-12-09), by keyed path.
 */
function changedFooterLinks(newSite: FooterDoc["newSite"]) {
  if (!newSite) return [];
  const wanted = [
    ...FOOTER_NEW_SITE.columns.flatMap((column) =>
      column.links.map((link) => ({
        path: `newSite.columns[_key=="${column._key}"].links[_key=="${link._key}"]`,
        link,
        have: newSite.columns?.find((c) => c._key === column._key)?.links?.find((l) => l._key === link._key),
      })),
    ),
    ...FOOTER_COMPARE.legalLinks.map((link) => ({
      path: `newSite.compare.legalLinks[_key=="${link._key}"]`,
      link,
      have: newSite.compare?.legalLinks?.find((l) => l._key === link._key),
    })),
  ];
  return wanted.filter(({ link, have }) => have && (have.url !== link.url || Boolean(have.openInNewTab) !== link.openInNewTab));
}

async function imageRef(client: SanityClient, relPath: string, alt: string, apply: boolean): Promise<ImageRef> {
  const absPath = path.resolve(relPath);
  if (!existsSync(absPath)) throw new Error(`Asset not found: ${absPath}`);
  const filename = path.basename(absPath);
  const existing = await client.fetch<{ _id: string } | null>(
    `*[_type == "sanity.imageAsset" && originalFilename == $filename][0]{_id}`,
    { filename },
  );
  let id = existing?._id;
  if (!id) {
    if (!apply) return { _type: "image", asset: { _type: "reference", _ref: `(would upload ${filename})` }, alt };
    id = (await client.assets.upload("image", createReadStream(absPath), { filename }))._id;
  }
  return { _type: "image", asset: { _type: "reference", _ref: id }, alt };
}

export async function syncPages(client: SanityClient, { apply, replace }: SyncOptions): Promise<void> {
  const home = await client.fetch<{ sections: ({ _type: string } & Record<string, unknown>)[] } | null>(
    `*[_type == "page" && slug.current == "home" && !(_id in path("drafts.**"))][0]{ sections }`,
  );
  if (!home) throw new Error("No published home page found.");
  const homeSections: HomeSections = Object.fromEntries(home.sections.map((s) => [s._type, s]));

  const entries = Object.entries(PAGE_IMAGES) as [keyof typeof PAGE_IMAGES, { file: string; alt: string }][];
  const images = Object.fromEntries(
    await Promise.all(entries.map(async ([key, img]) => [key, await imageRef(client, img.file, img.alt, apply)] as const)),
  ) as Record<keyof typeof PAGE_IMAGES, ImageRef>;

  const pages = buildPages(images, homeSections);
  const existing = new Set(await client.fetch<string[]>(`*[_id in $ids]._id`, { ids: pages.map((p) => p._id) }));
  const nav = await client.fetch<{ pageLinks?: unknown[] } | null>(`*[_id == "navigation"][0]{ pageLinks }`);
  const footer = await client.fetch<FooterDoc | null>(`*[_id == "footer"][0]{ _id, newSite }`);
  const linkFixes = changedFooterLinks(footer?.newSite);

  for (const p of pages) {
    const action = !existing.has(p._id) ? "create" : replace ? "replace" : "skip (exists)";
    console.log(`  ${p._id} (/${p.slug.current}): ${action}, ${p.sections.length} sections`);
  }
  console.log(`  navigation.pageLinks: ${nav?.pageLinks ? "skip (exists)" : "set"}`);
  console.log(`  footer.newSite: ${!footer ? "skip (no footer document)" : footer.newSite ? "skip (exists)" : "set"}`);
  // Checked on its own: `newSite` already exists in the dataset, so its new `compare` part needs its own path.
  const setCompare = Boolean(footer?.newSite && !footer.newSite.compare);
  console.log(`  footer.newSite.compare: ${!footer?.newSite ? "with newSite" : setCompare ? "set" : "skip (exists)"}`);
  for (const { path: at, link, have } of linkFixes) {
    console.log(`  footer.${at}: ${have?.url} -> ${link.url} (new tab: ${link.openInNewTab})${replace ? "" : " [skip: needs --replace]"}`);
  }
  if (!apply) return;

  const tx = client.transaction();
  for (const p of pages) {
    if (!existing.has(p._id)) tx.create(p);
    else if (replace) tx.createOrReplace(p);
  }
  if (!nav?.pageLinks) tx.patch("navigation", (patch) => patch.setIfMissing({ pageLinks: NAV_PAGE_LINKS }));
  if (footer && !footer.newSite) tx.patch("footer", (patch) => patch.setIfMissing({ newSite: FOOTER_NEW_SITE }));
  if (setCompare) tx.patch("footer", (patch) => patch.setIfMissing({ "newSite.compare": FOOTER_COMPARE }));
  if (replace) {
    for (const { path: at, link } of linkFixes) {
      tx.patch("footer", (patch) => patch.set({ [`${at}.url`]: link.url, [`${at}.openInNewTab`]: link.openInNewTab }));
    }
  }
  const result = await tx.commit();
  console.log(`  Applied (${result.results.length} mutations).`);
}
