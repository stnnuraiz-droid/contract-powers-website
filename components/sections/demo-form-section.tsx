import Image from "next/image";

import photoFallback from "@/assets/figma-refs/demo/energy-team.jpg";
import { Eyebrow } from "@/components/ui/eyebrow";
import { urlFor } from "@/lib/sanity/image";
import type { DemoFormSection } from "@/types/sections";

import { DemoRequestForm } from "./demo-request-form";

interface DemoFormSectionProps {
  section: DemoFormSection;
}

/**
 * 11 / Demo invitation + Form (Figma 82:910): photograph beside the
 * enquiry column (eyebrow, heading, intro, form). Anchor #demo is the
 * target of every "Book a demo" CTA.
 */
export function DemoFormSectionComponent({ section }: DemoFormSectionProps) {
  const image = section.image;

  return (
    <section id="demo" className="scroll-mt-[24px] bg-[var(--color-surface-raised)]">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[48px] px-[var(--site-gutter)] py-[72px] lg:flex-row lg:items-start lg:gap-[48px] lg:py-[80px] xl:gap-[96px]">
        {/* 512 : 640 proportions (exact Figma widths at 1440), shrinking together on smaller laptops. */}
        <div className="relative hidden aspect-[16/9] w-full min-w-0 md:block lg:aspect-[512/660] lg:flex-[512_1_0%]">
          <Image
            src={image?.asset ? urlFor(image).width(1440).url() : photoFallback}
            alt={image?.asset ? (image.alt ?? "") : "Energy professional reviewing site plans"}
            fill
            sizes="(min-width: 1024px) 512px, 100vw"
            className="object-cover object-[50%_18%] lg:object-center"
          />
        </div>
        <div className="flex w-full min-w-0 flex-col gap-[var(--space-6)] lg:flex-[640_1_0%]">
          {section.eyebrow ? <Eyebrow>{section.eyebrow}</Eyebrow> : null}
          {section.heading ? (
            <h2 className="text-display-lg whitespace-pre-line text-[var(--color-foreground)]">{section.heading}</h2>
          ) : null}
          {section.intro ? (
            <p className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]">
              {section.intro}
            </p>
          ) : null}
          <DemoRequestForm
            labels={{
              nameLabel: section.nameLabel ?? "Your name",
              namePlaceholder: section.namePlaceholder ?? "Full name",
              emailLabel: section.emailLabel ?? "Work email",
              emailPlaceholder: section.emailPlaceholder ?? "you@company.com",
              companyLabel: section.companyLabel ?? "Company",
              companyPlaceholder: section.companyPlaceholder ?? "Company name",
              submitLabel: section.submitLabel ?? "Request a demo",
              successMessage: section.successMessage ?? "Thanks — we have your request and will be in touch shortly.",
            }}
          />
        </div>
      </div>
    </section>
  );
}
