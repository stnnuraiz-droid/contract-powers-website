import { cn } from "@/lib/utils/cn";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

/** Small teal uppercase label above headings (Figma eyebrow pattern). */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p className={cn("text-eyebrow text-[var(--color-accent)]", className)}>{children}</p>
  );
}
