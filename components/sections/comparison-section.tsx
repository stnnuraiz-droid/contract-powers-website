import { CheckIcon, CloseIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";
import type { ComparisonSection, ComparisonValue } from "@/types/sections";

interface ComparisonSectionProps {
  section: ComparisonSection;
  number?: number;
}

const SR_LABEL: Record<ComparisonValue, string> = { yes: "Yes", no: "No", partial: "Partial", manual: "Manual" };

function Mark({ value }: { value?: ComparisonValue }) {
  if (!value) return <span className="sr-only">Not stated</span>;
  if (value === "yes" || value === "no") {
    const Icon = value === "yes" ? CheckIcon : CloseIcon;
    return (
      <span className={cn("cmp-mark", `cmp-mark-${value}`)}>
        <Icon />
        <span className="sr-only">{SR_LABEL[value]}</span>
      </span>
    );
  }
  return <span className="cmp-pill">{SR_LABEL[value]}</span>;
}

/**
 * "Why ContractPower": capabilities against generic legal AI and manual
 * review. A real table; our column is raised. Below 640 px each row
 * becomes a card with labelled values (data-label).
 */
export function ComparisonSectionComponent({ section, number }: ComparisonSectionProps) {
  const rows = (section.rows ?? []).filter((row) => row.capability);
  const ours = section.oursLabel ?? "ContractPower";
  const generic = section.genericLabel ?? "Generic legal AI";
  const manual = section.manualLabel ?? "Manual review";

  return (
    <section id="why" aria-labelledby="why-heading" className="spine cmp section-y">
      <div className="container-x">
        <div className="section-head-center" data-reveal>
          <SectionLabel number={number} text={section.eyebrow} />
          {section.heading ? (
            <h2 id="why-heading" className="t-display-l cms-lines mt-[24px] text-[var(--text-1)]">
              {section.heading}
            </h2>
          ) : null}
          {section.intro ? <p className="t-lead mt-[20px] text-[var(--text-2)]">{section.intro}</p> : null}
        </div>

        {rows.length > 0 ? (
          <div className="cmp-wrap" data-reveal>
            <table className="cmp-table">
              <caption className="sr-only">
                {ours} compared with {generic} and {manual}
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="cmp-cap-h">
                    Capability
                  </th>
                  <th scope="col" className="cmp-ours">
                    <span className="cmp-ours-name">{ours}</span>
                  </th>
                  <th scope="col">{generic}</th>
                  <th scope="col">{manual}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row._key}>
                    <th scope="row" className="cmp-cap">
                      {row.capability}
                    </th>
                    <td className="cmp-ours" data-label={ours}>
                      <Mark value={row.ours} />
                    </td>
                    <td data-label={generic}>
                      <Mark value={row.generic} />
                    </td>
                    <td data-label={manual}>
                      <Mark value={row.manual} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </section>
  );
}
