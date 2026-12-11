import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Link from "next/link";

import { headingIds } from "@/lib/utils/heading-ids";
import type { LegalBodyItem, LegalTable } from "@/types/legal";

/** The CMS link rule (sanity/schemaTypes/shared/link-validation.ts), checked again where it renders. */
const SAFE_LINK = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i;

function LegalLink({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href || !SAFE_LINK.test(href)) return <>{children}</>;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className="legal-link">
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      className="legal-link"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

function LegalTableBlock({ value }: { value: LegalTable }) {
  const head = value.head ?? [];
  return (
    // Scrolls sideways on narrow screens instead of widening the page; focusable so keyboards can scroll it.
    <div className="legal-table" role="region" aria-label={head.join(", ") || "Table"} tabIndex={0}>
      <table>
        {head.length ? (
          <thead>
            <tr>
              {head.map((cell, index) => (
                <th key={index} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {(value.rows ?? []).map((row) => (
            <tr key={row._key}>
              {(row.cells ?? []).map((cell, index) => (
                <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Rich text of the legal pages and articles: headings carry anchors (the in-text table of contents jumps to them). */
export function LegalText({ body }: { body: LegalBodyItem[] }) {
  const ids = headingIds(body);
  const components: PortableTextComponents = {
    block: {
      normal: ({ children }) => <p>{children}</p>,
      h2: ({ children, value }) => (
        <h2 id={ids.get(value._key ?? "")} className="t-title-m">
          {children}
        </h2>
      ),
      h3: ({ children, value }) => <h3 id={ids.get(value._key ?? "")}>{children}</h3>,
      blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    },
    list: {
      bullet: ({ children }) => <ul>{children}</ul>,
      number: ({ children }) => <ol>{children}</ol>,
    },
    marks: {
      underline: ({ children }) => <span className="underline">{children}</span>,
      link: ({ value, children }) => <LegalLink href={(value as { href?: string } | undefined)?.href}>{children}</LegalLink>,
    },
    types: {
      legalTable: ({ value }) => <LegalTableBlock value={value as LegalTable} />,
    },
  };
  return (
    <div className="legal-body t-body">
      <PortableText value={body} components={components} />
    </div>
  );
}
