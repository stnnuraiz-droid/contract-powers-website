import type { SanityImage } from "./sanity";

/**
 * Page-builder section types. One interface per section — keep in sync with
 * `sanity/schemaTypes/shared/section-members.ts`,
 * `lib/sanity/queries/section-fields.ts` and
 * `components/sections/section-renderer.tsx`. The union grows as sections
 * land (see `docs/figma-analysis.md` for the 12-section inventory).
 */

interface SectionBase {
  _key: string;
}

export interface SectionCta {
  label?: string;
  url?: string;
}

export interface HeroStat {
  _key: string;
  value?: string;
  label?: string;
}

/** 01 / Image hero (Figma 82:135). The header/nav is layout, not a section. */
export interface HeroSection extends SectionBase {
  _type: "heroSection";
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  primaryCta?: SectionCta;
  stats?: HeroStat[];
  backgroundImage?: SanityImage;
}

export type PageSection = HeroSection;
