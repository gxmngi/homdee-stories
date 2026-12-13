"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { PROGRESS_SPRING } from "@/lib/motion-tokens";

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
      className="pointer-events-none fixed top-0 right-0 left-0 z-30 h-[2px] bg-[#9A6B4C]"
    />
  );
}
