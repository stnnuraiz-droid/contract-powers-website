import { ButtonLink } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";
import type { PricingPlan, PricingSection } from "@/types/sections";

interface PricingSectionProps {
  section: PricingSection;
  number?: number;
}

const METER_SEGMENTS = 10;

/** Binds the last two words with a no-break space so a line never ends on an orphan ("REST API", "Q&A"). */
function keepTail(text: string) {
  return text.replace(/\s+(\S+)\s*$/, " $1");
}

/** 3 / 6 / 10 of 10 segments for the three-plan ladder; proportional for any other count. */
function litSegments(index: number, count: number) {
  if (count === 3) return [3, 6, 10][index];
  return Math.max(1, Math.round((METER_SEGMENTS * (index + 1)) / count));
}

function CapacityMeter({ lit, tier, tiers }: { lit: number; tier: number; tiers: number }) {
  return (
    <div className="price-capacity">
      <p className="t-micro text-[var(--text-3)]">Capacity</p>
      <div className="price-meter" role="img" aria-label={`Capacity: tier ${tier} of ${tiers}`}>
        {Array.from({ length: METER_SEGMENTS }, (_, i) => (
          <span key={i} className={cn("price-seg", i < lit && "is-lit")} style={{ ["--i" as string]: i }} />
        ))}
      </div>
    </div>
  );
}

function PlanCell({ plan, index, count }: { plan: PricingPlan; index: number; count: number }) {
  const highlighted = Boolean(plan.highlighted);
  return (
    <article
      className={cn("price-cell", highlighted && "is-hl", index === 0 && "is-first", index === count - 1 && "is-last")}
      aria-label={plan.name}
    >
      <div className="price-name-row">
        <h3 className="t-title-m price-name text-[var(--text-1)]">{plan.name}</h3>
        {highlighted ? (
          <span className="chip chip-current">
            <span aria-hidden="true" className="node node-sm" />
            Most popular
          </span>
        ) : null}
      </div>

      {plan.price ? <p className="t-num-l price-amount text-[var(--text-1)]">{plan.price}</p> : null}
      {plan.period ? <p className="t-body-s price-period text-[var(--text-3)]">{plan.period}</p> : null}

      <CapacityMeter lit={litSegments(index, count)} tier={index + 1} tiers={count} />

      {plan.limits && plan.limits.length > 0 ? (
        <ul className="price-limits">
          {plan.limits.map((limit, i) => (
            <li key={i}>
              <span aria-hidden="true" className="price-dot" />
              {limit}
            </li>
          ))}
        </ul>
      ) : null}

      <hr className="price-rule" />

      {plan.features && plan.features.length > 0 ? (
        <ul className="price-features">
          {plan.features.map((feature, i) => (
            <li key={i}>
              <CheckIcon className="price-check" />
              <span>{keepTail(feature)}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {plan.cta?.label && plan.cta?.url ? (
        <div className="price-cta">
          <ButtonLink href={plan.cta.url} variant={highlighted ? "primary" : "secondary"} size="lg" className="w-full">
            {plan.cta.label}
          </ButtonLink>
        </div>
      ) : null}
    </article>
  );
}

/**
 * §07 Pricing (design-spec §5.10): one joined container, the highlighted plan
 * raised out of it with an energized top edge. Name rows, price baselines and
 * CTAs share the same y in every cell.
 */
export function PricingSectionComponent({ section, number }: PricingSectionProps) {
  const plans = (section.plans ?? []).filter((plan) => plan.name);
  const facts = section.footnote
    ?.split(" · ")
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="spine price section-y">
      <div aria-hidden="true" className="col-guides" />
      <div className="container-x relative">
        <div className="price-head grid-12">
          <div className="price-head-left">
            <SectionLabel number={number} text="PRICING" />
            {section.heading ? (
              <h2 id="pricing-heading" className="t-display-l cms-lines mt-[24px] text-[var(--text-1)]" data-reveal>
                {section.heading}
              </h2>
            ) : null}
          </div>
          {section.intro ? (
            <p className="t-lead price-intro text-[var(--text-2)]" data-reveal>
              {section.intro}
            </p>
          ) : null}
        </div>

        {plans.length > 0 ? (
          <div className="price-grid" style={{ ["--n" as string]: plans.length }} data-reveal>
            {plans.map((plan, i) => (
              <PlanCell key={plan._key} plan={plan} index={i} count={plans.length} />
            ))}
          </div>
        ) : null}

        {facts && facts.length > 0 ? (
          <ul className="price-foot t-label" role="list">
            {facts.map((fact, i) => (
              <li key={i}>
                {i > 0 ? <span aria-hidden="true" className="price-foot-node" /> : null}
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
