"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * SSR-safe reduced-motion hook: returns `false` during SSR and the initial
 * client hydration pass so server and client DOM, classes, and styles always
 * match (preventing React hydration error #418), then immediately reflects
 * the user's prefers-reduced-motion media query after mount.
 */
export function useHydratedReducedMotion(): boolean {
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return mounted && Boolean(prefersReducedMotion);
}
