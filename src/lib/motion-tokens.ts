/**
 * Calm Editorial Motion Tokens (TOAST Magazine × Design Engineering 60fps Craft)
 * GPU-accelerated (transform/opacity only); honors prefers-reduced-motion via MotionConfig.
 */

export const CALM_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];
export const BREATHE_EASE: readonly [number, number, number, number] = [0.4, 0, 0.2, 1];
export const HERO_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

export const TAB_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 34,
  mass: 0.8,
};

export const PROGRESS_SPRING = {
  stiffness: 180,
  damping: 30,
  restDelta: 0.001,
};

export const DURATION = {
  micro: 0.18,
  slide: 0.68,
  question: 0.26,
  gentle: 0.42,
  hero: 0.55,
  slow: 0.6,
} as const;

export const STAGGER = {
  calm: 0.06,
  editorial: 0.1,
} as const;

export const OFFSET_Y = {
  subtle: 4,
  gentle: 6,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;
