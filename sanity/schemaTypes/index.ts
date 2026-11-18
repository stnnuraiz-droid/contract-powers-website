import type { SchemaTypeDefinition } from "sanity";

import { footer } from "./footer";
import { navigation } from "./navigation";
import { page } from "./page";
import { aboutCollageSection } from "./sections/about-collage-section";
import { audienceSection } from "./sections/audience-section";
import { demoFormSection } from "./sections/demo-form-section";
import { faqSection } from "./sections/faq-section";
import { heroSection } from "./sections/hero-section";
import { logoStripSection } from "./sections/logo-strip-section";
import { platformSection } from "./sections/platform-section";
import { pricingSection } from "./sections/pricing-section";
import { securitySection } from "./sections/security-section";
import { testimonialSection } from "./sections/testimonial-section";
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
];
