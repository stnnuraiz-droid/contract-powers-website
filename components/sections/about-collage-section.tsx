import Image from "next/image";

import solarFallback from "@/assets/figma-refs/about/solar.png";
import teamsFallback from "@/assets/figma-refs/about/teams.png";
import windFallback from "@/assets/figma-refs/about/wind.png";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PillButton } from "@/components/ui/pill-button";
import { urlFor } from "@/lib/sanity/image";
import type { AboutCollageSection } from "@/types/sections";
import type { SanityImage } from "@/types/sanity";

interface AboutCollageSectionProps {
  section: AboutCollageSection;
}

const SUPPORTING_FALLBACKS = [
  { src: solarFallback, alt: "Solar panel field in low sun" },
  { src: windFallback, alt: "Wind turbines on a coastal ridge" },
];

function CollageImage({
  image,
  fallback,
  width,
  height,
  sizes,
  className,
}: {
  image: SanityImage | undefined;
  fallback: { src: typeof teamsFallback; alt: string };
  width: number;
  height: number;
  sizes: string;
  className?: string;
}) {
  return image?.asset ? (
    <Image
      src={urlFor(image).width(width * 2).height(height * 2).fit("crop").url()}
      alt={image.alt ?? ""}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
    />
  ) : (
    <Image
      src={fallback.src}
      alt={fallback.alt}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
    />
  );
}

/**
 * 02 / About + Image collage (Figma 82:223): editorial introduction on a
 * surface background — copy column (eyebrow, display heading, paragraphs,
 * outline CTA) beside a three-image collage with a teal caption.
 */
export function AboutCollageSectionComponent({ section }: AboutCollageSectionProps) {
  const { eyebrow, heading, paragraphs, cta, featureImage, collageCaption } = section;
  const supporting = section.supportingImages ?? [];

  return (
    <section id="about" className="bg-[var(--color-surface)]">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[48px] px-[var(--site-gutter)] py-[80px] lg:flex-row lg:items-center lg:gap-[48px] xl:gap-[96px]">
        {/* 600 : 552 proportions (exact Figma widths at 1440), shrinking together on smaller laptops. */}
        <div className="flex min-w-0 flex-col items-start gap-[var(--space-6)] lg:flex-[600_1_0%]">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          {heading ? (
            <h2 className="text-display-lg whitespace-pre-line text-[var(--color-foreground)]">
              {heading}
            </h2>
          ) : null}
          {paragraphs?.map((paragraph, index) => (
            <p
              key={index}
              className="max-w-[480px] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]"
            >
              {paragraph}
            </p>
          ))}
          {cta?.label && cta?.url ? (
            <PillButton label={cta.label} href={cta.url} variant="outline" />
          ) : null}
        </div>

        <div className="flex w-full min-w-0 flex-col gap-[var(--space-4)] lg:flex-[552_1_0%]">
          <CollageImage
            image={featureImage}
            fallback={{ src: teamsFallback, alt: "Team discussing contracts in an office" }}
            width={552}
            height={280}
            sizes="(min-width: 1024px) 552px, 100vw"
            className="aspect-[552/280] w-full object-cover"
          />
          <div className="grid grid-cols-2 gap-[var(--space-4)]">
            {[0, 1].map((slot) => (
              <CollageImage
                key={supporting[slot]?._key ?? slot}
                image={supporting[slot]}
                fallback={SUPPORTING_FALLBACKS[slot]}
                width={268}
                height={220}
                sizes="(min-width: 1024px) 268px, 50vw"
                className="aspect-[268/220] w-full object-cover"
              />
            ))}
          </div>
          {collageCaption ? <Eyebrow>{collageCaption}</Eyebrow> : null}
        </div>
      </div>
    </section>
  );
}
