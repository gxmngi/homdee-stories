"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { PROGRESS_SPRING } from "@/lib/motion-tokens";

/**
 * 2px GPU-accelerated editorial reading progress hairline pinned cleanly
 * right beneath the sticky SiteHeader (34px top bar + 64px nav = 98px).
 * Always visible after client mount (even in reduced-motion, since it's a
 * functional reading indicator, not decorative motion).
 */
export function ReadingProgressBar() {
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, PROGRESS_SPRING);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only progress bar mount gate
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      aria-hidden="true"
      data-reading-progress="true"
      style={{ scaleX, transformOrigin: "left center" }}
      className="pointer-events-none fixed top-[98px] right-0 left-0 z-30 h-[2px] bg-[#9A6B4C]"
    />
  );
}
