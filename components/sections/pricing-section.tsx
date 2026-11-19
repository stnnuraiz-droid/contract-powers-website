import { PillButton } from "@/components/ui/pill-button";
import { cn } from "@/lib/utils/cn";
import type { PricingPlan, PricingSection } from "@/types/sections";

interface PricingSectionProps {
  section: PricingSection;
}

function PlanList({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className="text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground)]">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

/** CP02 / Pricing Card (Figma 38:157). Highlighted = lighter fill + teal border. */
function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <article
      className={cn(
        "flex flex-col gap-[var(--space-6)] border p-[var(--space-8)]",
        plan.highlighted
          ? "border-[var(--color-accent)] bg-[var(--color-surface)]"
          : "border-[var(--color-border)] bg-[var(--color-background)]",
      )}
    >
      <h3 className="font-display text-[length:var(--text-plan-name)] uppercase leading-[var(--leading-plan-name)] text-[var(--color-foreground)]">
        {plan.name}
      </h3>
      {plan.price ? (
        <p className="font-display text-[length:var(--text-price)] leading-[var(--leading-price)] tracking-[var(--tracking-price)] text-[var(--color-foreground)]">
          {plan.price}
        </p>
      ) : null}
      {plan.period ? (
        <p className="text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground-muted)]">
          {plan.period}
        </p>
      ) : null}
      <div aria-hidden="true" className="h-px w-full bg-[var(--color-border)]" />
      <PlanList items={plan.limits} />
      <PlanList items={plan.features} />
      {plan.cta?.label && plan.cta?.url ? (
        <PillButton
          label={plan.cta.label}
          href={plan.cta.url}
          variant={plan.highlighted ? "contrast" : "primary"}
          className="mt-auto w-full justify-center"
        />
      ) : null}
    </article>
  );
}

/** 09 / Annual plan pricing (Figma 82:890). */
export function PricingSectionComponent({ section }: PricingSectionProps) {
  const plans = section.plans ?? [];

  return (
    <section id="pricing" className="bg-[var(--color-background)]">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[40px] px-[var(--site-gutter)] py-[72px] lg:py-[80px]">
        {section.heading ? (
          <h2 className="text-display-lg whitespace-pre-line text-[var(--color-foreground)]">{section.heading}</h2>
        ) : null}
        {section.intro ? (
          <p className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]">
            {section.intro}
          </p>
        ) : null}
        {plans.length > 0 ? (
          <div className="grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2 lg:grid-cols-3 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
            {plans.map((plan) => (
              <PricingCard key={plan._key} plan={plan} />
            ))}
          </div>
        ) : null}
        {section.footnote ? (
          <p className="font-eyebrow text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground-muted)]">
            {section.footnote}
          </p>
        ) : null}
      </div>
    </section>
  );
}
