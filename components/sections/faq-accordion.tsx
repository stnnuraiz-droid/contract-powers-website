import { PlusIcon } from "@/components/ui/icons";
import type { FaqItem } from "@/types/sections";

interface FaqAccordionProps {
  items: FaqItem[];
}

/**
 * FAQ list (design-spec §5.11). Native `<details name="faq">`: the shared name
 * makes it an exclusive accordion with no JavaScript, and the browser handles
 * keyboard, find-in-page and expanded-by-default for the first question. Pure
 * markup, so it stays a Server Component; the height animation is CSS-only.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="faq-list" data-reveal>
      {items.map((item, i) => (
        <details key={item._key} name="faq" className="faq-item" open={i === 0}>
          <summary className="faq-summary">
            <span className="faq-index">
              <span aria-hidden="true" className="num-badge num-badge-soft faq-num">
                {String(i + 1).padStart(2, "0")}
              </span>
            </span>
            <span className="t-title-m faq-question">{item.question}</span>
            <span aria-hidden="true" className="faq-toggle">
              <PlusIcon />
            </span>
          </summary>
          <div className="faq-answer t-body">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
