import type { PageSection, SectionCta } from "@/types/sections";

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
  /** Site-wide demo CTA (settings) — the hero reuses it as its second button. */
  siteCta?: SectionCta;
}

/** Hero and the client logos are not numbered; every other section gets "§ NN" (design-spec §4). */
const UNNUMBERED: ReadonlySet<PageSection["_type"]> = new Set(["heroSection", "logoStripSection"]);

/**
 * "Live Line" order puts the client logos directly under the hero (design-spec §5).
 * The live site still uses the CMS order (logos after About), so the move is done
 * here until the redesign ships and the CMS order is updated (CARRY-OVER).
 */
function orderSections(sections: PageSection[]): PageSection[] {
  const heroIndex = sections.findIndex((s) => s._type === "heroSection");
  const logosIndex = sections.findIndex((s) => s._type === "logoStripSection");
  if (heroIndex === -1 || logosIndex === -1 || logosIndex === heroIndex + 1) return sections;
  const rest = sections.filter((_, i) => i !== logosIndex);
  const insertAt = rest.findIndex((s) => s._type === "heroSection") + 1;
  return [...rest.slice(0, insertAt), sections[logosIndex], ...rest.slice(insertAt)];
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
export function SectionRenderer({ sections, siteCta }: SectionRendererProps) {
  let counter = 0;
  return (
    <>
      {orderSections(sections).map((section) => {
        const number = UNNUMBERED.has(section._type) ? undefined : ++counter;
        return renderSection(section, number, siteCta);
      })}
    </>
  );
}
