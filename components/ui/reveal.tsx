"use client";

import { motion } from "motion/react";
import { easePremium } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  y?: number;
  as?: "div" | "span" | "section" | "p" | "h2";
}

const MOTION_TAGS = {
  div: motion.div,
  span: motion.span,
  section: motion.section,
  p: motion.p,
  h2: motion.h2,
} as const;

export function Reveal({ children, className, style, delay = 0, y = 24, as = "div" }: RevealProps) {
  const MotionTag = MOTION_TAGS[as];

  return (
    <MotionTag
      className={cn(className)}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: easePremium }}
    >
      {children}
    </MotionTag>
  );
}
