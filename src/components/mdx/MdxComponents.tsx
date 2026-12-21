import { ArticleHeading } from "./ArticleHeading";
import type { ReactNode } from "react";
import Warning from "@carbon/icons-react/es/Warning";
import Image from "next/image";
import { EditorialRevealFrame } from "@/components/motion/EditorialRevealFrame";
import { EDITORIAL_PHOTOS } from "@/lib/media";

type EditorialPhotoKey = keyof typeof EDITORIAL_PHOTOS;

function resolveEditorialPhoto(photo?: EditorialPhotoKey, src?: string, alt?: string) {
  if (photo && EDITORIAL_PHOTOS[photo]) {
    return {
      src: EDITORIAL_PHOTOS[photo].src,
      alt: alt ?? EDITORIAL_PHOTOS[photo].alt,
    };
  }
  return {
    src: src ?? EDITORIAL_PHOTOS.article1.src,
    alt: alt ?? "",
  };
}

interface EditorialSpreadProps {
  photo?: EditorialPhotoKey;
  src?: string;
  alt?: string;
  caption?: string;
  aspect?: "3/2" | "16/10" | "4/3";
}

const SPREAD_ASPECT_MAP = {
  "3/2": "aspect-[3/2]",
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
} as const;

/**
 * Wide break-out editorial photograph (wider than the 64ch reading column)
 * to create print-magazine scale contrast between photography and prose.
 */
export function EditorialSpread({
  photo,
  src,
  alt,
  caption,
  aspect = "3/2",
}: EditorialSpreadProps) {
  const resolved = resolveEditorialPhoto(photo, src, alt);

  return (
    <figure className="my-12 sm:my-16">
      <EditorialRevealFrame>
        <div
          className={`relative w-full overflow-hidden rounded-[var(--radius-photo)] bg-[var(--color-surface-warm)] ${SPREAD_ASPECT_MAP[aspect]}`}
        >
          <Image
            src={resolved.src}
            alt={resolved.alt}
            fill
            sizes="(max-width: 1060px) 100vw, 1060px"
            className="editorial-film object-cover"
          />
        </div>
      </EditorialRevealFrame>
      {caption && (
        <figcaption className="mx-auto mt-3 max-w-[64ch] text-[0.875rem] leading-[1.7] text-[color:var(--color-text-secondary)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

interface PhotoDiptychProps {
  leftPhoto?: EditorialPhotoKey;
  leftSrc?: string;
  leftAlt?: string;
  leftMonochrome?: boolean;
  rightPhoto?: EditorialPhotoKey;
  rightSrc?: string;
  rightAlt?: string;
  rightMonochrome?: boolean;
  caption?: string;
}

/**
 * Two-column portrait diptych (inspired by TOAST Magazine spreads).
 * Pairs documentary/monochrome frames with warm botanical photography.
 */
export function PhotoDiptych({
  leftPhoto,
  leftSrc,
  leftAlt,
  leftMonochrome = false,
  rightPhoto,
  rightSrc,
  rightAlt,
  rightMonochrome = false,
  caption,
}: PhotoDiptychProps) {
  const left = resolveEditorialPhoto(leftPhoto, leftSrc, leftAlt);
  const right = resolveEditorialPhoto(rightPhoto, rightSrc, rightAlt);

  return (
    <figure className="my-12 sm:my-16">
      <EditorialRevealFrame className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-photo)] bg-[var(--color-surface-warm)]">
          <Image
            src={left.src}
            alt={left.alt}
            fill
            sizes="(max-width: 640px) 100vw, 514px"
            className={`object-cover ${
              leftMonochrome ? "grayscale contrast-[1.06] brightness-[0.99]" : "editorial-film"
            }`}
          />
        </div>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-photo)] bg-[var(--color-surface-warm)]">
          <Image
            src={right.src}
            alt={right.alt}
            fill
            sizes="(max-width: 640px) 100vw, 514px"
            className={`object-cover ${
              rightMonochrome ? "grayscale contrast-[1.06] brightness-[0.99]" : "editorial-film"
            }`}
          />
        </div>
      </EditorialRevealFrame>
      {caption && (
        <figcaption className="mx-auto mt-3 max-w-[64ch] text-[0.875rem] leading-[1.7] text-[color:var(--color-text-secondary)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

interface SafetyCalloutProps {
  title?: string;
  children: ReactNode;
}

/**
 * Editorial Safety Note: crisp top & bottom hairline rules with subtle linen tint
 * so it remains immediately noticeable without looking like an SEO blog box.
 */
export function SafetyCallout({ title = "ข้อควรระวังสำหรับทุกคนในบ้าน", children }: SafetyCalloutProps) {
  return (
    <aside
      aria-label={title}
      className="mx-auto my-11 max-w-[64ch] rounded-[var(--radius-photo)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-warm)] px-6 py-6 sm:px-7 space-y-2.5"
    >
      <p className="flex items-start gap-2.5 text-base font-medium leading-6 text-[var(--amber)]">
        <Warning size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
        <span>{title}</span>
      </p>
      <div className="space-y-2 text-[1.0625rem] leading-[1.85] text-[color:var(--ink)]">
        {children}
      </div>
    </aside>
  );
}

interface MythVsFactProps {
  myth: string;
  fact: string;
}

export function MythVsFact({ myth, fact }: MythVsFactProps) {
  return (
    <section
      aria-label="เปรียบเทียบความเข้าใจผิดและข้อเท็จจริง"
      className="mx-auto my-11 max-w-[64ch] border-y border-[var(--color-border-subtle)]"
    >
      <div className="grid divide-y divide-[var(--color-border-subtle)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="space-y-2 py-6 sm:pr-6">
          <p className="text-[0.875rem] font-medium text-[color:var(--amber)]">ความเชื่อที่พบบ่อย</p>
          <p className="text-[1.0625rem] leading-[1.82] text-[color:var(--ink)]">{myth}</p>
        </div>
        <div className="space-y-2 py-6 sm:pl-6">
          <p className="text-[0.875rem] font-medium text-[color:var(--sea)]">ข้อเท็จจริงที่ควรรู้</p>
          <p className="text-[1.0625rem] leading-[1.82] text-[color:var(--ink)]">{fact}</p>
        </div>
      </div>
    </section>
  );
}

interface KeyTakeawayProps {
  title?: string;
  children: ReactNode;
}

export function KeyTakeaway({ title = "บทสรุปท้ายเรื่อง", children }: KeyTakeawayProps) {
  return (
    <aside
      aria-label={title}
      className="mx-auto my-11 max-w-[64ch] space-y-3 border-y border-[var(--color-border-subtle)] py-7"
    >
      <p className="text-[0.875rem] text-[color:var(--color-text-secondary)]">{title}</p>
      <div className="space-y-2 font-serif text-[1.25rem] leading-[1.72] text-[color:var(--ink)]">
        {children}
      </div>
    </aside>
  );
}

export const mdxComponents = {
  ArticleHeading,
  EditorialSpread,
  PhotoDiptych,
  SafetyCallout,
  MythVsFact,
  KeyTakeaway,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="mx-auto mt-14 mb-5 max-w-[64ch] font-serif text-[1.625rem] font-normal leading-[1.38] text-[color:var(--ink)] sm:text-[1.8125rem]"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="mx-auto mt-9 mb-3 max-w-[64ch] font-serif text-[1.3125rem] font-normal leading-[1.42] text-[color:var(--ink)]"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className="mx-auto mb-6 max-w-[64ch] font-normal leading-[1.9] text-[color:var(--ink)]"
      {...props}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      className="mx-auto mb-7 max-w-[64ch] list-disc space-y-2.5 pl-6 leading-[1.85] text-[color:var(--ink)]"
      {...props}
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className="mx-auto mb-7 max-w-[64ch] list-decimal space-y-2.5 pl-6 leading-[1.85] text-[color:var(--ink)]"
      {...props}
    />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="text-[color:var(--ink)]" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="mx-auto my-10 max-w-[58ch] text-center font-serif text-[1.375rem] leading-[1.7] text-[color:var(--ink)] sm:text-[1.5rem]"
      {...props}
    />
  ),
  hr: () => (
    <hr className="mx-auto my-12 max-w-[64ch] border-0 border-t border-[var(--color-border-subtle)]" />
  ),
};
