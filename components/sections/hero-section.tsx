import heroPhoto from "@/assets/photos/grid-night.jpg";
import { ButtonLink } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { GradedPhoto } from "@/components/ui/graded-photo";
import type { HeroSection, SectionCta } from "@/types/sections";

interface HeroSectionProps {
  section: HeroSection;
  /** Site-wide demo CTA (settings), reused as the hero's second button. */
  siteCta?: SectionCta;
}

/*
 * Traced wires — paths authored in the photo's own pixel space (viewBox 2400×1600,
 * same 3:2 aspect as the asset) and measured from the image itself, so
 * `preserveAspectRatio="… slice"` keeps them on the real conductors at every
 * viewport, exactly like `object-fit: cover`. The art direction mirrors the photo
 * (big tower to the right); the SVG lives inside the mirrored wrapper.
 */
const WIRES = [
  // Shield wire leaving the big tower's arm
  "M950 565 L1865 0",
  // Two conductors sweeping down from the big tower
  "M628 650 L637 700 L661 750 L687 800 L715 850 L743 900 L773 950 L806 1000 L839 1050 L873 1100 L911 1150 L949 1200 L990 1250 L1035 1300 L1070 1350",
  "M680 600 L707 650 L738 700 L769 750 L801 800 L833 850 L866 900 L900 950 L935 1000 L969 1050 L1005 1100 L1042 1150 L1079 1200 L1116 1250 L1157 1300 L1194 1350",
  // Far span across the smaller towers
  "M1400 997 L1500 978 L1600 963 L1700 950 L1800 937 L1900 921 L2000 908 L2100 895 L2200 870 L2300 848 L2400 834",
];

/**
 * Hero (design-spec §5.2): the grid at night comes alive, and a cited answer
 * proves the product at a glance. The photo is the LCP element: opaque from the
 * first frame, never faded; only the supporting elements stagger in.
 */
export function HeroSectionComponent({ section, siteCta }: HeroSectionProps) {
  const { eyebrow, heading, subheading, primaryCta, stats } = section;

  return (
    <section className="hero relative isolate flex min-h-[clamp(720px,100svh,980px)] flex-col justify-end overflow-hidden bg-[var(--night-0)]">
      {/* Media: Ken Burns on the outer wrapper, mirror on the inner one — image and wires move together. */}
      <div aria-hidden="true" className="hero-media absolute inset-0">
        <div className="hero-flip absolute inset-0">
          <GradedPhoto src={heroPhoto} exposure={2.3} sizes="100vw" priority quality={70} position="50% 50%" className="hero-photo">
            {/* Energy light (screen) */}
            <div className="photo-layer hero-energy" />
          </GradedPhoto>
          <svg className="hero-wires absolute inset-0 z-[5] h-full w-full" viewBox="0 0 2400 1600" preserveAspectRatio="xMidYMid slice">
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {WIRES.map((d, i) => (
                <g key={i}>
                  <path d={d} pathLength={1000} className="wire-glow" />
                  <path d={d} pathLength={1000} className="wire-core" />
                  {i > 0 ? <path d={d} pathLength={1000} className="wire-packet" style={{ ["--packet-delay" as string]: `${-1.2 * i}s` }} /> : null}
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>
      {/* Placement scrim (not mirrored): text column left, bottom fade into the logos strip, top under the header. */}
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 z-[6]" />

      <div className="container-x relative z-10 pb-[56px] pt-[calc(var(--header-h)+80px)] lg:pb-[72px]">
        <div className="relative">
          <div className="max-w-[824px] pb-[56px] lg:pb-[72px]">
            {eyebrow ? (
              <p className="hero-capsule enter t-label" style={{ ["--i" as string]: 0 }}>
                <span aria-hidden="true" className="node node-sm node-ping" />
                <span>{eyebrow}</span>
              </p>
            ) : null}
            {heading ? <h1 className="t-display-xl cms-lines mt-[24px] text-[var(--text-1)]">{heading}</h1> : null}
            {subheading ? (
              <p className="t-lead enter mt-[28px] max-w-[520px] text-[var(--text-2)]" style={{ ["--i" as string]: 1 }}>
                {subheading}
              </p>
            ) : null}
            <div className="enter mt-[40px] flex flex-col gap-[12px] sm:flex-row" style={{ ["--i" as string]: 2 }}>
              {primaryCta?.label && primaryCta?.url ? (
                <ButtonLink href={primaryCta.url} variant="primary" size="lg">
                  {primaryCta.label}
                </ButtonLink>
              ) : null}
              {siteCta?.label && siteCta?.url ? (
                <ButtonLink href={siteCta.url} variant="glass" size="lg">
                  {siteCta.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>

          <AnswerCard />
        </div>

        {/* Instrument strip: CMS stats on one hairline (the start of the live line). */}
        <div className="hero-strip enter relative border-t border-[var(--line-2)]" style={{ ["--i" as string]: 3 }}>
          <span aria-hidden="true" className="packet-h" style={{ top: "-1px", ["--packet-dur" as string]: "6s", ["--packet-travel" as string]: "100vw" }} />
          {stats && stats.length > 0 ? (
            <dl className="grid grid-cols-1 sm:grid-cols-3 lg:w-[calc(100%*8/12)]">
              {stats.map((stat) => (
                <div
                  key={stat._key}
                  className="flex flex-col gap-[8px] border-b border-[var(--line-1)] py-[16px] sm:border-b-0 sm:py-0 sm:pr-[24px] sm:pt-[20px] [&:not(:first-child)]:sm:border-l [&:not(:first-child)]:sm:border-[var(--line-1)] [&:not(:first-child)]:sm:pl-[24px]"
                >
                  <dt className="t-micro order-2 text-[var(--text-3)]">{stat.label}</dt>
                  <dd className="t-num-m order-1 text-[var(--text-1)]">
                    {stat.value ? <CountUp value={stat.value} /> : null}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          <p className="fig-caption absolute bottom-full right-0 mb-[16px] hidden lg:block xl:hidden">FIG. 01 — Transmission corridor, night</p>
        </div>
      </div>
    </section>
  );
}

/** The cited answer — the product proven in one glance (fictional, illustrative data). */
function AnswerCard() {
  return (
    <div className="hero-card enter glass absolute bottom-0 right-0 hidden w-[368px] rounded-[12px] p-[20px] xl:block 2xl:w-[400px]" style={{ ["--i" as string]: 4 }}>
      <span aria-hidden="true" className="node absolute -bottom-[5px] -left-[5px]" />
      <div className="flex items-center justify-between">
        <p className="t-micro text-[var(--text-2)]">Ask · Portfolio</p>
        <span className="chip chip-current">Cited</span>
      </div>
      <p className="hero-card-line mt-[14px] text-[14px] font-medium leading-[20px] text-[var(--text-1)]" style={{ ["--l" as string]: 0 }}>
        Is buyer-directed curtailment compensated after Year 3?
      </p>
      <p className="hero-card-line t-body-s mt-[8px] text-[var(--text-2)]" style={{ ["--l" as string]: 1 }}>
        Yes — up to 500 MWh per contract year at the PPA price. Curtailment beyond the cap is uncompensated.
      </p>
      <p className="hero-card-line mt-[12px] font-mono text-[12px] leading-[16px] text-[var(--current)]" style={{ ["--l" as string]: 2 }}>
        Sunridge PPA § 8.4(b) · <span className="whitespace-nowrap">p. 31 →</span>
      </p>
      <div className="mt-[14px] flex items-center justify-between border-t border-[var(--line-2)] pt-[12px]">
        <p className="t-micro text-[var(--text-2)]">Answered from 3 agreements</p>
        <p className="fig-caption">FIG. 01</p>
      </div>
    </div>
  );
}
