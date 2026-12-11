import type { PricingAddOn } from "@/types/sections";

interface PricingAddOnsProps {
  label?: string;
  items: PricingAddOn[];
}

/**
 * The old site's "Optional add-ons" (2026-12-10): one row under the plans, each add-on with its
 * price on the right. Read only by the new site (pricingSection.addOns).
 */
export function PricingAddOns({ label, items }: PricingAddOnsProps) {
  return (
    <div className="price-addons" data-reveal>
      {label ? <h3 className="t-label price-addons-label text-[var(--text-2)]">{label}</h3> : null}
      <ul className="price-addons-list">
        {items.map((item) => (
          <li key={item._key} className="price-addon">
            <div className="min-w-0">
              <p className="price-addon-title text-[var(--text-1)]">{item.title}</p>
              {item.description ? <p className="t-body-s mt-[4px] text-[var(--text-2)]">{item.description}</p> : null}
            </div>
            {item.price ? (
              <p className="price-addon-price">
                <span className="t-num-m text-[var(--text-1)]">{item.price}</span>
                {item.unit ? <span className="t-caption text-[var(--text-3)]">{item.unit}</span> : null}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
