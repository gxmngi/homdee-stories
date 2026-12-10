import { EDITORIAL_PHOTOS } from "@/lib/media";

/**
 * Homepage film slot.
 *
 * Leave `videoSrc` null until a new clip is ready. Then:
 * 1. Put the file in `public/videos/` (H.264, faststart, no audio track required).
 * 2. Set `videoSrc` to that public path. Add `videoWebm` if you have an AV1/WebM twin.
 * 3. Replace `photo` with a still exported from the first frame of that same clip.
 *    The still is the LCP image and the poster. They must show the same picture.
 *
 * The player uses preload="metadata", does not autoplay when the visitor prefers
 * reduced motion or save-data, and exposes pause and mute controls.
 * See docs/HERO.md.
 */
export const HERO_MEDIA = {
  photo: EDITORIAL_PHOTOS.hero,
  videoSrc: null as string | null,
  videoWebm: null as string | null,
};
