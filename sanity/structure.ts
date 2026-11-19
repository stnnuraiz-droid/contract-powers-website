import type { StructureResolver } from "sanity/structure";

/** Document ids for singletons (created by the seed script with these exact ids). */
export const SINGLETON_IDS = {
  settings: "settings",
  navigation: "navigation",
  footer: "footer",
} as const;

export const SINGLETON_TYPES = new Set(Object.keys(SINGLETON_IDS));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("page").title("Pages"),
      S.divider(),
      S.listItem()
        .title("Site Settings")
        .id("settings")
        .child(S.document().schemaType("settings").documentId(SINGLETON_IDS.settings)),
      S.listItem()
        .title("Navigation")
        .id("navigation")
        .child(S.document().schemaType("navigation").documentId(SINGLETON_IDS.navigation)),
      S.listItem()
        .title("Footer")
        .id("footer")
        .child(S.document().schemaType("footer").documentId(SINGLETON_IDS.footer)),
    ]);
