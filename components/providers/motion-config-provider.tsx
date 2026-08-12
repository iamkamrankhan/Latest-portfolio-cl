"use client";

import { MotionConfig } from "motion/react";
import { easePremium } from "@/lib/motion-tokens";

export function MotionConfigProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: easePremium }}>
      {children}
    </MotionConfig>
  );
}
