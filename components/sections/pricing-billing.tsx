"use client";

import { useId, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface PricingBillingLabels {
  monthly: string;
  annual: string;
  save?: string;
}

interface PricingBillingProps {
  labels: PricingBillingLabels;
  children: React.ReactNode;
}

/**
 * The old site's Monthly / Annual switch (2026-12-09), in our tokens. Annual is on first, which is
 * what the server renders, so the page reads right before (or without) JavaScript. The plans render
 * both prices on the server; `data-billing` shows one of them (CSS), so only this switch ships to
 * the browser. The switch is a real button: its name is the Annual label and the saving badge.
 */
export function PricingBilling({ labels, children }: PricingBillingProps) {
  const [annual, setAnnual] = useState(true);
  const annualId = useId();
  const saveId = useId();

  return (
    <>
      <div className="price-switch">
        <span className={cn("t-body-s price-switch-label", !annual && "is-on")} aria-hidden="true">
          {labels.monthly}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-labelledby={labels.save ? `${annualId} ${saveId}` : annualId}
          className="price-switch-track"
          onClick={() => setAnnual((value) => !value)}
        >
          <span aria-hidden="true" className="price-switch-knob" />
        </button>
        <span id={annualId} className={cn("t-body-s price-switch-label", annual && "is-on")}>
          {labels.annual}
        </span>
        {labels.save ? (
          <span id={saveId} className="chip chip-current price-switch-save">
            {labels.save}
          </span>
        ) : null}
      </div>
      <div className="price-billing" data-billing={annual ? "annual" : "monthly"}>
        {children}
      </div>
    </>
  );
}
