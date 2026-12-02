import { SectionLabel } from "@/components/ui/section-label";
import type { ValuesSection } from "@/types/sections";

interface ValuesSectionProps {
  section: ValuesSection;
  number?: number;
}

/** Company principles: four statements in a quiet grid (joins the story sheet when placed after it). */
export function ValuesSectionComponent({ section, number }: ValuesSectionProps) {
  const values = (section.values ?? []).filter((v) => v.title);
  const headingId = `${section._key}-heading`;

  return (
    <section id={section._key} aria-labelledby={headingId} className="spine vl sheet section-y">
      <div className="container-x">
        <div className="vl-head" data-reveal>
          <SectionLabel number={number} text={section.eyebrow} />
          {section.heading ? (
            <h2 id={headingId} className="t-display-m cms-lines vl-title">
              {section.heading}
            </h2>
          ) : null}
        </div>
        {values.length > 0 ? (
          <ul className="vl-grid" role="list" style={{ ["--cols" as string]: Math.min(values.length, 4) }}>
            {values.map((value, index) => (
              <li key={value._key} className="vl-item" data-reveal>
                <span aria-hidden="true" className="num-badge num-badge-soft">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="t-title-m vl-item-title">{value.title}</h3>
                {value.description ? <p className="t-body-s vl-item-desc">{value.description}</p> : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
