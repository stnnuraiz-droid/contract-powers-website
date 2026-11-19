import type { PageSection } from "@/types/sections";

import { AboutCollageSectionComponent } from "./about-collage-section";
import { AudienceSectionComponent } from "./audience-section";
import { DemoFormSectionComponent } from "./demo-form-section";
import { FaqSectionComponent } from "./faq-section";
import { HeroSectionComponent } from "./hero-section";
import { LogoStripSectionComponent } from "./logo-strip-section";
import { PlatformSectionComponent } from "./platform-section";
import { PricingSectionComponent } from "./pricing-section";
import { SecuritySectionComponent } from "./security-section";
import { TestimonialSectionComponent } from "./testimonial-section";
import { VideoOverviewSectionComponent } from "./video-overview-section";

interface SectionRendererProps {
  sections: PageSection[];
}

function renderSection(section: PageSection) {
  switch (section._type) {
    case "heroSection":
      return <HeroSectionComponent key={section._key} section={section} />;
    case "aboutCollageSection":
      return <AboutCollageSectionComponent key={section._key} section={section} />;
    case "logoStripSection":
      return <LogoStripSectionComponent key={section._key} section={section} />;
    case "platformSection":
      return <PlatformSectionComponent key={section._key} section={section} />;
    case "videoOverviewSection":
      return <VideoOverviewSectionComponent key={section._key} section={section} />;
    case "audienceSection":
      return <AudienceSectionComponent key={section._key} section={section} />;
    case "testimonialSection":
      return <TestimonialSectionComponent key={section._key} section={section} />;
    case "securitySection":
      return <SecuritySectionComponent key={section._key} section={section} />;
    case "pricingSection":
      return <PricingSectionComponent key={section._key} section={section} />;
    case "faqSection":
      return <FaqSectionComponent key={section._key} section={section} />;
    case "demoFormSection":
      return <DemoFormSectionComponent key={section._key} section={section} />;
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
export function SectionRenderer({ sections }: SectionRendererProps) {
  return <>{sections.map((section) => renderSection(section))}</>;
}
