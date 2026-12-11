import type { ArticleSection, LegalSection } from "./legal";
import type { SanityImage } from "./sanity";
import type {
  AuditCtaSection,
  CardsSection,
  ComparisonSection,
  DiligenceSection,
  FeatureTourSection,
  PageHeroSection,
  PlanComparisonSection,
  PricingAddOn,
  ResourcesSection,
  StorySection,
  TableSection,
  TestimonialResult,
  ValuesSection,
} from "./sections-extra";

export type {
  AuditCtaSection,
  CardsSection,
  ComparisonSection,
  ComparisonValue,
  DiligenceSection,
  FeaturePreview,
  FeatureTourExtra,
  FeatureTourItem,
  FeatureTourSection,
  PageHeroSection,
  PlanComparisonSection,
  PricingAddOn,
  ResourcesSection,
  RiskTone,
  StorySection,
  TableSection,
  TestimonialResult,
  ValueIcon,
  ValuesSection,
} from "./sections-extra";
export type { ArticleSection, LegalBodyItem, LegalSection, LegalTable } from "./legal";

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
  /** New site only: shown instead of `subheading` (the live site keeps that). */
  lede?: string;
  primaryCta?: SectionCta;
  /** Quiet text link under the buttons (the free obligation audit). */
  secondaryLink?: SectionCta;
  stats?: HeroStat[];
  backgroundImage?: SanityImage;
}

/** 02 / About + Image collage (Figma 82:223). */
export interface AboutCollageSection extends SectionBase {
  _type: "aboutCollageSection";
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  cta?: SectionCta;
  featureImage?: SanityImage;
  supportingImages?: (SanityImage & { _key: string })[];
  collageCaption?: string;
}

export interface CustomerLogo {
  _key: string;
  name?: string;
  logo?: SanityImage;
  url?: string;
}

/** 03 / Trusted energy companies (Figma 82:237). */
export interface LogoStripSection extends SectionBase {
  _type: "logoStripSection";
  caption?: string;
  logos?: CustomerLogo[];
}

/** 04 / Focused dashboard crop (Figma 128:261). */
export interface PlatformSection extends SectionBase {
  _type: "platformSection";
  eyebrow?: string;
  heading?: string;
  body?: string;
  bullets?: string[];
  link?: SectionCta;
  previewLabel?: string;
  previewBadge?: string;
  dashboardImage?: SanityImage;
}

export interface WorkflowStep {
  _key: string;
  label?: string;
  description?: string;
}

/** 05 / Video overview (Figma 105:261). */
export interface VideoOverviewSection extends SectionBase {
  _type: "videoOverviewSection";
  eyebrow?: string;
  heading?: string;
  videoUrl?: string;
  playLabel?: string;
  playCaption?: string;
  posterImage?: SanityImage;
  steps?: WorkflowStep[];
}

export interface AudienceCard {
  _key: string;
  role?: string;
  title?: string;
  description?: string;
  /** New site only: shown instead of `description` (a real example of the role's work). */
  detail?: string;
  link?: SectionCta;
  image?: SanityImage;
}

/** 06 / Audience workflow cards (Figma 82:537). */
export interface AudienceSection extends SectionBase {
  _type: "audienceSection";
  heading?: string;
  selectorLabel?: string;
  cards?: AudienceCard[];
  moreRolesHeading?: string;
  moreRoles?: AudienceRole[];
}

export interface AudienceRole {
  _key: string;
  role?: string;
  title?: string;
  description?: string;
  link?: SectionCta;
}

export type PageSection =
  | HeroSection
  | AboutCollageSection
  | LogoStripSection
  | PlatformSection
  | VideoOverviewSection
  | AudienceSection
  | TestimonialSection
  | SecuritySection
  | PricingSection
  | FaqSection
  | DemoFormSection
  | DiligenceSection
  | ComparisonSection
  | PlanComparisonSection
  | StorySection
  | ValuesSection
  | ResourcesSection
  | PageHeroSection
  | TableSection
  | CardsSection
  | FeatureTourSection
  | AuditCtaSection
  | LegalSection
  | ArticleSection;

/** 11 / Demo invitation + Form (Figma 82:910). */
export interface DemoFormSection extends SectionBase {
  _type: "demoFormSection";
  eyebrow?: string;
  heading?: string;
  intro?: string;
  image?: SanityImage;
  nameLabel?: string;
  namePlaceholder?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  companyLabel?: string;
  companyPlaceholder?: string;
  /** Shared with the live site (it still renders the demo form). */
  submitLabel?: string;
  successMessage?: string;
  /** Redesign only: the free audit questions copied from the old /free-audit form. */
  projectLabel?: string;
  projectPlaceholder?: string;
  contractTypesLabel?: string;
  trackingLabel?: string;
  trackingPlaceholder?: string;
  notesLabel?: string;
  notesPlaceholder?: string;
  auditSubmitLabel?: string;
  auditSuccessMessage?: string;
  demoLinkLabel?: string;
}

export interface FaqItem {
  _key: string;
  question?: string;
  answer?: string;
}

/** 10 / Frequently asked questions (Figma 82:898). */
export interface FaqSection extends SectionBase {
  _type: "faqSection";
  eyebrow?: string;
  heading?: string;
  intro?: string;
  items?: FaqItem[];
  /** New site only: the old site's questions; shown instead of `items` when set. */
  questions?: FaqItem[];
}

export interface PricingPlan {
  _key: string;
  name?: string;
  price?: string;
  period?: string;
  limits?: string[];
  features?: string[];
  cta?: SectionCta;
  highlighted?: boolean;
  /** New site only (the live site reads none of these): the Monthly side of the billing switch. */
  monthlyPrice?: string;
  monthlyPeriod?: string;
  /** New site only: the old site's button wording; the live site still shows `cta.label`. */
  buttonLabel?: string;
  /** New site only: who the plan is for, one line under the price. */
  audience?: string;
  /** New site only: shown instead of `features` (the old site's wording). */
  featuresNew?: string[];
  /** New site only: shown after the features. */
  moreFeatures?: string[];
}

/** 09 / Annual plan pricing (Figma 82:890). */
export interface PricingSection extends SectionBase {
  _type: "pricingSection";
  heading?: string;
  intro?: string;
  /** New site only: shown instead of `intro`. */
  lede?: string;
  plans?: PricingPlan[];
  footnote?: string;
  /** New site only: the optional add-ons row under the plans. */
  addOnsLabel?: string;
  addOns?: PricingAddOn[];
  /** New site only: the Monthly / Annual switch (shown when a plan has a monthly price). */
  monthlyLabel?: string;
  annualLabel?: string;
  saveLabel?: string;
}

export type AssuranceIcon = "soc2" | "noTraining" | "roles" | "sso";

export interface Assurance {
  _key: string;
  title?: string;
  description?: string;
  /** New site only: shown instead of `description`. */
  detail?: string;
  icon?: AssuranceIcon;
}

export interface SecurityFact {
  _key: string;
  label?: string;
  value?: string;
}

export interface Integration {
  _key: string;
  name?: string;
  logo?: SanityImage;
}

/** 08 / Security + Integrations (Figma 82:781). */
export interface SecuritySection extends SectionBase {
  _type: "securitySection";
  heading?: string;
  body?: string;
  cta?: SectionCta;
  assurances?: Assurance[];
  facts?: SecurityFact[];
  integrationsLabel?: string;
  integrations?: Integration[];
}

/** 07 / Full-width customer testimonial (Figma 101:261). */
export interface TestimonialSection extends SectionBase {
  _type: "testimonialSection";
  heading?: string;
  label?: string;
  quote?: string;
  /** New site only: shown instead of `quote`. */
  fullQuote?: string;
  authorName?: string;
  authorRole?: string;
  authorInitials?: string;
  companyLogo?: SanityImage;
  /** New site only: figures under the quote, each with its source. */
  results?: TestimonialResult[];
}
