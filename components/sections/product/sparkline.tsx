import type { Tone } from "./data";

interface SparklineProps {
  points: number[];
  tone?: Tone;
  width?: number;
  height?: number;
  className?: string;
}

/** 72×24 sparkline, 1.5 stroke, static (decorative; the window is aria-hidden). */
export function Sparkline({ points, tone, width = 72, height = 24, className }: SparklineProps) {
  const pad = 2.5;
  const step = (width - pad * 2) / (points.length - 1);
  const coords = points.map((v, i) => [pad + i * step, height - pad - (v / 100) * (height - pad * 2)] as const);
  const line = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${pad},${height} ${line} ${(width - pad).toFixed(1)},${height}`;
  const [lastX, lastY] = coords[coords.length - 1];

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={["pw-spark", tone ? `pw-tone-${tone}` : "", className ?? ""].filter(Boolean).join(" ")}
    >
      <polygon points={area} fill="currentColor" opacity="0.1" stroke="none" />
      <polyline points={line} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lastX} cy={lastY} r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}
