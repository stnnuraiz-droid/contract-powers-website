import Image, { type StaticImageData } from "next/image";

import atlasLogo from "@/assets/logos/atlas-renewable-energy.png";
import edfLogo from "@/assets/logos/edf.png";
import mn8Logo from "@/assets/logos/mn8-energy.png";
import { getImageAspectRatio, logoUrl } from "@/lib/sanity/image";
import type { LogoStripSection } from "@/types/sections";

import { LogoMarqueeToggle } from "./logo-marquee-toggle";

interface LogoStripSectionProps {
  section: LogoStripSection;
}

interface Logo {
  key: string;
  name: string;
  src: string | StaticImageData;
  aspect: number;
  url?: string;
  /** Optical correction for a solid mark that reads heavier than a wordmark. */
  scale?: number;
}

/**
 * Customers listed on the client's current site (contractpower.ai) whose logos
 * are not in the CMS yet. Code-owned because the live site shares the dataset;
 * they move into the CMS logo list at launch (CARRY-OVER). Skipped once a CMS
 * logo with the same first word exists.
 */
const MORE_LOGOS: Logo[] = [
  { key: "mn8", name: "MN8 Energy", src: mn8Logo, aspect: mn8Logo.width / mn8Logo.height, scale: 0.8 },
  { key: "atlas", name: "Atlas Renewable Energy", src: atlasLogo, aspect: atlasLogo.width / atlasLogo.height },
  { key: "edf", name: "EDF", src: edfLogo, aspect: edfLogo.width / edfLogo.height },
];

/**
 * Optical sizing (design-spec §5.3): h = √(3400 / aspect), clamped 20–32px, so
 * a wide wordmark and a compact mark carry the same visual weight.
 */
function opticalSize(aspect: number, scale = 1) {
  const height = Math.max(20, Math.min(32, Math.sqrt(3400 / aspect))) * scale;
  return { height: Math.round(height), width: Math.round(height * aspect) };
}

function LogoItem({ logo, copy }: { logo: Logo; copy: boolean }) {
  const { width, height } = opticalSize(logo.aspect, logo.scale);
  const image = (
    <Image
      src={logo.src}
      alt={copy ? "" : logo.name}
      width={width}
      height={height}
      // Small files near the top of the page: load all up front so none pops in as the row moves.
      loading="eager"
      unoptimized
      className="client-logo object-contain"
      style={{ height, width: "auto" }}
    />
  );
  return (
    <li className="logo-item">
      {logo.url ? (
        <a
          href={logo.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={copy ? -1 : undefined}
          className="flex items-center rounded-[4px]"
        >
          {image}
        </a>
      ) : (
        image
      )}
    </li>
  );
}

/**
 * Client logos (design-spec §5.3): one row drifting slowly to the left, in one
 * soft white. The list is drawn twice so the loop has no seam (the copy is
 * hidden from assistive technology). Pauses on hover or with the button;
 * reduced motion shows a still, wrapped list.
 */
export function LogoStripSectionComponent({ section }: LogoStripSectionProps) {
  const cmsLogos: Logo[] = (section.logos ?? []).flatMap((item) =>
    item.logo?.asset
      ? [
          {
            key: item._key,
            name: item.name ?? "",
            src: logoUrl(item.logo, 480),
            aspect: getImageAspectRatio(item.logo) ?? 3,
            url: item.url ?? undefined,
          },
        ]
      : [],
  );
  const known = cmsLogos.map((logo) => logo.name.toLowerCase());
  const extra = MORE_LOGOS.filter((logo) => {
    const first = logo.name.toLowerCase().split(" ")[0];
    return !known.some((name) => name.startsWith(first));
  });
  const logos = [...cmsLogos, ...extra];
  if (logos.length === 0) return null;

  return (
    <section aria-label={section.caption ?? "Customers"} className="spine relative bg-[var(--night-0)]">
      <div className="container-x">
        <div className="logo-row">
          <div className="logo-head">
            {section.caption ? <p className="t-micro text-[var(--text-3)]">{section.caption}</p> : null}
            <LogoMarqueeToggle />
          </div>
          <div className="logo-marquee">
            <div className="logo-track" style={{ ["--n" as string]: logos.length }}>
              <ul className="logo-set">
                {logos.map((logo) => (
                  <LogoItem key={logo.key} logo={logo} copy={false} />
                ))}
              </ul>
              <ul className="logo-set" aria-hidden="true" inert>
                {logos.map((logo) => (
                  <LogoItem key={`copy-${logo.key}`} logo={logo} copy />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
