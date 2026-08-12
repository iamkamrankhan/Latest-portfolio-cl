"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FloatingGradientProps {
  className?: string;
  color?: string;
  size?: number;
}

export function FloatingGradient({ className, color = "var(--color-accent-500)", size = 560 }: FloatingGradientProps) {
  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none absolute rounded-full opacity-30 blur-[120px]", className)}
      style={{
        width: size,
        height: size,
        background: color,
      }}
      animate={{
        x: [0, 40, -20, 0],
        y: [0, -30, 20, 0],
        scale: [1, 1.1, 0.95, 1],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}
