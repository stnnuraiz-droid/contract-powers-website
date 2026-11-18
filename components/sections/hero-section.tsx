import Image from "next/image";

import heroFallback from "@/assets/figma-refs/hero/hero-full.png";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PillButton } from "@/components/ui/pill-button";
import { urlFor } from "@/lib/sanity/image";
import type { HeroSection } from "@/types/sections";

interface HeroSectionProps {
  section: HeroSection;
}

/**
 * 01 / Image hero (Figma 82:135): full-bleed photograph with a directional
 * scrim, eyebrow + display heading + subheading + outline CTA, and three
 * assurances along the bottom. The transparent header overlays this
 * section (layout-level).
 */
export function HeroSectionComponent({ section }: HeroSectionProps) {
  const { eyebrow, heading, subheading, primaryCta, stats } = section;
  const image = section.backgroundImage;

  return (
    <section className="relative flex min-h-[680px] flex-col justify-end overflow-hidden lg:min-h-[820px]">
      {image?.asset ? (
        <Image
          src={urlFor(image).width(2160).height(1230).fit("crop").url()}
          alt={image.alt ?? ""}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : (
        <Image
          src={heroFallback}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}
      {/* Directional contrast overlay (Figma 82:143) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[rgb(var(--color-scrim)/0.64)] via-[rgb(var(--color-scrim)/0.46)] via-55% to-[rgb(var(--color-scrim)/0.26)]"
      />

      <div className="relative mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[48px] px-[var(--site-gutter)] pb-[56px] pt-[160px] lg:gap-[64px]">
        <div className="flex max-w-[704px] flex-col items-start gap-[var(--space-6)]">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          {heading ? (
            <h1 className="text-display-xl whitespace-pre-line text-[var(--color-foreground)]">
              {heading}
            </h1>
          ) : null}
          {subheading ? (
            <p className="max-w-[506px] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground)]">
              {subheading}
            </p>
          ) : null}
          {primaryCta?.label && primaryCta?.url ? (
            <PillButton label={primaryCta.label} href={primaryCta.url} variant="outline" />
          ) : null}
        </div>

        {stats && stats.length > 0 ? (
          <div className="flex flex-col gap-[var(--space-6)] sm:flex-row sm:gap-[32px]">
            {stats.map((stat) => (
              <div key={stat._key} className="flex w-full max-w-[237px] flex-col gap-[var(--space-2)]">
                <p className="text-stat text-[var(--color-accent)]">{stat.value}</p>
                <p className="text-[var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
