"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { CALM_EASE, DURATION, OFFSET_Y, VIEWPORT_ONCE } from "@/lib/motion-tokens";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  const prefersReducedMotion = useHydratedReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: OFFSET_Y.subtle }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReducedMotion ? 0 : DURATION.gentle,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [...CALM_EASE],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
