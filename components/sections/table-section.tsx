import { CheckIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";
import type { TableSection } from "@/types/sections";

interface TableSectionProps {
  section: TableSection;
  number?: number;
}

function Value({ value, column }: { value?: string; column: string }) {
  const v = value?.trim() ?? "";
  if (v.toLowerCase() === "yes") {
    return (
      <span className="tbl-yes">
        <CheckIcon />
        <span className="sr-only">Yes ({column})</span>
      </span>
    );
  }
  if (v === "" || v.toLowerCase() === "no") {
    return (
      <span className="tbl-no">
        <span aria-hidden="true">–</span>
        <span className="sr-only">No ({column})</span>
      </span>
    );
  }
  return <span>{v}</span>;
}

/**
 * A titled table in a keyboard-scrollable region: on narrow screens the table
 * keeps its columns and scrolls sideways with the row names pinned.
 */
export function TableSectionComponent({ section, number }: TableSectionProps) {
  const columns = (section.columns ?? []).filter(Boolean);
  const groups = (section.groups ?? []).filter((group) => group.rows?.length);
  if (columns.length < 2 || groups.length === 0) return null;
  const headingId = `${section._key}-heading`;
  const hl = section.highlightColumn;

  return (
    <section id={section._key} aria-labelledby={headingId} className="spine tbl section-y">
      <div className="container-x">
        <div className="tbl-head" data-reveal>
          <SectionLabel number={number} text={section.eyebrow} />
          {section.heading ? (
            <h2 id={headingId} className="t-display-m cms-lines mt-[24px] text-[var(--text-1)]">
              {section.heading}
            </h2>
          ) : null}
          {section.intro ? <p className="t-body mt-[16px] text-[var(--text-2)]">{section.intro}</p> : null}
        </div>

        <p className="tbl-hint" aria-hidden="true">
          Scroll sideways to see every column
        </p>
        <div className="tbl-scroll" role="region" aria-labelledby={headingId} tabIndex={0}>
          <table className="tbl-table" style={{ ["--cols" as string]: columns.length }}>
            <thead>
              <tr>
                {columns.map((column, i) => (
                  <th key={column + i} scope="col" className={cn(i === 0 && "tbl-rowh", i === hl && "tbl-hl")}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((group) => (
              <tbody key={group._key}>
                {group.title ? (
                  <tr className="tbl-group">
                    <th scope="colgroup" colSpan={columns.length}>
                      {group.title}
                    </th>
                  </tr>
                ) : null}
                {(group.rows ?? []).map((row) => (
                  <tr key={row._key} className={cn(row.emphasis && "tbl-em")}>
                    <th scope="row" className="tbl-rowh">
                      {row.label}
                    </th>
                    {columns.slice(1).map((column, i) => (
                      <td key={column + i} className={cn(i + 1 === hl && "tbl-hl")}>
                        <Value value={row.values?.[i]} column={column} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        {section.note ? <p className="tbl-note t-body-s">{section.note}</p> : null}
      </div>
    </section>
  );
}
