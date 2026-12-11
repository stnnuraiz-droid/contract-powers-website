import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";
import type { CardsSection } from "@/types/sections";

interface CardsSectionProps {
  section: CardsSection;
  number?: number;
}

/** Profile cards: badge, title, key facts, paragraph and labelled notes (two columns from 1024 px). */
export function CardsSectionComponent({ section, number }: CardsSectionProps) {
  const cards = (section.cards ?? []).filter((card) => card.title);
  const headingId = `${section._key}-heading`;

  return (
    <section id={section._key} aria-labelledby={headingId} className="spine cds section-y">
      <div className="container-x">
        <div className="cds-head" data-reveal>
          <SectionLabel number={number} text={section.eyebrow} />
          {section.heading ? (
            <h2 id={headingId} className="t-display-m cms-lines mt-[24px] text-[var(--text-1)]">
              {section.heading}
            </h2>
          ) : null}
          {section.intro ? <p className="t-body mt-[16px] text-[var(--text-2)]">{section.intro}</p> : null}
        </div>

        {cards.length > 0 ? (
          <ul className="cds-grid" role="list">
            {cards.map((card) => (
              <li key={card._key} className={cn("cds-card", card.highlight && "is-hl")} data-reveal>
                {card.badge ? <span className="cds-badge">{card.badge}</span> : null}
                <h3 className="t-title-l cds-title">{card.title}</h3>
                {card.facts?.length ? (
                  <dl className="cds-facts">
                    {card.facts.map((fact) => (
                      <div key={fact._key} className="cds-fact">
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {card.body ? <p className="t-body-s cds-body">{card.body}</p> : null}
                {card.notes?.length ? (
                  <dl className="cds-notes">
                    {card.notes.map((note) => (
                      <div key={note._key} className="cds-note">
                        <dt>{note.label}</dt>
                        <dd>{note.text}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
