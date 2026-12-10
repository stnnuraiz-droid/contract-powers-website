import heroPhoto from "@/assets/photos/hero-renewable-golden-hour.jpg";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { SparkIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";
import type { HeroSection, SectionCta } from "@/types/sections";

interface HeroSectionProps {
  section: HeroSection;
  /** Site-wide demo CTA (settings), reused as the hero's second button. */
  siteCta?: SectionCta;
}

/**
 * Hero (v3): a golden-hour renewable landscape with a centred headline and side-by-side
 * pill buttons, and a single "dock" along the bottom that holds the proof points and a
 * live AI answer. Deliberately unlike the client's previous site (left-aligned copy +
 * product screenshot). The photo is the LCP element: opaque from the first frame.
 */
export function HeroSectionComponent({ section, siteCta }: HeroSectionProps) {
  const { eyebrow, heading, primaryCta, secondaryLink, stats } = section;
  // The new site's line (names the documents, promises citations); the live site keeps `subheading`.
  const subheading = section.lede || section.subheading;

  return (
    <section className="hero theme-island relative isolate flex min-h-[clamp(720px,100svh,980px)] flex-col overflow-hidden bg-[var(--night-0)]">
      <div aria-hidden="true" className="hero-media absolute inset-0">
        <GradedPhoto src={heroPhoto} exposure={1} sizes="100vw" priority quality={80} position="58% 62%" className="hero-photo" />
      </div>
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 z-[6]" />

      <div className="container-x relative z-10 flex flex-1 flex-col items-center pb-[32px] pt-[calc(var(--header-h)+72px)] text-center lg:pb-[40px] lg:pt-[calc(var(--header-h)+88px)]">
        {eyebrow ? (
          <p className="hero-capsule enter t-label" style={{ ["--i" as string]: 0 }}>
            <span aria-hidden="true" className="node node-sm node-ping" />
            <span>{eyebrow}</span>
          </p>
        ) : null}
        {heading ? <h1 className="t-display-xl cms-lines hero-title mt-[24px] text-[var(--text-1)]">{heading}</h1> : null}
        {subheading ? (
          <p className="t-lead enter mx-auto mt-[24px] max-w-[600px] text-[var(--text-2)]" style={{ ["--i" as string]: 1 }}>
            {subheading}
          </p>
        ) : null}
        <div
          className={cn(
            "enter mt-[36px] flex w-full flex-col items-stretch justify-center gap-[12px] sm:w-auto sm:flex-row sm:items-center",
            secondaryLink?.label && secondaryLink.url ? "mb-[20px]" : "mb-[48px]",
          )}
          style={{ ["--i" as string]: 2 }}
        >
          {primaryCta?.label && primaryCta?.url ? (
            <ButtonLink href={primaryCta.url} variant="primary" size="lg">
              {primaryCta.label}
            </ButtonLink>
          ) : null}
          {siteCta?.label && siteCta?.url ? (
            <ButtonLink href={siteCta.url} variant="glass" size="lg" arrow={false}>
              {siteCta.label}
            </ButtonLink>
          ) : null}
        </div>
        {secondaryLink?.label && secondaryLink.url ? (
          <TextLink href={secondaryLink.url} className="hero-audit-link enter mb-[40px]">
            {secondaryLink.label}
          </TextLink>
        ) : null}

        {/* Dock: proof points + a live AI answer in one bar along the bottom. */}
        <div className="hero-dock enter mt-auto w-full text-left" style={{ ["--i" as string]: 3 }}>
          {stats && stats.length > 0 ? (
            <dl className="hero-dock-stats">
              {stats.map((stat) => (
                <div key={stat._key} className="hero-dock-stat">
                  <dt className="t-micro text-[var(--text-3)]">{stat.label}</dt>
                  <dd className="t-num-m text-[var(--text-1)]">{stat.value ? <CountUp value={stat.value} /> : null}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <AnswerChat />
        </div>
      </div>
    </section>
  );
}

/**
 * The product in one glance (fictional, illustrative data): the user's question,
 * ContractPower's answer, and the clause it came from.
 */
function AnswerChat() {
  return (
    <div className="hero-dock-chat">
      <span className="hero-chat-avatar" aria-hidden="true">
        <SparkIcon />
      </span>
      <div className="min-w-0">
        <p className="hero-dock-q hero-card-line" style={{ ["--l" as string]: 0 }}>
          Is curtailment compensated after Year&nbsp;3?
        </p>
        <p className="hero-dock-a hero-card-line" style={{ ["--l" as string]: 1 }}>
          Yes. Up to <strong>500 MWh</strong> a year at the PPA price. Anything beyond that cap isn&apos;t compensated.
        </p>
        <span className="hero-chat-cite hero-card-line" style={{ ["--l" as string]: 2 }}>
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
