import { Svg } from "./icons";

/* Platform feature icons, same "Live Line" rules as ./icons (20px, 1.5 stroke, decorative). */

interface IconProps {
  className?: string;
}

/** Page with a spark: AI extraction. */
export function ClauseSenseIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M9.75 17.25h-4.5a1.5 1.5 0 0 1-1.5-1.5V4.25a1.5 1.5 0 0 1 1.5-1.5h5.5l3.5 3.5v1.5" />
      <path d="M6.5 7.25h3M6.5 10.25h2" />
      <path d="M14.25 10.5c.3 1.9 1.35 2.95 3.25 3.25-1.9.3-2.95 1.35-3.25 3.25-.3-1.9-1.35-2.95-3.25-3.25 1.9-.3 2.95-1.35 3.25-3.25Z" />
    </Svg>
  );
}

/** Calendar with a tick: obligation tracking. */
export function TrackerIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="2.75" y="4.25" width="14.5" height="13" rx="2" />
      <path d="M2.75 8.25h14.5M6.5 2.5v3.5M13.5 2.5v3.5" />
      <path d="m7.5 12.75 1.75 1.75 3.5-3.75" />
    </Svg>
  );
}

/** Rising bars: executive dashboard. */
export function ExecutiveIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M3 17.25h14" />
      <rect x="4" y="10.5" width="3" height="4.5" rx="1" />
      <rect x="8.5" y="7" width="3" height="8" rx="1" />
      <rect x="13" y="3.5" width="3" height="11.5" rx="1" />
    </Svg>
  );
}

/** Two pages joined by an arrow: amendments. */
export function AmendmentIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M8.25 13.75h-3.5a1.5 1.5 0 0 1-1.5-1.5v-8a1.5 1.5 0 0 1 1.5-1.5h4.5l2.5 2.5v1.5" />
      <rect x="10.5" y="9" width="6.25" height="8.25" rx="1.5" />
      <path d="M5.5 16.75c1.5 0 2.5-.75 3-2M8.5 14.75l.25-1.5-1.5-.25" />
    </Svg>
  );
}
