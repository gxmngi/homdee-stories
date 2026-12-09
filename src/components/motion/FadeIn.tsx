"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { CALM_EASE, DURATION, OFFSET_Y, VIEWPORT_ONCE } from "@/lib/motion-tokens";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: OFFSET_Y.subtle }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: DURATION.gentle,
        delay,
        ease: [...CALM_EASE],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
