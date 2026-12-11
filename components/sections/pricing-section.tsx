import { ButtonLink } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";
import { bookingUrl } from "@/lib/utils/site-links";
import type { PricingPlan, PricingSection } from "@/types/sections";

import { PricingAddOns } from "./pricing-add-ons";
import { PricingBilling } from "./pricing-billing";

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

/** Annual and Monthly values side by side; the billing switch shows one (CSS). One value when they match. */
function BillingValue({ annual, monthly }: { annual?: string; monthly?: string }) {
  if (!monthly || monthly === annual) return <>{annual}</>;
  return (
    <>
      <span className="price-annual">{annual}</span>
      <span className="price-monthly">{monthly}</span>
    </>
  );
}

function PlanCell({ plan, index, count }: { plan: PricingPlan; index: number; count: number }) {
  const highlighted = Boolean(plan.highlighted);
  // A plan with a monthly price shows its own note on Monthly; without one (Enterprise) the card stays the same.
  const monthlyPeriod = plan.monthlyPrice ? (plan.monthlyPeriod ?? plan.period) : undefined;
  // The old site's wording ("Get started"…) went to its #demo band, like ours: the CMS URL as is.
  // Without it, "Book a demo" keeps the HubSpot scheduler.
  const ctaLabel = plan.buttonLabel ?? plan.cta?.label;
  const ctaHref = plan.cta?.url ? (plan.buttonLabel ? plan.cta.url : bookingUrl(plan.cta.url)) : undefined;
  // The new site's wording (`featuresNew`, e.g. "SSO / SAML + advanced access controls") replaces the
  // features the live site shows; its extras (e.g. Enterprise onboarding) follow.
  const features = [...(plan.featuresNew ?? plan.features ?? []), ...(plan.moreFeatures ?? [])];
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

      {plan.price ? (
        <p className="t-num-l price-amount text-[var(--text-1)]">
          <BillingValue annual={plan.price} monthly={plan.monthlyPrice} />
        </p>
      ) : null}
      {plan.period ? (
        <p className="t-body-s price-period text-[var(--text-3)]">
          <BillingValue annual={plan.period} monthly={monthlyPeriod} />
        </p>
      ) : null}

      {plan.audience ? <p className="t-body-s price-audience text-[var(--text-2)]">{plan.audience}</p> : null}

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

      {features.length > 0 ? (
        <ul className="price-features">
          {features.map((feature, i) => (
            <li key={i}>
              <CheckIcon className="price-check" />
              <span>{keepTail(feature)}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {ctaLabel && ctaHref ? (
        <div className="price-cta">
          <ButtonLink href={ctaHref} variant={highlighted ? "primary" : "secondary"} size="lg" className="w-full">
            {ctaLabel}
          </ButtonLink>
        </div>
      ) : null}
    </article>
  );
}

function PlanGrid({ plans }: { plans: PricingPlan[] }) {
  return (
    <div className="price-grid" style={{ ["--n" as string]: plans.length }} data-reveal>
      {plans.map((plan, i) => (
        <PlanCell key={plan._key} plan={plan} index={i} count={plans.length} />
      ))}
    </div>
  );
}

/**
 * §07 Pricing (design-spec §5.10): one joined container, the highlighted plan
 * raised out of it with an energized top edge. Name rows, price baselines and
 * CTAs share the same y in every cell. When a plan has a monthly price, the
 * old site's Monthly / Annual switch sits above the plans (Annual first).
 */
export function PricingSectionComponent({ section, number }: PricingSectionProps) {
  const plans = (section.plans ?? []).filter((plan) => plan.name);
  // The new site's line (no seat fees for view-only users…); the live site keeps `intro`.
  const intro = section.lede || section.intro;
  const addOns = (section.addOns ?? []).filter((addOn) => addOn.title);
  const billing =
    section.monthlyLabel && section.annualLabel && plans.some((plan) => plan.monthlyPrice)
      ? { monthly: section.monthlyLabel, annual: section.annualLabel, save: section.saveLabel }
      : null;
  const facts = section.footnote
    ?.split(" · ")
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="spine price section-y">
      <div className="container-x relative">
        <div className="section-head-center price-head-c">
          <div>
            <SectionLabel number={number} text="PRICING" />
            {section.heading ? (
              <h2 id="pricing-heading" className="t-display-l cms-lines mt-[24px] text-[var(--text-1)]" data-reveal>
                {section.heading}
              </h2>
            ) : null}
          </div>
          {intro ? (
            <p className="t-lead mt-[20px] text-[var(--text-2)]" data-reveal>
              {intro}
            </p>
          ) : null}
        </div>

        {plans.length > 0 && billing ? (
          <PricingBilling labels={billing}>
            <PlanGrid plans={plans} />
          </PricingBilling>
        ) : plans.length > 0 ? (
          <PlanGrid plans={plans} />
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

        {addOns.length > 0 ? <PricingAddOns label={section.addOnsLabel} items={addOns} /> : null}
      </div>
    </section>
  );
}
