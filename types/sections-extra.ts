/**
 * Section types added after the Figma inventory (client-site gap round; see
 * .claude/plans/inprogress/client-gap-sections.md). Re-exported from
 * `types/sections.ts`, which owns the `PageSection` union. Keep in sync with
 * the schemas in `sanity/schemaTypes/sections/` and `SECTION_FIELDS`.
 */

import type { SanityImage } from "./sanity";

interface SectionBase {
  _key: string;
}

interface Cta {
  label?: string;
  url?: string;
}

export type RiskTone = "red" | "yellow" | "green";

/** Due Diligence Risk Matrix. */
export interface DiligenceSection extends SectionBase {
  _type: "diligenceSection";
  eyebrow?: string;
  badge?: string;
  heading?: string;
  intro?: string;
  ratings?: { _key: string; tone?: RiskTone; label?: string; description?: string }[];
  points?: { _key: string; title?: string; description?: string }[];
  stepsHeading?: string;
  steps?: { _key: string; text?: string }[];
  cta?: Cta;
}

export type ComparisonValue = "yes" | "no" | "partial" | "manual";

/** Why ContractPower: us vs generic legal AI vs manual review. */
export interface ComparisonSection extends SectionBase {
  _type: "comparisonSection";
  eyebrow?: string;
  heading?: string;
  intro?: string;
  oursLabel?: string;
  genericLabel?: string;
  manualLabel?: string;
  rows?: { _key: string; capability?: string; ours?: ComparisonValue; generic?: ComparisonValue; manual?: ComparisonValue }[];
}

/** Feature-by-plan table shown under the pricing plans. */
export interface PlanComparisonSection extends SectionBase {
  _type: "planComparisonSection";
  heading?: string;
  plans?: string[];
  groups?: { _key: string; title?: string; rows?: { _key: string; feature?: string; values?: string[] }[] }[];
}

/** Founder story. */
export interface StorySection extends SectionBase {
  _type: "storySection";
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  quote?: string;
  founderName?: string;
  founderRole?: string;
  founderFormerly?: string;
  founderInitials?: string;
  founderLink?: Cta;
  timeline?: { _key: string; period?: string; title?: string; description?: string }[];
  stats?: { _key: string; value?: string; label?: string }[];
}

/** Value card icons (the old site's four value emoji, redrawn). */
export type ValueIcon = "target" | "lock" | "bolt" | "handshake";

/** Company principles. */
export interface ValuesSection extends SectionBase {
  _type: "valuesSection";
  eyebrow?: string;
  heading?: string;
  values?: { _key: string; title?: string; description?: string; icon?: ValueIcon }[];
}

/** Articles + LinkedIn. */
export interface ResourcesSection extends SectionBase {
  _type: "resourcesSection";
  eyebrow?: string;
  heading?: string;
  intro?: string;
  allLink?: Cta;
  articles?: { _key: string; category?: string; date?: string; title?: string; summary?: string; url?: string }[];
  socialTitle?: string;
  socialText?: string;
  socialLink?: Cta;
}

/** Opening band for pages other than home. */
export interface PageHeroSection extends SectionBase {
  _type: "pageHeroSection";
  eyebrow?: string;
  heading?: string;
  intro?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  meta?: string;
  image?: SanityImage;
}

/** Titled table (vendor / cost comparisons). */
export interface TableSection extends SectionBase {
  _type: "tableSection";
  eyebrow?: string;
  heading?: string;
  intro?: string;
  columns?: string[];
  highlightColumn?: number;
  groups?: { _key: string; title?: string; rows?: { _key: string; label?: string; values?: string[]; emphasis?: boolean }[] }[];
  note?: string;
}

/** Profile cards (vendor profiles). */
export interface CardsSection extends SectionBase {
  _type: "cardsSection";
  eyebrow?: string;
  heading?: string;
  intro?: string;
  cards?: {
    _key: string;
    badge?: string;
    title?: string;
    highlight?: boolean;
    facts?: { _key: string; label?: string; value?: string }[];
    body?: string;
    notes?: { _key: string; label?: string; text?: string }[];
  }[];
}

export type FeaturePreview = "clauseSense" | "tracker" | "fileManager" | "diligence" | "powerReg" | "agents" | "executive";

/** One module explained in the platform feature tour. */
export interface FeatureTourItem {
  _key: string;
  navLabel?: string;
  category?: string;
  title?: string;
  summary?: string;
  body?: string;
  points?: { _key: string; title?: string; text?: string }[];
  tags?: string[];
  preview?: FeaturePreview;
  link?: Cta;
}

/** An overview card without a chapter (a new module shown elsewhere, or one on the roadmap). */
export interface FeatureTourExtra {
  _key: string;
  tone?: "new" | "roadmap";
  icon?: "riskMatrix" | "amendments";
  badge?: string;
  title?: string;
  summary?: string;
  tags?: string[];
  link?: Cta;
}

/** Platform features: an overview of every module, then each one in turn. */
export interface FeatureTourSection extends SectionBase {
  _type: "featureTourSection";
  eyebrow?: string;
  heading?: string;
  intro?: string;
  previewBadge?: string;
  moreLabel?: string;
  features?: FeatureTourItem[];
  extras?: FeatureTourExtra[];
}

/** Free obligation audit offer (band before the demo form). */
export interface AuditCtaSection extends SectionBase {
  _type: "auditCtaSection";
  eyebrow?: string;
  heading?: string;
  body?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  assurances?: string[];
  sampleBadge?: string;
}

/** New site only: a figure under the testimonial, with its source (testimonialSection.results). */
export interface TestimonialResult {
  _key: string;
  value?: string;
  label?: string;
  note?: string;
}

/** New site only: an optional add-on under the pricing plans (pricingSection.addOns). */
export interface PricingAddOn {
  _key: string;
  title?: string;
  description?: string;
  price?: string;
  unit?: string;
}
