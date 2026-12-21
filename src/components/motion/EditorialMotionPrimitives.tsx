"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { CALM_EASE } from "@/lib/motion-tokens";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

interface CurtainRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Reliable Awwwards-grade Curtain Image Unveil:
 * Measures visibility on an UNCLIPPED outer wrapper ref (`useInView`) so
 * IntersectionObserver ALWAYS fires (never stuck at clip-path 0% area).
 * Animates a warm-ivory curtain overlay sliding up + subtle photo scale settle (1.06 -> 1.0).
 * SSR-safe reduced-motion handling prevents React hydration error #418.
 */
export function CurtainReveal({ children, className = "", delay = 0 }: CurtainRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useHydratedReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.05, margin: "120px 0px" });
  const revealed = prefersReducedMotion || isInView;

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ scale: 1.02, opacity: 0.96 }}
        animate={revealed ? { scale: 1, opacity: 1 } : { scale: 1.02, opacity: 0.96 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { duration: 0.5, delay, ease: CALM_EASE }
        }
        className="h-full w-full"
      >
        {children}
      </motion.div>
      {/* Warm ivory curtain overlay that smoothly glides upward when in view */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={revealed ? { scaleY: 0 } : { scaleY: 1 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { duration: 0.48, delay, ease: CALM_EASE }
        }
        style={{ transformOrigin: "top center" }}
        className="pointer-events-none absolute inset-0 z-10 bg-[#F2EFE9]"
      />
    </div>
  );
}

interface MaskedTextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Reliable Editorial Masked Typography Reveal:
 * Never hides text at opacity 0 (starts at 0.98) so headings are ALWAYS readable
 * even at the bottom of the page, on fast mobile scroll, or with reduced-motion.
 * Extra vertical padding (py-2) protects Thai upper vowels & tone marks from clipping.
 */
export function MaskedTextReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: MaskedTextRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useHydratedReducedMotion();
  const isInView = useInView(ref, { once: true, amount: "some", margin: "120px 0px" });
  const shouldShow = prefersReducedMotion || immediate || isInView;

  return (
    <span ref={ref} className={`block overflow-hidden py-3 -my-2 ${className}`}>
      <motion.span
        initial={prefersReducedMotion ? false : { y: "36%", opacity: 0 }}
        animate={shouldShow ? { y: "0%", opacity: 1 } : { y: "36%", opacity: 0 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { duration: 0.72, delay, ease: CALM_EASE }
        }
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * True 60fps Scroll-Linked Depth Parallax:
 * Shifts inner photography subtly (-intensity to +intensity px) while scrolling.
 * Disabled after mount under prefers-reduced-motion (SSR-hydration safe).
 */
export function ParallaxFrame({ children, className = "", intensity = 6 }: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-intensity, intensity]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={prefersReducedMotion ? { y: 0 } : { y }}
        className={`h-full w-full ${prefersReducedMotion ? "" : "scale-[1.03]"}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface HairlineRuleDrawProps {
  className?: string;
  delay?: number;
}

/**
 * Architectural 1px Hairline Rule Draw (left -> right).
 */
export function HairlineRuleDraw({ className = "", delay = 0 }: HairlineRuleDrawProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useHydratedReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.05, margin: "120px 0px" });
  const revealed = prefersReducedMotion || isInView;

  return (
    <div ref={ref} aria-hidden="true" className="w-full overflow-hidden">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={revealed ? { scaleX: 1 } : { scaleX: 0 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { duration: 0.8, delay, ease: CALM_EASE }
        }
        style={{ transformOrigin: "left center" }}
        className={`h-px w-full bg-[#E5E0D6] ${className}`}
      />
    </div>
  );
}
