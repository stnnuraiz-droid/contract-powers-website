import type { SchemaTypeDefinition } from "sanity";

/**
 * Schema registry. Documents (settings, navigation, footer, page) and the
 * section object types register here as they land, mirroring the reference
 * pattern: documents at the top level, page-builder sections under sections/.
 */
export const schemaTypes: SchemaTypeDefinition[] = [];
