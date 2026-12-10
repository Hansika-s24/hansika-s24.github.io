"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/** Loads only the small animation feature set, and honours prefers-reduced-motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
