import { CheckIcon, ChevronDownIcon } from "@/components/ui/icons";
import type { PlanComparisonSection } from "@/types/sections";

interface PlanComparisonSectionProps {
  section: PlanComparisonSection;
}

function Cell({ value, plan }: { value?: string; plan: string }) {
  const v = value?.trim() ?? "";
  if (v.toLowerCase() === "yes") {
    return (
      <span className="pc-yes">
        <CheckIcon />
        <span className="sr-only">Included in {plan}</span>
      </span>
    );
  }
  if (v === "" || v.toLowerCase() === "no") {
    return (
      <span className="pc-no">
        <span aria-hidden="true">–</span>
        <span className="sr-only">Not in {plan}</span>
      </span>
    );
  }
  return <span className="pc-text tabular">{v}</span>;
}

/**
 * Feature-by-plan table, attached under the pricing plans as a closed
 * disclosure (native <details>, keyboard and screen-reader friendly).
 */
export function PlanComparisonSectionComponent({ section }: PlanComparisonSectionProps) {
  const plans = (section.plans ?? []).filter(Boolean);
  const groups = (section.groups ?? []).filter((group) => group.title && group.rows?.length);
  if (plans.length === 0 || groups.length === 0) return null;

  return (
    <section id="compare-plans" aria-label={section.heading ?? "Compare plans"} className="pc">
      <div className="container-x">
        <details className="pc-details">
          <summary className="pc-summary">
            <span>{section.heading}</span>
            <ChevronDownIcon className="pc-chevron" />
          </summary>
          <div className="pc-body">
            <table className="pc-table">
              <caption className="sr-only">{section.heading}</caption>
              <thead>
                <tr>
                  <th scope="col" className="pc-feature-h">
                    <span className="sr-only">Feature</span>
                  </th>
                  {plans.map((plan) => (
                    <th key={plan} scope="col" className="pc-plan">
                      {plan}
                    </th>
                  ))}
                </tr>
              </thead>
              {groups.map((group) => (
                <tbody key={group._key}>
                  <tr className="pc-group">
                    <th scope="colgroup" colSpan={plans.length + 1}>
                      {group.title}
                    </th>
                  </tr>
                  {(group.rows ?? []).map((row) => (
                    <tr key={row._key}>
                      <th scope="row" className="pc-feature">
                        {row.feature}
                      </th>
                      {plans.map((plan, i) => (
                        <td key={plan}>
                          <Cell value={row.values?.[i]} plan={plan} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
