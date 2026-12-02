import demoPhoto from "@/assets/photos/towers-sunset.jpg";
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
      {/* Target of the "free obligation audit" links: the form preselects the audit on #audit. */}
      <span id="audit" aria-hidden="true" className="demo-anchor" />
      <div className="container-x">
        <SectionLabel number={number} text={section.eyebrow} />

        <div className="demo-panel">
          <div className="demo-visual theme-island">
            {/* Transmission towers at sunset: the towers and sky fill the upper frame, the copy sits on the dark lower half. */}
            <GradedPhoto src={demoPhoto} exposure={1} sizes="(min-width: 1024px) 624px, 100vw" position="50% 40%" />
            <div aria-hidden="true" className="demo-scrim" />
            <p className="demo-fig fig-caption">FIG. 07 · Transmission, sunset</p>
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
            <DemoRequestForm
              labels={{
                nameLabel: section.nameLabel ?? "Your name",
                namePlaceholder: section.namePlaceholder ?? "Full name",
                emailLabel: section.emailLabel ?? "Work email",
                emailPlaceholder: section.emailPlaceholder ?? "you@company.com",
                companyLabel: section.companyLabel ?? "Company",
                companyPlaceholder: section.companyPlaceholder ?? "Company name",
                submitLabel: section.submitLabel ?? "Request a demo",
                successMessage: section.successMessage ?? "Thanks, we have your request and will be in touch shortly.",
                defaultInterest: section.defaultInterest,
                interestLabel: section.interestLabel,
                demoOption: section.demoOption,
                auditOption: section.auditOption,
                auditNote: section.auditNote,
                auditSubmitLabel: section.auditSubmitLabel,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
