import turbinePhoto from "@/assets/photos/turbine-sunset.jpg";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { SectionLabel } from "@/components/ui/section-label";
import type { DemoFormSection } from "@/types/sections";

import { DemoRequestForm } from "./demo-request-form";

interface DemoFormSectionProps {
  section: DemoFormSection;
  number?: number;
}

/**
 * §09 Demo (design-spec §5.12): a two-panel frame, graded photograph with the
 * pitch on the left and the form on the right. Anchor #demo is the target of
 * every "Book a demo" CTA. The section label sits above the frame so its node
 * can stay on the page spine.
 */
export function DemoFormSectionComponent({ section, number }: DemoFormSectionProps) {
  return (
    <section id="demo" aria-labelledby="demo-heading" className="spine demo section-y">
      <div className="container-x">
        <SectionLabel number={number} text={section.eyebrow} />

        <div className="demo-panel">
          <div className="demo-visual">
            <GradedPhoto src={turbinePhoto} exposure={1.15} sizes="(min-width: 1024px) 624px, 100vw" position="50% 50%" />
            <div aria-hidden="true" className="demo-scrim" />
            <p className="demo-fig glass">
              <span aria-hidden="true" className="node node-sm" />
              <span className="fig-caption">FIG. 07 — Wind, dusk</span>
            </p>
            <div className="demo-copy">
              {section.heading ? (
                <h2 id="demo-heading" className="t-display-l cms-lines demo-h2 text-[var(--text-1)]">
                  {section.heading}
                </h2>
              ) : null}
              {section.intro ? <p className="t-lead demo-intro text-[var(--text-2)]">{section.intro}</p> : null}
            </div>
          </div>

          <div className="demo-formcol">
            <p className="t-micro text-[var(--text-3)]">Request a demo</p>
            <DemoRequestForm
              labels={{
                nameLabel: section.nameLabel ?? "Your name",
                namePlaceholder: section.namePlaceholder ?? "Full name",
                emailLabel: section.emailLabel ?? "Work email",
                emailPlaceholder: section.emailPlaceholder ?? "you@company.com",
                companyLabel: section.companyLabel ?? "Company",
                companyPlaceholder: section.companyPlaceholder ?? "Company name",
                submitLabel: section.submitLabel ?? "Request a demo",
                successMessage: section.successMessage ?? "Thanks — we have your request and will be in touch shortly.",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
