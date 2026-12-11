import type { SchemaTypeDefinition } from "sanity";

import { footer } from "./footer";
import { navigation } from "./navigation";
import { page } from "./page";
import { aboutCollageSection } from "./sections/about-collage-section";
import { cardsSection } from "./sections/cards-section";
import { comparisonSection } from "./sections/comparison-section";
import { audienceSection } from "./sections/audience-section";
import { demoFormSection } from "./sections/demo-form-section";
import { diligenceSection } from "./sections/diligence-section";
import { featureTourSection } from "./sections/feature-tour-section";
import { auditCtaSection } from "./sections/audit-cta-section";
import { faqSection } from "./sections/faq-section";
import { heroSection } from "./sections/hero-section";
import { articleSection } from "./sections/article-section";
import { legalSection } from "./sections/legal-section";
import { logoStripSection } from "./sections/logo-strip-section";
import { pageHeroSection } from "./sections/page-hero-section";
import { planComparisonSection } from "./sections/plan-comparison-section";
import { platformSection } from "./sections/platform-section";
import { pricingSection } from "./sections/pricing-section";
import { resourcesSection } from "./sections/resources-section";
import { securitySection } from "./sections/security-section";
import { storySection } from "./sections/story-section";
import { tableSection } from "./sections/table-section";
import { testimonialSection } from "./sections/testimonial-section";
import { valuesSection } from "./sections/values-section";
import { videoOverviewSection } from "./sections/video-overview-section";
import { settings } from "./settings";

/**
 * Schema registry: documents at the top level, page-builder section objects
 * from sections/. A new section registers here AND in
 * shared/section-members.ts (plus type, query fields, component, renderer
 * case — the 6-step rule in .claude/rules/conventions.md).
 */
export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  page,
  settings,
  navigation,
  footer,
  // Page-builder sections
  heroSection,
  aboutCollageSection,
  logoStripSection,
  platformSection,
  videoOverviewSection,
  audienceSection,
  testimonialSection,
  securitySection,
  pricingSection,
  faqSection,
  demoFormSection,
  diligenceSection,
  comparisonSection,
  planComparisonSection,
  storySection,
  valuesSection,
  resourcesSection,
  pageHeroSection,
  tableSection,
  cardsSection,
  featureTourSection,
  auditCtaSection,
  legalSection,
  articleSection,
];
