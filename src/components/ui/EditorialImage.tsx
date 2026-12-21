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
        className={`relative w-full overflow-hidden rounded-[var(--radius-photo)] bg-[var(--color-surface-warm)] ${ASPECT_MAP[aspect]}`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload={priority}
          sizes={sizes}
          className="editorial-film editorial-photo-img object-cover"
        />
      </div>
      {showCaption && (
        <figcaption className="editorial-meta text-[color:var(--color-text-secondary)]">
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );
}
