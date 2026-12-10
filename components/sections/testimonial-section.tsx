import Image from "next/image";

import offshoreDusk from "@/assets/photos/offshore-dusk.jpg";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { QuoteMarkIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { getImageAspectRatio, logoUrl } from "@/lib/sanity/image";
import { cn } from "@/lib/utils/cn";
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
 * Aviation lights — authored in the photo's own pixel space (viewBox 2400×1802 is
 * 2560×1922 scaled by 0.9375) on the nacelle tops of the turbines nearest the
 * viewer in offshore-dusk.jpg. `slice` reproduces object-fit: cover, so with the
 * SVG inside the same cropped wrapper as the photo they stay on the real turbines.
 */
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
  const { heading, label, authorName, authorRole, companyLogo } = section;
  // The new site shows the whole quote; the live site keeps its one sentence (`quote`).
  const quote = section.fullQuote || section.quote;
  const results = (section.results ?? []).filter((result) => result.value && result.label);
  const initials = section.authorInitials || (authorName ? initialsOf(authorName) : "");
  const logoRatio = getImageAspectRatio(companyLogo) ?? 143 / 65;
  const logoHeight = 36;

  return (
    <section id="customers" className="spine tst theme-island relative isolate bg-[var(--night-0)]">
      <div aria-hidden="true" className="tst-media">
        {/* Photo + traced SVG share one wrapper so they crop together (left −36%, width 136% hides the vent). */}
        <div className="tst-crop">
          <GradedPhoto src={offshoreDusk} exposure={1} sizes="(min-width: 1024px) 136vw, 280vw" position="50% 50%" quality={70}>
            <div className="photo-layer tst-energy" />
          </GradedPhoto>
          <svg className="tst-svg" viewBox="0 0 2400 1802" preserveAspectRatio="xMidYMid slice" focusable="false">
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

        <div>
          {/* A whole quote (more than a pull-quote) steps the type down a size: `is-long`. */}
          <figure className={cn("tst-quote", quote && quote.length > 160 && "is-long")} data-reveal>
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
          {results.length > 0 ? (
            <dl className="tst-results" data-reveal>
              {results.map((result) => (
                <div key={result._key} className="tst-result">
                  <dt className="t-body-s tst-result-label">{result.label}</dt>
                  <dd className="t-num-m tst-result-value">{result.value}</dd>
                  {result.note ? <dd className="t-caption tst-result-note">{result.note}</dd> : null}
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <p className="fig-caption tst-fig">FIG. 06 · Offshore wind, Irish Sea</p>
      </div>
    </section>
  );
}
