import featurePhoto from "@/assets/photos/offshore-technicians.jpg";
import solarPhoto from "@/assets/photos/solar-aerial.jpg";
import windPhoto from "@/assets/photos/turbine-sunset.jpg";
import { TextLink } from "@/components/ui/button";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { SectionLabel } from "@/components/ui/section-label";
import type { AboutCollageSection } from "@/types/sections";

interface AboutCollageSectionProps {
  section: AboutCollageSection;
  number?: number;
}

/** Decorative micro-copy is code-owned (design-spec §8). */
const AGREEMENT_TYPES = ["PPA", "LGIA", "O&M", "BESS", "ISO tariffs"];

const TILES = [
  {
    key: "feature",
    src: featurePhoto,
    alt: "Technicians inspecting cable terminations on an offshore wind turbine platform",
    exposure: 1,
    position: "45% 50%",
    sizes: "(min-width: 1280px) 372px, (min-width: 1024px) 280px, (min-width: 768px) 428px, 100vw",
    type: "O&M",
    ext: "Offshore",
  },
  {
    key: "solar",
    src: solarPhoto,
    alt: "Aerial view of a utility-scale solar farm in a valley",
    exposure: 1,
    position: "60% 60%",
    sizes: "(min-width: 1280px) 216px, (min-width: 1024px) 170px, (min-width: 768px) 252px, 50vw",
    type: "Solar",
    ext: "Utility-scale",
  },
  {
    key: "wind",
    src: windPhoto,
    alt: "Wind turbines on a ridgeline at dusk",
    exposure: 1.05,
    position: "52% 60%",
    sizes: "(min-width: 1280px) 216px, (min-width: 1024px) 170px, (min-width: 768px) 252px, 50vw",
    type: "Wind",
    ext: "Onshore",
  },
] as const;

/**
 * §01 About (design-spec §5.4): copy column beside a three-tile collage of one
 * graded photo set, captioned like plates in a technical report. Photos stay in
 * code until launch; the CMS image fields are intentionally not rendered.
 */
export function AboutCollageSectionComponent({ section, number }: AboutCollageSectionProps) {
  const { eyebrow, heading, paragraphs, cta, collageCaption } = section;
  const [lead, ...rest] = paragraphs ?? [];

  return (
    <section id="about" className="ab spine">
      <div className="container-x section-y">
        <div className="grid-12 ab-grid-12">
          <div className="ab-text">
            <SectionLabel number={number} text={eyebrow} />
            {heading ? (
              <h2 className="t-display-l cms-lines ab-h2" data-reveal>
                {heading}
              </h2>
            ) : null}
            {lead ? (
              <div className="ab-copy" data-reveal>
                <p className="t-lead ab-lead">{lead}</p>
                {rest.map((paragraph, index) => (
                  <p key={index} className="t-body ab-para">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : null}
            <ul className="ab-chips" aria-label="Agreement types covered" data-reveal>
              {AGREEMENT_TYPES.map((type) => (
                <li key={type} className="chip">
                  {type}
                </li>
              ))}
            </ul>
            {cta?.label && cta?.url ? (
              <div className="ab-cta" data-reveal>
                <TextLink href={cta.url}>{cta.label}</TextLink>
              </div>
            ) : null}
          </div>

          <figure className="ab-collage">
            <div className="ab-tiles">
              {TILES.map((tile, index) => (
                <div key={tile.key} className={`ab-tile ab-tile-${tile.key}`} style={{ ["--i" as string]: index }}>
                  <GradedPhoto
                    src={tile.src}
                    alt={tile.alt}
                    exposure={tile.exposure}
                    position={tile.position}
                    sizes={tile.sizes}
                    className={`ab-photo ab-photo-${tile.key}`}
                  >
                    {tile.key === "feature" ? <div aria-hidden="true" className="photo-layer ab-feature-scrim" /> : null}
                  </GradedPhoto>
                  <p className="ab-tag t-micro">
                    <span aria-hidden="true" className="ab-tag-dot" />
                    <span>{tile.type}</span>
                    <span className="ab-tag-ext">
                      <span aria-hidden="true"> · </span>
                      {tile.ext}
                    </span>
                  </p>
                </div>
              ))}
            </div>
            <figcaption className="ab-fig fig-caption">
              <span>{collageCaption}</span>
              <span>FIG. 02–04</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
