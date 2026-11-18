import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { colorInput } from "@sanity/color-input";

import { schemaTypes } from "./schemaTypes";
import { SINGLETON_TYPES, structure } from "./structure";

const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID ??
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ??
  "";
const dataset =
  process.env.SANITY_STUDIO_DATASET ??
  process.env.NEXT_PUBLIC_SANITY_DATASET ??
  "production";

export default defineConfig({
  name: "default",
  title: "Contract Power",
  projectId,
  dataset,
  plugins: [structureTool({ structure }), visionTool(), colorInput()],
  schema: {
    types: schemaTypes,
    // Singletons are created once (by the seed) and edited in place.
    templates: (templates) =>
      templates.filter((template) => !SINGLETON_TYPES.has(template.schemaType)),
  },
  document: {
    newDocumentOptions: (prev, { creationContext }) => {
      if (creationContext.type === "global") {
        return prev.filter(
          (item) => !SINGLETON_TYPES.has(item.templateId.replace(/-.*$/, "")),
        );
      }
      return prev;
    },
  },
});
