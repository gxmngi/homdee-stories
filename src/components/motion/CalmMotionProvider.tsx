"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

interface CalmMotionProviderProps {
  children: ReactNode;
}

export function CalmMotionProvider({ children }: CalmMotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
