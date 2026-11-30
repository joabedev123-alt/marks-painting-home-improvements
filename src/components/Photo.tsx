import Image from "next/image";
import type { Photo as PhotoData } from "@/data/types";

type Props = {
  photo: PhotoData;
  sizes: string;
  /** Load immediately with high priority (hero images only). */
  priority?: boolean;
  /** Icon drawn on the artwork shown while no approved photo exists. */
  icon?: string;
  className?: string;
};

/**
 * Renders an approved photo, or a neutral brand graphic while none exists.
 * In development the graphic is labeled so missing files are easy to spot.
 * Works in both server and client components.
 */
export function Photo({ photo, sizes, priority, icon = "house-door", className = "" }: Props) {
  if (photo.src) {
    return (
      <div className={`photo ${className}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          // Priority images are preloaded. Background heroes sit under a dark overlay, so they compress further.
          quality={className.includes("-bg") ? 75 : 90}
          {...(priority ? { preload: true, fetchPriority: "high" as const } : {})}
        />
      </div>
    );
  }
  return (
    <div className={`photo photo-empty ${className}`} aria-hidden="true">
      <i className={`bi bi-${icon}`} />
      {process.env.NODE_ENV === "development" && (
        <span className="photo-label">
          Photo placeholder: {photo.alt} ({photo.width}×{photo.height})
        </span>
      )}
    </div>
  );
}
