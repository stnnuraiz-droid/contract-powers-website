import Image from "next/image";

import { getImageAspectRatio, logoUrl } from "@/lib/sanity/image";
import type { CustomerLogo, LogoStripSection } from "@/types/sections";

interface LogoStripSectionProps {
  section: LogoStripSection;
}

/**
 * Optical sizing (design-spec §5.3): h = √(3400 / aspect), clamped 20–36px, so
 * a wide wordmark and a compact mark carry the same visual weight.
 */
function opticalSize(aspect: number) {
  const height = Math.max(20, Math.min(32, Math.sqrt(3400 / aspect)));
  return { height: Math.round(height), width: Math.round(height * aspect) };
}

function LogoCell({ item }: { item: CustomerLogo }) {
  if (!item.logo?.asset) return null;
  const aspect = getImageAspectRatio(item.logo) ?? 3;
  const { width, height } = opticalSize(aspect);
  const image = (
    <Image
      src={logoUrl(item.logo, 480)}
      alt={item.name ?? ""}
      width={width}
      height={height}
      unoptimized
      className="client-logo max-w-full object-contain"
      style={{ height, width: "auto" }}
    />
  );

  return (
    <li className="logo-cell relative flex min-h-[80px] items-center justify-center px-[16px] md:min-h-[88px] lg:min-h-[120px]">
      {item.url ? (
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex items-center rounded-[4px]">
          {image}
        </a>
      ) : (
        image
      )}
    </li>
  );
}

/**
 * Client logos (design-spec §5.3): a static hairline grid — four logos don't
 * earn a marquee. Logos render as one monochrome white at 56% and lift to full
 * on hover. The top rule continues the hero's live line (one packet).
 */
export function LogoStripSectionComponent({ section }: LogoStripSectionProps) {
  const logos = section.logos?.filter((item) => item.logo?.asset) ?? [];
  if (logos.length === 0) return null;

  return (
    <section aria-label={section.caption ?? "Customers"} className="spine relative bg-[var(--night-0)]">
      <div className="container-x">
        <div
          className="logo-row relative grid border-y border-[var(--line-1)] lg:grid-cols-[1.3fr_repeat(var(--n),minmax(0,1fr))]"
          style={{ ["--n" as string]: logos.length }}
        >
          <span aria-hidden="true" className="packet-h" style={{ top: "-1px", ["--packet-dur" as string]: "6s", ["--packet-delay" as string]: "3s" }} />
          {section.caption ? (
            <p className="t-micro flex items-center border-b border-[var(--line-1)] py-[20px] text-[var(--text-3)] lg:max-w-[260px] lg:border-b-0 lg:py-0 lg:pr-[24px]">
              {section.caption}
            </p>
          ) : null}
          <ul className="grid grid-cols-2 md:grid-cols-4 lg:contents">
            {logos.map((item) => (
              <LogoCell key={item._key} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
