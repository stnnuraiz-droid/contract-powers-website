import type { PageSection, SectionCta } from "@/types/sections";

import { AboutCollageSectionComponent } from "./about-collage-section";
import { AudienceSectionComponent } from "./audience-section";
import { AuditCtaSectionComponent } from "./audit-cta-section";
import { CardsSectionComponent } from "./cards-section";
import { ComparisonSectionComponent } from "./comparison-section";
import { DemoFormSectionComponent } from "./demo-form-section";
import { DiligenceSectionComponent } from "./diligence-section";
import { FeatureTourSectionComponent } from "./feature-tour-section";
import { FaqSectionComponent } from "./faq-section";
import { HeroSectionComponent } from "./hero-section";
import { ArticleSectionComponent } from "./article-section";
import { LegalSectionComponent } from "./legal-section";
import { LogoStripSectionComponent } from "./logo-strip-section";
import { PageHeroSectionComponent } from "./page-hero-section";
import { PlanComparisonSectionComponent } from "./plan-comparison-section";
import { PlatformSectionComponent } from "./platform-section";
import { PricingSectionComponent } from "./pricing-section";
import { ResourcesSectionComponent } from "./resources-section";
import { SecuritySectionComponent } from "./security-section";
import { StorySectionComponent } from "./story-section";
import { TableSectionComponent } from "./table-section";
import { TestimonialSectionComponent } from "./testimonial-section";
import { ValuesSectionComponent } from "./values-section";
import { VideoOverviewSectionComponent } from "./video-overview-section";

interface SectionRendererProps {
  sections: PageSection[];
  /** Site-wide demo CTA (settings) — the hero reuses it as its second button. */
  siteCta?: SectionCta;
  /** Apply the homepage's PAGE_ORDER (home only; other pages keep the CMS order). */
  reorder?: boolean;
}

/**
 * Not numbered: hero, client logos, the plan table (part of pricing), values
 * (continues the story), the feature tour (continues Platform) and the free-audit
 * band, the legal pages' text and the articles. Every other section gets a number label.
 */
const UNNUMBERED: ReadonlySet<PageSection["_type"]> = new Set([
  "heroSection",
  "legalSection",
  "articleSection",
  "pageHeroSection",
  "logoStripSection",
  "planComparisonSection",
  "valuesSection",
  "featureTourSection",
  "auditCtaSection",
]);

/**
 * The redesign's page order. Until the redesign ships, the live site keeps the
 * CMS order (logos after About; the newer section types appended at the end so
 * the live page, which skips unknown types, is unchanged), so the order is
 * applied here. Delete with the CMS reorder at launch (CARRY-OVER).
 */
const PAGE_ORDER: readonly PageSection["_type"][] = [
  "heroSection",
  "logoStripSection",
  "aboutCollageSection",
  "platformSection",
  "featureTourSection",
  "videoOverviewSection",
  "diligenceSection",
  "audienceSection",
  "testimonialSection",
  "securitySection",
  "comparisonSection",
  "pricingSection",
  "planComparisonSection",
  "faqSection",
  "storySection",
  "valuesSection",
  "resourcesSection",
  "auditCtaSection",
  "demoFormSection",
];

function orderSections(sections: PageSection[]): PageSection[] {
  const rank = (s: PageSection) => {
    const i = PAGE_ORDER.indexOf(s._type);
    return i === -1 ? PAGE_ORDER.length : i;
  };
  return sections
    .map((section, index) => ({ section, index }))
    .sort((a, b) => rank(a.section) - rank(b.section) || a.index - b.index)
    .map(({ section }) => section);
}

function renderSection(section: PageSection, number: number | undefined, siteCta: SectionCta | undefined) {
  switch (section._type) {
    case "heroSection":
      return <HeroSectionComponent key={section._key} section={section} siteCta={siteCta} />;
    case "aboutCollageSection":
      return <AboutCollageSectionComponent key={section._key} section={section} number={number} />;
    case "logoStripSection":
      return <LogoStripSectionComponent key={section._key} section={section} />;
    case "platformSection":
      return <PlatformSectionComponent key={section._key} section={section} number={number} />;
    case "videoOverviewSection":
      return <VideoOverviewSectionComponent key={section._key} section={section} number={number} />;
    case "audienceSection":
      return <AudienceSectionComponent key={section._key} section={section} number={number} />;
    case "testimonialSection":
      return <TestimonialSectionComponent key={section._key} section={section} number={number} />;
    case "securitySection":
      return <SecuritySectionComponent key={section._key} section={section} number={number} />;
    case "pricingSection":
      return <PricingSectionComponent key={section._key} section={section} number={number} />;
    case "faqSection":
      return <FaqSectionComponent key={section._key} section={section} number={number} />;
    case "demoFormSection":
      return <DemoFormSectionComponent key={section._key} section={section} number={number} />;
    case "diligenceSection":
      return <DiligenceSectionComponent key={section._key} section={section} number={number} />;
    case "comparisonSection":
      return <ComparisonSectionComponent key={section._key} section={section} number={number} />;
    case "planComparisonSection":
      return <PlanComparisonSectionComponent key={section._key} section={section} />;
    case "storySection":
      return <StorySectionComponent key={section._key} section={section} number={number} />;
    case "valuesSection":
      return <ValuesSectionComponent key={section._key} section={section} number={number} />;
    case "resourcesSection":
      return <ResourcesSectionComponent key={section._key} section={section} number={number} />;
    case "pageHeroSection":
      return <PageHeroSectionComponent key={section._key} section={section} />;
    case "tableSection":
      return <TableSectionComponent key={section._key} section={section} number={number} />;
    case "auditCtaSection":
      return <AuditCtaSectionComponent key={section._key} section={section} />;
    case "featureTourSection":
      return <FeatureTourSectionComponent key={section._key} section={section} />;
    case "cardsSection":
      return <CardsSectionComponent key={section._key} section={section} number={number} />;
    case "legalSection":
      return <LegalSectionComponent key={section._key} section={section} />;
    case "articleSection":
      return <ArticleSectionComponent key={section._key} section={section} />;
    default: {
      // Exhaustiveness guard: a new section type must add its case here
      // (the 6-step rule in .claude/rules/conventions.md).
      // At runtime an unknown _type (content ahead of the frontend, or a removed
      // type) is skipped instead of crashing the page.
      const _exhaustive: never = section;
      void _exhaustive;
      return null;
    }
  }
}

/**
 * Renders a page's sections[] in order. A section type missing from the
 * switch fails the type check; an unknown type in content renders nothing.
 */
export function SectionRenderer({ sections, siteCta, reorder = false }: SectionRendererProps) {
  let counter = 0;
  return (
    <>
      {(reorder ? orderSections(sections) : sections).map((section) => {
        const number = UNNUMBERED.has(section._type) ? undefined : ++counter;
        return renderSection(section, number, siteCta);
      })}
    </>
  );
}
