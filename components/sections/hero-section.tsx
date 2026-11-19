import heroPhoto from "@/assets/photos/hero-renewable-golden-hour.jpg";
import { ButtonLink } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { GradedPhoto } from "@/components/ui/graded-photo";
import type { HeroSection, SectionCta } from "@/types/sections";

interface HeroSectionProps {
  section: HeroSection;
  /** Site-wide demo CTA (settings), reused as the hero's second button. */
  siteCta?: SectionCta;
}

/**
 * Hero (design-spec §5.2, v2 imagery): a golden-hour renewable landscape — solar,
 * wind, battery storage and transmission in one frame — with a cited answer that
 * proves the product at a glance. The photo is the LCP element: opaque from the
 * first frame, never faded; only the supporting elements stagger in.
 */
export function HeroSectionComponent({ section, siteCta }: HeroSectionProps) {
  const { eyebrow, heading, subheading, primaryCta, stats } = section;

  return (
    <section className="hero relative isolate flex min-h-[clamp(720px,100svh,980px)] flex-col justify-end overflow-hidden bg-[var(--night-0)]">
      {/* Media: a golden-hour renewable landscape — solar, wind, battery storage and the grid in one frame. */}
      <div aria-hidden="true" className="hero-media absolute inset-0">
        <GradedPhoto src={heroPhoto} exposure={1} sizes="100vw" priority quality={80} position="62% 50%" className="hero-photo" />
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
