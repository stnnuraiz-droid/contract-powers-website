import heroPhoto from "@/assets/photos/hero-renewable-golden-hour.jpg";
import { ButtonLink } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { SparkIcon } from "@/components/ui/icons";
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
        </div>
      </div>
    </section>
  );
}

/**
 * The product in one glance (fictional, illustrative data): a simple chat — the
 * user's question, ContractPower's answer, and the clause it came from.
 */
function AnswerCard() {
  return (
    <div className="hero-chat enter absolute bottom-0 right-0 hidden w-[372px] xl:block 2xl:w-[404px]" style={{ ["--i" as string]: 4 }}>
      <div className="hero-chat-head">
        <span className="hero-chat-avatar" aria-hidden="true">
          <SparkIcon />
        </span>
        <span className="hero-chat-name">ContractPower AI</span>
        <span className="hero-chat-live">
          <span className="node node-sm" aria-hidden="true" /> Online
        </span>
      </div>

      <p className="hero-chat-q hero-card-line" style={{ ["--l" as string]: 0 }}>
        Is curtailment compensated after Year&nbsp;3?
      </p>

      <div className="hero-chat-a hero-card-line" style={{ ["--l" as string]: 1 }}>
        <p>
          Yes — up to <strong>500 MWh</strong> a year at the PPA price. Anything beyond that cap isn&apos;t compensated.
        </p>
        <span className="hero-chat-cite">
          <DocIcon />
          Sunridge PPA · § 8.4(b) · p. 31
        </span>
      </div>
    </div>
  );
}

function DocIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11.5 2.75H5.75a1.5 1.5 0 0 0-1.5 1.5v11.5a1.5 1.5 0 0 0 1.5 1.5h8.5a1.5 1.5 0 0 0 1.5-1.5V7l-4.25-4.25Z" />
      <path d="M11.5 2.75V7h4.25M7.5 11h5M7.5 14h3.5" />
    </svg>
  );
}
