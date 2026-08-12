"use client";

import { motion } from "motion/react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

export function ScrollProgressBar() {
  const scaleX = useScrollProgress();

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-[var(--z-progress)] h-[2px] w-full origin-left bg-accent-500"
      style={{ scaleX }}
    />
  );
}
