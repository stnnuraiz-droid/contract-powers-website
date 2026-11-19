import { cn } from "@/lib/utils/cn";

interface SectionLabelProps {
  /** Section number from the renderer (1-based); omitted for un-numbered sections. */
  number?: number;
  /** CMS eyebrow (or a code fallback). */
  text?: string;
  className?: string;
}

/**
 * `[node]──tap──  § 02  ·  PLATFORM` (design-spec §4). At ≥1280 the node sits
 * on the page spine and the tap reaches across to the label; below that the
 * node and a 16px tap sit inline before the number.
 */
export function SectionLabel({ number, text, className }: SectionLabelProps) {
  return (
    <p className={cn("section-label t-label", className)}>
      <span aria-hidden="true" className="node section-label-node" />
      <span aria-hidden="true" className="section-label-tap" />
      {number ? <span className="section-label-num">§ {String(number).padStart(2, "0")}</span> : null}
      {number && text ? (
        <span aria-hidden="true" className="section-label-sep">
          ·
        </span>
      ) : null}
      {text ? <span className="section-label-text">{text}</span> : null}
    </p>
  );
}
