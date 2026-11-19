import { cn } from "@/lib/utils/cn";

interface SiteContainerProps {
  children: React.ReactNode;
  className?: string;
}

/** Horizontal bounds for page content: max width + responsive gutter. */
export function SiteContainer({ children, className }: SiteContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--site-max-width)] px-[var(--site-gutter)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
