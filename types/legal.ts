import type { PortableTextBlock } from "@portabletext/types";

/** A table inside a legal text (the Privacy Policy's categories of personal information). */
export interface LegalTable {
  _type: "legalTable";
  _key: string;
  head?: string[] | null;
  rows?: { _key: string; cells?: string[] | null }[] | null;
}

export type LegalBodyItem = PortableTextBlock | LegalTable;

/** An article page (/resources/<slug>): category, date, title, rich text and a link back to the list. */
export interface ArticleSection {
  _type: "articleSection";
  _key: string;
  category?: string;
  date?: string;
  heading?: string;
  /** GROQ returns null (not []) when the field is missing. */
  body?: PortableTextBlock[] | null;
  backLink?: { label?: string; url?: string } | null;
}

/** A legal page's text (Privacy Policy, Terms of Use): title, "Last updated" line and rich text. */
export interface LegalSection {
  _type: "legalSection";
  _key: string;
  eyebrow?: string;
  heading?: string;
  updated?: string;
  /** GROQ returns null (not []) when the field is missing. */
  body?: LegalBodyItem[] | null;
}
