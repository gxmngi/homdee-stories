"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { CALM_EASE } from "@/lib/motion-tokens";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

interface EditorialRevealFrameProps {
  children: ReactNode;
  className?: string;
}

/**
 * Reliable Curtain Image Unveil for break-out spreads & diptychs inside articles.
 * Uses an unclipped ref (`useInView`) + warm ivory curtain overlay so photography
 * is NEVER stuck invisible, with SSR-safe reduced-motion handling.
 */
export function EditorialRevealFrame({ children, className = "" }: EditorialRevealFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useHydratedReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.18, margin: "0px 0px -8% 0px" });
  const revealed = prefersReducedMotion || isInView;

  return (
    <div ref={ref} className="relative overflow-hidden rounded-[var(--radius-photo)]">
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.85 }}
        animate={revealed ? { scale: 1, opacity: 1 } : { scale: 1.07, opacity: 0.85 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.92, ease: CALM_EASE }}
        className={className}
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { scaleY: 0 } : { scaleY: 1 }}
        animate={revealed ? { scaleY: 0 } : { scaleY: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.78, ease: CALM_EASE }}
        style={{ transformOrigin: "top center" }}
        className="pointer-events-none absolute inset-0 z-10 bg-[var(--color-surface-warm)]"
      />
    </div>
  );
}
