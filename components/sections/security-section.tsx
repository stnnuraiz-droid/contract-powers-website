import Image from "next/image";

import logoWhite from "@/assets/brand/contractpower-logo-white.svg";
import { ButtonLink } from "@/components/ui/button";
import { NoTrainingIcon, RolesKeyIcon, ShieldCheckIcon, SsoIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { logoUrl } from "@/lib/sanity/image";
import type { AssuranceIcon, Integration, SecuritySection } from "@/types/sections";

interface SecuritySectionProps {
  section: SecuritySection;
  number?: number;
}

const ASSURANCE_ICONS: Record<AssuranceIcon, React.ComponentType<{ className?: string }>> = {
  soc2: ShieldCheckIcon,
  noTraining: NoTrainingIcon,
  roles: RolesKeyIcon,
  sso: SsoIcon,
};

/*
 * Hub diagram geometry (design-spec §5.9) in a 1248×264 design space. Tiles are
 * positioned in percentages of that space, so the connectors (one SVG in the
 * same space) stay registered to the tiles at every width from 1024 up.
 */
const HUB = { w: 1248, h: 264, tileW: 200, tileH: 64, hubX: 514, hubY: 132 } as const;
const MAX_HUB_TILES = 8;

interface PlacedTile {
  item: Integration;
  side: "l" | "r";
  /** Top edge of the tile in design-space px. */
  top: number;
  /** Position within the whole list (drives the packet stagger). */
  index: number;
}

function placeTiles(items: Integration[]): PlacedTile[] {
  const perLeft = Math.ceil(items.length / 2);
  const rowTop = (count: number, row: number) => (count === 1 ? (HUB.h - HUB.tileH) / 2 : (row * (HUB.h - HUB.tileH)) / (count - 1));
  return items.map((item, index) => {
    const side = index < perLeft ? "l" : "r";
    const count = side === "l" ? perLeft : items.length - perLeft;
    const row = side === "l" ? index : index - perLeft;
    return { item, side, top: rowTop(count, row), index };
  });
}

/** Tile → hub, always drawn toward the hub so dash packets flow into it. */
function connectorPath({ side, top }: PlacedTile) {
  const y = top + HUB.tileH / 2;
  const { hubX, hubY, tileW, w } = HUB;
  if (side === "l") return `M${tileW} ${y} C${tileW + 157} ${y} ${hubX - 157} ${hubY} ${hubX} ${hubY}`;
  const x = w - tileW;
  const hubRight = w - hubX;
  return `M${x} ${y} C${x - 157} ${y} ${hubRight + 157} ${hubY} ${hubRight} ${hubY}`;
}

function IntegrationTile({ tile, hub }: { tile: PlacedTile; hub: boolean }) {
  const { item, side, top } = tile;
  return (
    <li
      className="sec-tile"
      data-side={hub ? side : undefined}
      style={hub ? { ["--top" as string]: `${((top / HUB.h) * 100).toFixed(3)}%` } : undefined}
    >
      {item.logo?.asset ? (
        <Image src={logoUrl(item.logo, 96)} alt="" width={24} height={24} unoptimized className="sec-tile-logo" />
      ) : null}
      <span className="t-ui">{item.name}</span>
    </li>
  );
}

/**
 * §06 Security + Integrations (design-spec §5.9): four assurance cards beside
 * the pitch, then a hub diagram: the integrations feed the ContractPower hub
 * over live connectors. The hub carries the mandated logo file.
 */
export function SecuritySectionComponent({ section, number }: SecuritySectionProps) {
  const { heading, body, cta, assurances, integrationsLabel, integrations } = section;
  const cards = assurances ?? [];
  const tiles = (integrations ?? []).filter((item) => item.name || item.logo?.asset);
  // Beyond 8 the two-sided hub no longer fits; fall back to the plain grid.
  const useHub = tiles.length >= 2 && tiles.length <= MAX_HUB_TILES;
  const placed = placeTiles(tiles);

  return (
    <section id="security" aria-labelledby="security-heading" className="spine sec section-y">
      <div aria-hidden="true" className="col-guides" />
      <div className="container-x relative">
        <div className="sec-top grid-12">
          <div className="sec-intro">
            <SectionLabel number={number} text="SECURITY" />
            {heading ? (
              <h2 id="security-heading" className="t-display-l cms-lines sec-h2 text-[var(--text-1)]" data-reveal>
                {heading}
              </h2>
            ) : null}
            <div className="sec-intro-body" data-reveal>
              {body ? <p className="t-lead text-[var(--text-2)]">{body}</p> : null}
              {cta?.label && cta?.url ? (
                <ButtonLink href={cta.url} variant="secondary" size="md" className="sec-cta">
                  {cta.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>

          {cards.length > 0 ? (
            <ul className="sec-assure">
              {cards.map((item, i) => {
                const Icon = item.icon ? ASSURANCE_ICONS[item.icon] : undefined;
                return (
                  <li key={item._key} className="sec-card card" data-spotlight data-reveal style={{ ["--i" as string]: i }}>
                    <div className="sec-card-top">
                      <span className="icon-tile">{Icon ? <Icon /> : null}</span>
                      <span className="t-micro text-[var(--text-3)]">Control {String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="t-title-m sec-card-title text-[var(--text-1)]">{item.title}</h3>
                    {item.description ? <p className="t-body-s text-[var(--text-2)]">{item.description}</p> : null}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        {tiles.length > 0 ? (
          <div className="sec-integrations">
            {integrationsLabel ? (
              <p id="security-integrations-label" className="sec-int-label t-label">
                <span>{integrationsLabel}</span>
              </p>
            ) : null}

            <div className={useHub ? "sec-hub" : "sec-hub sec-hub-plain"} data-reveal>
              {useHub ? (
                <svg className="sec-hub-lines" viewBox={`0 0 ${HUB.w} ${HUB.h}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
                  {placed.map((tile) => {
                    const d = connectorPath(tile);
                    const cx = tile.side === "l" ? HUB.tileW : HUB.w - HUB.tileW;
                    return (
                      <g key={tile.item._key}>
                        <path d={d} className="sec-hub-wire" />
                        <circle cx={cx} cy={tile.top + HUB.tileH / 2} r="2.5" className="sec-hub-end" />
                        <path d={d} pathLength={100} className="sec-hub-packet" style={{ ["--i" as string]: tile.index }} />
                      </g>
                    );
                  })}
                </svg>
              ) : null}

              <div className="sec-hub-card card-raised">
                <span aria-hidden="true" className="node sec-hub-node sec-hub-node-l" />
                <Image src={logoWhite} alt="ContractPower" width={131} height={48} className="sec-hub-logo" />
                <span aria-hidden="true" className="node sec-hub-node sec-hub-node-r" />
              </div>
              <span aria-hidden="true" className="sec-hub-stem" />

              <ul className="sec-tiles" aria-labelledby={integrationsLabel ? "security-integrations-label" : undefined}>
                {placed.map((tile) => (
                  <IntegrationTile key={tile.item._key} tile={tile} hub={useHub} />
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
