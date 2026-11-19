"use client";

import { useId, useState } from "react";

import { PlusMinusIcon } from "@/components/ui/icons";
import type { FaqItem } from "@/types/sections";

interface FaqAccordionProps {
  items: FaqItem[];
}

/**
 * CP02 / FAQ Row list (Figma 34:110). One row open at a time, the first
 * open by default (as designed). WAI-ARIA accordion: each question is a
 * button with aria-expanded controlling its answer region.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openKey, setOpenKey] = useState<string | null>(items[0]?._key ?? null);
  const baseId = useId();

  return (
    <ul className="flex w-full flex-col gap-[var(--space-3)]">
      {items.map((item) => {
        const open = openKey === item._key;
        const buttonId = `${baseId}-${item._key}-q`;
        const panelId = `${baseId}-${item._key}-a`;
        return (
          <li key={item._key} className="border border-[var(--color-border)]">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenKey(open ? null : item._key)}
                className="flex w-full cursor-pointer items-center gap-[var(--space-6)] p-[var(--space-6)] text-left text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground)] transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <span className="flex-1">{item.question}</span>
                <PlusMinusIcon open={open} className="shrink-0" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
              className="-mt-[8px] px-[var(--space-6)] pb-[var(--space-6)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]"
            >
              {item.answer}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
