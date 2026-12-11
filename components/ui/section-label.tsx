import { cn } from "@/lib/utils/cn";

interface SectionLabelProps {
  /** Section number from the renderer (1-based); omitted for un-numbered sections. */
  number?: number;
  /** CMS eyebrow (or a code fallback). */
  text?: string;
  className?: string;
}

/** Acronyms kept upper-case when an all-caps CMS eyebrow is turned into sentence case. */
const ACRONYMS = new Set(["ai", "faq", "m&a", "ppa", "ppas", "iso", "soc", "o&m", "bess", "lgia", "us", "sso", "saml", "api", "epc", "ntp", "cod", "rto"]);

/** Names with fixed casing, kept as written. */
const PROPER_NAMES = new Map([["contractpower", "ContractPower"]]);

/** "PURPOSE-BUILT FOR ENERGY." → "Purpose-built for energy" (friendlier than shouty caps). */
export function toSentenceCase(value: string) {
  const words = value.trim().replace(/\.$/, "").toLowerCase().split(/\s+/);
  return words
    .map((word, index) => {
      if (ACRONYMS.has(word)) return word.toUpperCase();
      const name = PROPER_NAMES.get(word);
      if (name) return name;
      return index === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word;
    })
    .join(" ");
}

/**
 * Section label: a soft pill with the section number in a small accent circle,
 * followed by the eyebrow in sentence case — e.g. (01) Purpose-built for energy.
 */
export function SectionLabel({ number, text, className }: SectionLabelProps) {
  return (
    <p className={cn("section-label", className)}>
      {number ? <span className="section-label-num">{String(number).padStart(2, "0")}</span> : null}
      {text ? <span className="section-label-text">{toSentenceCase(text)}</span> : null}
    </p>
  );
}
