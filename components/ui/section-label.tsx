import { cn } from "@/lib/utils/cn";

interface SectionLabelProps {
  /** Section number from the renderer (1-based); omitted for un-numbered sections. */
  number?: number;
  /** CMS eyebrow (or a code fallback). */
  text?: string;
  className?: string;
}

/** Section label: `§ 02 · PLATFORM` — the section number and its eyebrow. */
export function SectionLabel({ number, text, className }: SectionLabelProps) {
  return (
    <p className={cn("section-label t-label", className)}>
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
