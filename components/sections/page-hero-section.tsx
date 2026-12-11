import { ButtonLink } from "@/components/ui/button";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { SectionLabel } from "@/components/ui/section-label";
import { photoUrl } from "@/lib/sanity/image";
import { keepUnits } from "@/lib/utils/keep-together";
import type { PageHeroSection } from "@/types/sections";

interface PageHeroSectionProps {
  section: PageHeroSection;
}

/**
 * Opening band for pages other than home: a CMS photograph under a warm scrim,
 * the page's h1, intro, up to two actions and optional small print.
 */
export function PageHeroSectionComponent({ section }: PageHeroSectionProps) {
  const { eyebrow, heading, intro, primaryCta, secondaryCta, meta, image } = section;
  const hotspot = image?.hotspot;
  const position = hotspot ? `${Math.round(hotspot.x * 100)}% ${Math.round(hotspot.y * 100)}%` : "50% 50%";

  return (
    <section className="ph theme-island relative isolate overflow-hidden bg-[var(--night-0)]">
      {image?.asset ? (
        <div aria-hidden="true" className="ph-media absolute inset-0">
          <GradedPhoto src={photoUrl(image, 2400)} exposure={0.95} sizes="100vw" priority quality={80} position={position} />
        </div>
      ) : null}
      <div aria-hidden="true" className="ph-scrim pointer-events-none absolute inset-0 z-[6]" />

      <div className="container-x ph-inner relative z-10">
        <SectionLabel text={eyebrow} />
        {heading ? <h1 className="t-display-l cms-lines ph-title text-[var(--text-1)]">{heading}</h1> : null}
        {intro ? <p className="t-lead ph-intro text-[var(--text-2)]">{keepUnits(intro)}</p> : null}
        {(primaryCta?.label && primaryCta.url) || (secondaryCta?.label && secondaryCta.url) ? (
          <div className="ph-actions">
            {primaryCta?.label && primaryCta.url ? (
              <ButtonLink href={primaryCta.url} variant="primary" size="lg">
                {primaryCta.label}
              </ButtonLink>
            ) : null}
            {secondaryCta?.label && secondaryCta.url ? (
              <ButtonLink href={secondaryCta.url} variant="glass" size="lg" arrow={false}>
                {secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>
        ) : null}
        {meta ? <p className="ph-meta">{meta}</p> : null}
      </div>
    </section>
  );
}
