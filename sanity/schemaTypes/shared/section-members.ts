/**
 * The page-builder section list used by the `page` document. Keep in sync
 * with `components/sections/section-renderer.tsx`, `types/sections.ts` and
 * `lib/sanity/queries/section-fields.ts`. Grows one entry per section slice
 * (see `docs/figma-analysis.md` for the 12-section inventory).
 */
export const pageBuilderSectionTypes = [
  { type: "heroSection" },
  { type: "aboutCollageSection" },
  { type: "logoStripSection" },
  { type: "platformSection" },
  { type: "videoOverviewSection" },
  { type: "audienceSection" },
  { type: "testimonialSection" },
  { type: "securitySection" },
  { type: "pricingSection" },
  { type: "faqSection" },
  { type: "demoFormSection" },
  { type: "diligenceSection" },
  { type: "comparisonSection" },
  { type: "planComparisonSection" },
  { type: "storySection" },
  { type: "valuesSection" },
  { type: "resourcesSection" },
  { type: "pageHeroSection" },
  { type: "tableSection" },
  { type: "cardsSection" },
  { type: "featureTourSection" },
  { type: "auditCtaSection" },
  { type: "legalSection" },
  { type: "articleSection" },
];
