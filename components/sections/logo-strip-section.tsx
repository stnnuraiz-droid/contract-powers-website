import Image from "next/image";

import { Eyebrow } from "@/components/ui/eyebrow";
import { getImageAspectRatio, logoUrl } from "@/lib/sanity/image";
import type { CustomerLogo, LogoStripSection } from "@/types/sections";

interface LogoStripSectionProps {
  section: LogoStripSection;
}

/** Figma logo slot: 237 × 80 max; each logo keeps its own aspect ratio. */
const SLOT_WIDTH = 237;
const SLOT_HEIGHT = 80;

function LogoMark({ item }: { item: CustomerLogo }) {
  if (!item.logo?.asset) return null;
  const ratio = getImageAspectRatio(item.logo) ?? SLOT_WIDTH / SLOT_HEIGHT;
  const width = Math.round(Math.min(SLOT_WIDTH, SLOT_HEIGHT * ratio));
  const height = Math.round(width / ratio);

  // Fixed box height (not h-auto) reserves the row's space before a lazy logo loads (no layout shift);
  // object-contain keeps wide logos in proportion when max-w narrows them.
  const image = (
    <Image
      src={logoUrl(item.logo, 480)}
      alt={item.name ?? ""}
      width={width}
      height={height}
      unoptimized
      className="h-[48px] w-auto max-w-[min(100%,140px)] object-contain mix-blend-luminosity sm:h-[80px] sm:max-w-[min(100%,237px)]"
    />
  );

  return item.url ? (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="opacity-90 transition-opacity hover:opacity-100">
      {image}
    </a>
  ) : (
    image
  );
}

/**
 * 03 / Trusted energy companies (Figma 82:237): hairline, centred teal
 * caption, and a row of customer logos greyed by a luminosity blend
 * against the surface background (as in Figma).
 */
export function LogoStripSectionComponent({ section }: LogoStripSectionProps) {
  const logos = section.logos?.filter((item) => item.logo?.asset) ?? [];
  if (!section.caption && logos.length === 0) return null;

  return (
    <section aria-label={section.caption ?? "Customers"} className="bg-[var(--color-surface)]">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[var(--space-6)] px-[var(--site-gutter)] py-[56px]">
        <div aria-hidden="true" className="h-px w-full bg-[var(--color-border)]" />
        {section.caption ? <Eyebrow className="text-center">{section.caption}</Eyebrow> : null}
        {/* Figma spacing (98px) from xl; below that the gap tightens and logos shrink to fit instead of overflowing. */}
        {logos.length > 0 ? (
          <ul className="grid grid-cols-2 items-center justify-items-center gap-x-[24px] gap-y-[32px] lg:flex lg:min-h-[104px] lg:justify-center lg:gap-x-[48px] xl:gap-x-[98px]">
            {logos.map((item) => (
              <li key={item._key} className="flex min-w-0 items-center justify-center">
                <LogoMark item={item} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
