/**
 * Append-only patch of the home page for the client-gap round. Unlike
 * `seed:home` (which replaces the whole document), this never touches
 * existing content:
 *   · new section types are appended at the END of `sections[]` (the live
 *     site skips unknown types, and appending keeps its numbering intact);
 *   · new fields are set on existing sections only where missing (the live
 *     site's query does not read them); the same for new fields on existing
 *     array items (NEW_ITEM_FIELDS, e.g. the pricing plans), matched by _key;
 *   · --refresh=<type>[,<type>] rewrites an already appended section of a NEW
 *     type (the live site never renders those) with the current content;
 *     any other type is refused;
 *   · --set-fields=<type>.<field>[,…] overwrites one of the NEW fields (listed
 *     in NEW_FIELDS, so the live site's query never reads it) with the current
 *     content; any other field is refused.
 * Content: scripts/content/home-additions.ts.
 *
 * Run: npx tsx scripts/patch-home-additions.ts            (dry run)
 *      npx tsx scripts/patch-home-additions.ts --apply    (writes)
 *      npx tsx scripts/patch-home-additions.ts --apply --refresh=featureTourSection
 *      npx tsx scripts/patch-home-additions.ts --apply --set-fields=heroSection.secondaryLink
 * Needs SANITY_API_WRITE_TOKEN in .env.local (never committed).
 */
import { createClient } from "@sanity/client";
import { config as loadEnv } from "dotenv";

import { NEW_FIELDS, NEW_ITEM_FIELDS, NEW_SECTIONS } from "./content/home-additions";

loadEnv({ path: ".env.local" });

const apply = process.argv.includes("--apply");
const refreshArg = process.argv.find((arg) => arg.startsWith("--refresh="));
const refreshTypes = new Set(refreshArg ? refreshArg.slice("--refresh=".length).split(",") : []);
const newTypes = new Set(NEW_SECTIONS.map((section) => section._type));
for (const type of refreshTypes) {
  if (!newTypes.has(type)) throw new Error(`--refresh only accepts new section types (${[...newTypes].join(", ")}); got ${type}.`);
}
const setFieldsArg = process.argv.find((arg) => arg.startsWith("--set-fields="));
const setFields = (setFieldsArg ? setFieldsArg.slice("--set-fields=".length).split(",") : []).map((spec) => {
  const [type, field] = spec.split(".");
  if (!type || !field || NEW_FIELDS[type]?.[field] === undefined) {
    throw new Error(`--set-fields only accepts new fields (<type>.<field> from NEW_FIELDS); got ${spec}.`);
  }
  return { type, field };
});
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!projectId) throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is not set (.env.local).");
if (!token) throw new Error("SANITY_API_WRITE_TOKEN is not set (.env.local).");

const client = createClient({ projectId, dataset, token, apiVersion: "2025-05-05", useCdn: false });

type RawSection = { _key: string; _type: string } & Record<string, unknown>;

async function run() {
  const page = await client.fetch<{ _id: string; _rev: string; sections: RawSection[] } | null>(
    `*[_type == "page" && slug.current == "home" && !(_id in path("drafts.**"))][0]{ _id, _rev, sections }`,
  );
  if (!page) throw new Error("No published home page found.");
  const draft = await client.fetch<string | null>(`*[_id == $id][0]._id`, { id: `drafts.${page._id}` });

  const types = new Set(page.sections.map((s) => s._type));
  const toAppend = NEW_SECTIONS.filter((section) => !types.has(section._type));

  const refresh: Record<string, unknown> = {};
  for (const section of page.sections) {
    if (!refreshTypes.has(section._type)) continue;
    const content = NEW_SECTIONS.find((candidate) => candidate._type === section._type);
    if (content) refresh[`sections[_key=="${section._key}"]`] = { ...content, _key: section._key };
  }

  for (const section of page.sections) {
    for (const { type, field } of setFields) {
      if (section._type === type) refresh[`sections[_key=="${section._key}"].${field}`] = NEW_FIELDS[type][field];
    }
  }

  const setIfMissing: Record<string, unknown> = {};
  for (const section of page.sections) {
    for (const [name, value] of Object.entries(NEW_FIELDS[section._type] ?? {})) {
      if (section[name] === undefined || section[name] === null) {
        setIfMissing[`sections[_key=="${section._key}"].${name}`] = value;
      }
    }
    for (const [arrayField, byKey] of Object.entries(NEW_ITEM_FIELDS[section._type] ?? {})) {
      const items = (section[arrayField] ?? []) as RawSection[];
      for (const [itemKey, itemFields] of Object.entries(byKey)) {
        const target = items.find((candidate) => candidate._key === itemKey);
        if (!target) {
          console.warn(`  No ${arrayField} item with _key "${itemKey}" in ${section._type}; skipped.`);
          continue;
        }
        for (const [name, value] of Object.entries(itemFields)) {
          if (target[name] === undefined || target[name] === null) {
            setIfMissing[`sections[_key=="${section._key}"].${arrayField}[_key=="${itemKey}"].${name}`] = value;
          }
        }
      }
    }
  }

  console.log(`Dataset "${dataset}", document ${page._id} (rev ${page._rev})`);
  console.log(`Existing sections (${page.sections.length}): ${page.sections.map((s) => s._type).join(", ")}`);
  console.log(`Append (${toAppend.length}): ${toAppend.map((s) => s._type).join(", ") || "nothing"}`);
  console.log(`Refresh (${Object.keys(refresh).length}): ${Object.keys(refresh).join(", ") || "nothing"}`);
  console.log(`Set if missing (${Object.keys(setIfMissing).length}): ${Object.keys(setIfMissing).join(", ") || "nothing"}`);
  if (draft) console.warn(`WARNING: an unpublished draft (${draft}) exists; publishing it from the Studio would drop these additions.`);

  if (!apply) {
    console.log("Dry run. Re-run with --apply to write.");
    return;
  }
  if (toAppend.length === 0 && Object.keys(setIfMissing).length === 0 && Object.keys(refresh).length === 0) {
    console.log("Nothing to do.");
    return;
  }

  let patch = client.patch(page._id).ifRevisionId(page._rev);
  if (Object.keys(refresh).length > 0) patch = patch.set(refresh);
  if (Object.keys(setIfMissing).length > 0) patch = patch.setIfMissing(setIfMissing);
  if (toAppend.length > 0) patch = patch.insert("after", "sections[-1]", toAppend);
  const result = await patch.commit();
  console.log(`Applied. New rev ${result._rev}.`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
