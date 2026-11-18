import Image from "next/image";
import Link from "next/link";

import assetFallback from "@/assets/figma-refs/audience/asset-management.jpg";
import legalFallback from "@/assets/figma-refs/audience/legal-finance.jpg";
import mnaFallback from "@/assets/figma-refs/audience/mna-development.jpg";
import { ArrowIcon } from "@/components/ui/icons";
import { urlFor } from "@/lib/sanity/image";
import type { AudienceCard, AudienceSection } from "@/types/sections";

import { AudienceCarousel } from "./audience-carousel";

interface AudienceSectionProps {
  section: AudienceSection;
}

const FALLBACK_PHOTOS = [assetFallback, mnaFallback, legalFallback];

/** CP02 / Audience Tile (Figma 37:93): photograph over a copy block. */
function AudienceTile({ card, index }: { card: AudienceCard; index: number }) {
  const image = card.image;
  return (
    <article className="flex w-full flex-col bg-[var(--color-background)]">
      <div className="relative h-[240px] w-full">
        <Image
          src={image?.asset ? urlFor(image).width(608).height(480).fit("crop").url() : FALLBACK_PHOTOS[index % 3]}
          alt={image?.asset ? (image.alt ?? "") : ""}
          fill
          sizes="304px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-[var(--space-4)] p-[var(--space-6)]">
        {card.title ? (
          <h3 className="text-card-title whitespace-pre-line text-[var(--color-foreground)]">{card.title}</h3>
        ) : null}
        {card.description ? (
          <p className="text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground-muted)]">
            {card.description}
          </p>
        ) : null}
        {card.link?.label && card.link?.url ? (
          <Link href={card.link.url} className="group flex min-h-[24px] items-center justify-between gap-[var(--space-4)] text-[var(--color-accent)]">
            <span className="text-eyebrow">{card.link.label}</span>
            <ArrowIcon className="mr-[4px] transition-transform group-hover:translate-x-[4px]" />
          </Link>
        ) : null}
      </div>
    </article>
  );
}

/**
 * 06 / Audience workflow cards (Figma 82:537): heading, then the role
 * selector beside the card track (interactive part in AudienceCarousel).
 */
export function AudienceSectionComponent({ section }: AudienceSectionProps) {
  const cards = section.cards ?? [];

  return (
    <section id="solutions" className="bg-[var(--color-surface)]">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[48px] overflow-hidden px-[var(--site-gutter)] py-[72px] lg:py-[80px]">
        {section.heading ? (
          <h2 className="text-display-lg whitespace-pre-line text-[var(--color-foreground)]">{section.heading}</h2>
        ) : null}
        {cards.length > 0 ? (
          <AudienceCarousel
            selectorLabel={section.selectorLabel}
            roles={cards.map((card) => ({ key: card._key, label: card.role ?? "" }))}
          >
            {cards.map((card, index) => (
              <AudienceTile key={card._key} card={card} index={index} />
            ))}
          </AudienceCarousel>
        ) : null}
      </div>
    </section>
  );
}
