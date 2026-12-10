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
  const isInView = useInView(ref, { once: true, amount: 0.05, margin: "120px 0px" });
  const revealed = prefersReducedMotion || isInView;

  return (
    <div ref={ref} className="relative overflow-hidden">
      <motion.div
        initial={{ scale: 1.02, opacity: 0.96 }}
        animate={revealed ? { scale: 1, opacity: 1 } : { scale: 1.02, opacity: 0.96 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.48, ease: CALM_EASE }}
        className={className}
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={revealed ? { scaleY: 0 } : { scaleY: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.45, ease: CALM_EASE }}
        style={{ transformOrigin: "top center" }}
        className="pointer-events-none absolute inset-0 z-10 bg-[#F2EFE9]"
      />
    </div>
  );
}
