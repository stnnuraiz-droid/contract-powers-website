import Image from "next/image";

import offshoreDusk from "@/assets/photos/offshore-dusk.jpg";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { QuoteMarkIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { getImageAspectRatio, logoUrl } from "@/lib/sanity/image";
import type { TestimonialSection } from "@/types/sections";

interface TestimonialSectionProps {
  section: TestimonialSection;
  number?: number;
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .filter((char) => char === char.toUpperCase())
    .slice(0, 2)
    .join("");
}

/*
 * Traced geometry — authored in the photo's own pixel space (viewBox 2400×1802 is
 * 2560×1922 scaled by 0.9375) and measured from offshore-dusk.jpg: the sea horizon
 * sits at y = 886 px (→ 831) and the farm starts at x ≈ 544 px (→ 510). The nine
 * aviation lights sit on the nacelle tops of the turbines nearest the viewer.
 * `slice` reproduces object-fit: cover, so with the SVG inside the same cropped
 * wrapper as the photo these stay on the real turbines at every viewport.
 */
const HORIZON_Y = 831;
const CABLE = `M510 ${HORIZON_Y} L2400 ${HORIZON_Y}`;
const LIGHTS: ReadonlyArray<readonly [number, number]> = [
  [749, 695],
  [922, 706],
  [1073, 713],
  [1198, 722],
  [1304, 726],
  [1673, 675],
  [1781, 691],
  [1870, 700],
  [1943, 712],
];

/**
 * §05 Testimonial (design-spec §5.8): a full-bleed offshore dusk band. The label
 * and heading sit in the sky, the quote over the sea, and a traced export cable
 * runs along the real horizon beneath blinking aviation lights.
 */
export function TestimonialSectionComponent({ section, number }: TestimonialSectionProps) {
  const { heading, label, quote, authorName, authorRole, companyLogo } = section;
  const initials = section.authorInitials || (authorName ? initialsOf(authorName) : "");
  const logoRatio = getImageAspectRatio(companyLogo) ?? 143 / 65;
  const logoHeight = 36;

  return (
    <section id="customers" className="spine tst relative isolate bg-[var(--night-0)]">
      <div aria-hidden="true" className="tst-media">
        {/* Photo + traced SVG share one wrapper so they crop together (left −36%, width 136% hides the vent). */}
        <div className="tst-crop">
          <GradedPhoto src={offshoreDusk} exposure={0.8} sizes="(min-width: 1024px) 136vw, 280vw" position="50% 50%" quality={70}>
            <div className="photo-layer tst-energy" />
          </GradedPhoto>
          <svg className="tst-svg" viewBox="0 0 2400 1802" preserveAspectRatio="xMidYMid slice" focusable="false">
            <defs>
              <linearGradient id="tst-cable-fade" gradientUnits="userSpaceOnUse" x1="510" y1="0" x2="2400" y2="0">
                <stop offset="0" style={{ stopColor: "var(--current)", stopOpacity: 0 }} />
                <stop offset="0.35" style={{ stopColor: "var(--current)", stopOpacity: 1 }} />
                <stop offset="1" style={{ stopColor: "var(--current)", stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <g fill="none" strokeLinecap="round">
              <path d={CABLE} className="tst-cable-glow" stroke="url(#tst-cable-fade)" />
              <path d={CABLE} className="tst-cable-core" stroke="url(#tst-cable-fade)" />
              <path d={CABLE} pathLength={1000} className="tst-packet" />
            </g>
            <g className="tst-lights" fill="none" strokeLinecap="round">
              {LIGHTS.map(([x, y]) => (
                <g key={x}>
                  <path d={`M${x} ${y}h.01`} className="tst-light-halo" />
                  <path d={`M${x} ${y}h.01`} className="tst-light" />
                </g>
              ))}
            </g>
          </svg>
        </div>
        <div className="tst-scrim" />
      </div>

      <div className="container-x tst-inner">
        <div className="tst-top" data-reveal>
          <SectionLabel number={number} text={label} />
          {heading ? <h2 className="t-display-m cms-lines mt-[24px] text-[var(--text-1)]">{heading}</h2> : null}
        </div>

        <figure className="tst-quote" data-reveal>
          <QuoteMarkIcon className="tst-mark" />
          {quote ? (
            <blockquote>
              <p className="t-quote mt-[20px] max-w-[900px] text-[var(--text-1)]">{quote}</p>
            </blockquote>
          ) : null}
          {authorName ? (
            <figcaption className="tst-author">
              <div className="tst-person">
                {initials ? (
                  <span aria-hidden="true" className="tst-avatar">
                    {initials}
                  </span>
                ) : null}
                <p className="tst-who">
                  <span className="tst-name">{authorName}</span>
                  {authorRole ? <span className="t-body-s tst-role">{authorRole}</span> : null}
                </p>
              </div>
              {companyLogo?.asset ? (
                <>
                  <span aria-hidden="true" className="tst-divider" />
                  <Image
                    src={logoUrl(companyLogo, 480)}
                    alt={companyLogo.alt ?? ""}
                    width={Math.round(logoHeight * logoRatio)}
                    height={logoHeight}
                    unoptimized
                    className="tst-logo"
                  />
                </>
              ) : null}
            </figcaption>
          ) : null}
        </figure>

        <p className="fig-caption tst-fig">FIG. 06 — Offshore wind, Irish Sea</p>
      </div>
    </section>
  );
}
