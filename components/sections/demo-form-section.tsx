import demoPhoto from "@/assets/photos/towers-sunset.jpg";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { SectionLabel } from "@/components/ui/section-label";
import { DEMO_BOOKING_URL } from "@/constants/site-links";
import type { DemoFormSection } from "@/types/sections";

import { DemoRequestForm } from "./demo-request-form";

interface DemoFormSectionProps {
  section: DemoFormSection;
  number?: number;
}

/**
 * §09 Demo (design-spec §5.12): a two-panel frame, graded photograph with the
 * pitch on the left and the free audit form on the right (the old site's
 * /free-audit questions; demos are booked in HubSpot, linked under the form).
 * Anchors #demo and #audit land here. The section label sits above the frame
 * so its node can stay on the page spine.
 */
export function DemoFormSectionComponent({ section, number }: DemoFormSectionProps) {
  return (
    <section id="demo" aria-labelledby="demo-heading" className="spine demo section-y">
      {/* Target of the "free obligation audit" links on the same page. */}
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
                projectLabel: section.projectLabel ?? "Project name",
                projectPlaceholder: section.projectPlaceholder ?? "e.g. Cedar Ridge Wind",
                contractTypesLabel: section.contractTypesLabel ?? "Contract types you'll send",
                trackingLabel: section.trackingLabel ?? "How do you track obligations today?",
                trackingPlaceholder: section.trackingPlaceholder ?? "Choose one",
                notesLabel: section.notesLabel ?? "Anything we should know",
                notesPlaceholder: section.notesPlaceholder ?? "Optional",
                // The shared submitLabel and successMessage still say "demo" for the live site.
                submitLabel: section.auditSubmitLabel ?? "Claim your free audit",
                successMessage: section.auditSuccessMessage ?? "Thanks. We'll email you an NDA and an upload link within one business day.",
                demoLink: { label: section.demoLinkLabel ?? "Prefer a live demo first? Book a demo", url: DEMO_BOOKING_URL },
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
