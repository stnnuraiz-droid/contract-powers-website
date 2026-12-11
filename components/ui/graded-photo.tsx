import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/utils/cn";

interface GradedPhotoProps {
  src: StaticImageData | string;
  alt?: string;
  /** Brightness before the duotone (design-spec §5.0 table). */
  exposure?: number;
  sizes: string;
  priority?: boolean;
  /** CSS object-position for the crop. */
  position?: string;
  className?: string;
  imgClassName?: string;
  /** Overlays (scrims, energy light, SVG) rendered above the grade. */
  children?: React.ReactNode;
  grain?: boolean;
  quality?: number;
}

/**
 * One grade, one shoot (design-spec §5.0): every photograph is rendered
 * through the same night duotone (#07111A → #9CC9D1) so stock from different
 * shoots reads as one commissioned set. Fills its (positioned) parent.
 */
export function GradedPhoto({
  src,
  alt = "",
  exposure = 0.8,
  sizes,
  priority,
  position = "50% 50%",
  className,
  imgClassName,
  children,
  grain = false,
  quality,
}: GradedPhotoProps) {
  return (
    <div className={cn("photo absolute inset-0", className)} style={{ ["--exposure" as string]: exposure }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        className={cn("photo-img object-cover", imgClassName)}
        style={{ objectPosition: position }}
      />
      {children}
      {grain ? <div aria-hidden="true" className="grain" /> : null}
    </div>
  );
}
