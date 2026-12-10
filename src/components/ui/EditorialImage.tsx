import Image from "next/image";
import type { EditorialPhoto } from "@/lib/media";

interface EditorialImageProps {
  photo: EditorialPhoto;
  aspect?: "4/3" | "5/4" | "4/5" | "3/4" | "3/2" | "16/9";
  priority?: boolean;
  showCaption?: boolean;
  sizes?: string;
  className?: string;
}

const ASPECT_MAP: Record<NonNullable<EditorialImageProps["aspect"]>, string> = {
  "4/3": "aspect-[4/3]",
  "5/4": "aspect-[5/4]",
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-[16/9]",
};

/**
 * Pure real-photography editorial frame (zero border-radius, zero drop shadow).
 * Subtle unified warm film harmonization across all photography.
 */
export function EditorialImage({
  photo,
  aspect = "4/3",
  priority = false,
  showCaption = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
}: EditorialImageProps) {
  return (
    <figure className={`space-y-2.5 ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-none bg-[var(--color-surface-warm)] ${ASPECT_MAP[aspect]}`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
          style={{ objectPosition: photo.objectPosition ?? "center" }}
        />
      </div>
      {showCaption && (
        <figcaption className="editorial-meta text-[var(--color-text-secondary)]">
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );
}
