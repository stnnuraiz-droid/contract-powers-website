import { AmendmentIcon, ClauseSenseIcon, ExecutiveIcon, TrackerIcon } from "@/components/ui/feature-icons";
import { AgentsIcon, ArrowIcon, DueDiligenceIcon, FileManagerIcon, PowerRegIcon, RiskMatrixIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";
import { opensNewTab } from "@/lib/utils/site-links";
import type { FeaturePreview, FeatureTourExtra, FeatureTourItem } from "@/types/sections";

type IconKey = FeaturePreview | NonNullable<FeatureTourExtra["icon"]>;

const ICONS: Record<IconKey, React.ComponentType<{ className?: string }>> = {
  clauseSense: ClauseSenseIcon,
  tracker: TrackerIcon,
  fileManager: FileManagerIcon,
  diligence: DueDiligenceIcon,
  powerReg: PowerRegIcon,
  agents: AgentsIcon,
  executive: ExecutiveIcon,
  riskMatrix: RiskMatrixIcon,
  amendments: AmendmentIcon,
};

/** Anchor id of a chapter (the CMS key, so links survive reordering). */
export const chapterId = (feature: Pick<FeatureTourItem, "_key">) => `feature-${feature._key}`;

interface CardProps {
  icon?: IconKey;
  label: string;
  title?: string;
  summary?: string;
  tags?: string[];
  href?: string;
  more?: string;
  tone?: "new" | "roadmap";
}

function Card({ icon, label, title, summary, tags, href, more, tone }: CardProps) {
  const Icon = icon ? ICONS[icon] : undefined;
  const body = (
    <>
      <span className="ft-card-top">
        <span className="icon-tile">{Icon ? <Icon /> : null}</span>
        <span className={cn("ft-card-label", tone && `is-${tone}`)}>{label}</span>
      </span>
      {title ? <span className="t-title-m ft-card-title">{title}</span> : null}
      {summary ? <span className="t-body-s ft-card-summary">{summary}</span> : null}
      {tags && tags.length > 0 ? (
        <span className="ft-card-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </span>
      ) : null}
      {href && more ? (
        <span className="ft-card-more">
          {more}
          <ArrowIcon />
        </span>
      ) : null}
    </>
  );
  return (
    <li className={cn("ft-card", tone && `ft-card-${tone}`)} data-reveal>
      {href ? (
        <a href={href} className="ft-card-in" {...(opensNewTab(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {body}
          {opensNewTab(href) ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </a>
      ) : (
        <div className="ft-card-in">{body}</div>
      )}
    </li>
  );
}

/**
 * The overview: one card per chapter (linking to it) plus the extra cards: a
 * new module first, roadmap items last. Fills a 3-column grid at 9 cards.
 */
export function TourIndex({ features, extras, moreLabel }: { features: FeatureTourItem[]; extras: FeatureTourExtra[]; moreLabel?: string }) {
  const extraCard = (extra: FeatureTourExtra) => (
    <Card
      key={extra._key}
      icon={extra.icon}
      label={extra.badge ?? ""}
      title={extra.title}
      summary={extra.summary}
      tags={extra.tags}
      href={extra.link?.url}
      more={extra.link?.label}
      tone={extra.tone}
    />
  );
  return (
    <ul className="ft-index" role="list">
      {extras.filter((e) => e.tone !== "roadmap").map(extraCard)}
      {features.map((feature, index) => (
        <Card
          key={feature._key}
          icon={feature.preview}
          label={String(index + 1).padStart(2, "0")}
          title={feature.navLabel ?? feature.title}
          summary={feature.summary}
          tags={feature.tags}
          href={`#${chapterId(feature)}`}
          more={moreLabel}
        />
      ))}
      {extras.filter((e) => e.tone === "roadmap").map(extraCard)}
    </ul>
  );
}
