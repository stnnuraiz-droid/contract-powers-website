/**
 * "Live Line" icon set (design-spec §3.5): 20px canvas, 1.5px stroke, round
 * caps/joins, 2px corner radius on rectangles, currentColor, no fills except
 * status dots. Every icon is decorative (aria-hidden) — the control or text
 * next to it carries the accessible name.
 */

interface IconProps {
  className?: string;
}

export function Svg({
  className,
  children,
  size = 20,
  strokeWidth = 1.5,
}: IconProps & { children: React.ReactNode; size?: number; strokeWidth?: number }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

/** Drawn arrow used in buttons and text links (14px, 1.75 stroke). */
export function ArrowIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={14} strokeWidth={1.75}>
      <path d="M3.5 10h13M11.5 5l5 5-5 5" />
    </Svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={14} strokeWidth={1.75}>
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </Svg>
  );
}

/** 12px plus that rotates to × when the parent is open (FAQ). */
export function PlusMinusIcon({ open, className }: IconProps & { open: boolean }) {
  return (
    <Svg className={className} size={12}>
      <path
        d="M10 3.5v13M3.5 10h13"
        style={{ rotate: open ? "45deg" : "0deg", transformOrigin: "50% 50%", transition: "rotate 200ms var(--ease-std)" }}
      />
    </Svg>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={12}>
      <path d="M10 3.5v13M3.5 10h13" />
    </Svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={20}>
      <path d="M1 6.5h18M1 13.5h18" />
    </Svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={20}>
      <path d="m4 4 12 12M16 4 4 16" />
    </Svg>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" className={className}>
      <path d="M6 3.8v12.4a.8.8 0 0 0 1.2.7l10-6.2a.8.8 0 0 0 0-1.4l-10-6.2A.8.8 0 0 0 6 3.8Z" fill="currentColor" />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={16}>
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13 13 3.5 3.5" />
    </Svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={12}>
      <path d="m5 7.5 5 5 5-5" />
    </Svg>
  );
}

export function AlertIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={14}>
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6.5v4.5M10 13.6v.1" />
    </Svg>
  );
}

export function QuoteMarkIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" focusable="false" width="32" height="24" viewBox="0 0 32 24" className={className}>
      <path
        d="M0 24V14.4C0 6.6 4.2 1.6 12.2 0l1.4 3.2C9.4 4.6 7.4 7.4 7.2 11H13v13H0Zm18.6 0V14.4C18.6 6.6 22.8 1.6 30.8 0l1.2 3.2C27.8 4.6 25.8 7.4 25.6 11h5.8v13H18.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ── Platform tool icons ── */

export function FileManagerIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M2.75 6.25a1.5 1.5 0 0 1 1.5-1.5h3.2l1.6 1.75h6.7a1.5 1.5 0 0 1 1.5 1.5v6.75a1.5 1.5 0 0 1-1.5 1.5H4.25a1.5 1.5 0 0 1-1.5-1.5V6.25Z" />
      <path d="M5 4.75V3.5a1.25 1.25 0 0 1 1.25-1.25h2.3l1.3 1.4h4.9" />
    </Svg>
  );
}

export function DueDiligenceIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M10.5 17.25H5.25a1.5 1.5 0 0 1-1.5-1.5V4.25a1.5 1.5 0 0 1 1.5-1.5h5.5l3.5 3.5v2.5" />
      <path d="M6.5 7.5h3.5M6.5 10.5h2.5" />
      <circle cx="13.75" cy="13.25" r="2.75" />
      <path d="m15.75 15.25 1.75 1.75" />
    </Svg>
  );
}

/** Lattice transmission tower. */
export function PowerRegIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M10 2v2.5M6.5 17.75 8.75 4.5h2.5l2.25 13.25" />
      <path d="M4.5 7.25h11M5.75 10.5h8.5" />
      <path d="m8.25 7.25 3.2 3.25M11.75 7.25 8.55 10.5M7.7 10.5l4.9 4.5M12.3 10.5l-4.9 4.5" />
    </Svg>
  );
}

/** 4-point spark inside a rounded square. */
export function AgentsIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="2.75" y="2.75" width="14.5" height="14.5" rx="2" />
      <path d="M10 5.75c.35 2.45 1.8 3.9 4.25 4.25-2.45.35-3.9 1.8-4.25 4.25-.35-2.45-1.8-3.9-4.25-4.25 2.45-.35 3.9-1.8 4.25-4.25Z" />
    </Svg>
  );
}

/** 3×3 grid with one filled cell. */
export function RiskMatrixIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="2.75" y="2.75" width="14.5" height="14.5" rx="2" />
      <path d="M7.6 2.75v14.5M12.4 2.75v14.5M2.75 7.6h14.5M2.75 12.4h14.5" />
      <rect x="12.4" y="2.75" width="4.85" height="4.85" fill="currentColor" stroke="none" opacity="0.9" />
    </Svg>
  );
}

/* ── Security assurance icons ── */

export function ShieldCheckIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M10 2.25 3.75 4.75v4.5c0 4 2.6 7.1 6.25 8.5 3.65-1.4 6.25-4.5 6.25-8.5v-4.5L10 2.25Z" />
      <path d="m7.25 10 2 2 3.75-4" />
    </Svg>
  );
}

/** Crossed-out neural node — "no data training". */
export function NoTrainingIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="10" cy="10" r="2" />
      <circle cx="4.5" cy="5" r="1.5" />
      <circle cx="15.5" cy="5" r="1.5" />
      <circle cx="4.5" cy="15" r="1.5" />
      <path d="m5.7 6.1 2.8 2.6M14.3 6.1l-2.8 2.6M5.7 13.9l2.8-2.6" />
      <path d="M3 17 17 3" />
    </Svg>
  );
}

/** Key with tiers — role-based access. */
export function RolesKeyIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="6.5" cy="10" r="3.75" />
      <path d="M10.25 10h7M14.5 10v2.75M17.25 10v2" />
    </Svg>
  );
}

/** ID card + arrow — SSO / SAML. */
export function SsoIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="2.75" y="4.25" width="10.5" height="11.5" rx="2" />
      <circle cx="8" cy="8.5" r="1.75" />
      <path d="M5.25 13c.5-1.3 1.5-2 2.75-2s2.25.7 2.75 2M13.75 10h4M15.75 8l2 2-2 2" />
    </Svg>
  );
}

/* ── Product UI glyphs (16px) ── */

export function GridIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={16}>
      <rect x="3" y="3" width="5.5" height="5.5" rx="1.5" />
      <rect x="11.5" y="3" width="5.5" height="5.5" rx="1.5" />
      <rect x="3" y="11.5" width="5.5" height="5.5" rx="1.5" />
      <rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1.5" />
    </Svg>
  );
}

export function PulseIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={16}>
      <path d="M2.5 10h3.25l2-5 4.5 10 2-5h3.25" />
    </Svg>
  );
}

export function ListIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={16}>
      <path d="M7 5.5h10M7 10h10M7 14.5h10M3.25 5.5h.1M3.25 10h.1M3.25 14.5h.1" />
    </Svg>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={16}>
      <rect x="2.75" y="4.25" width="14.5" height="13" rx="2" />
      <path d="M2.75 8.25h14.5M6.5 2.5v3.5M13.5 2.5v3.5" />
    </Svg>
  );
}

export function UploadIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={16}>
      <path d="M10 13V3.5M6.25 7 10 3.25 13.75 7M3.5 13.5v1.75a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V13.5" />
    </Svg>
  );
}

export function SparkIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={16}>
      <path d="M10 2.75c.45 3.2 2.3 5.05 5.5 5.5-3.2.45-5.05 2.3-5.5 5.5-.45-3.2-2.3-5.05-5.5-5.5 3.2-.45 5.05-2.3 5.5-5.5Z" />
    </Svg>
  );
}

export function BellIcon({ className }: IconProps) {
  return (
    <Svg className={className} size={16}>
      <path d="M5.25 8.25a4.75 4.75 0 0 1 9.5 0c0 4.25 1.75 5.5 1.75 5.5H3.5s1.75-1.25 1.75-5.5ZM8.25 16.25a1.9 1.9 0 0 0 3.5 0" />
    </Svg>
  );
}
