"use client";

import { motion } from "motion/react";
import { easePremium } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

interface MaskedRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function MaskedReveal({ children, className, delay = 0 }: MaskedRevealProps) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
        transition={{ duration: 1.1, delay, ease: easePremium }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
