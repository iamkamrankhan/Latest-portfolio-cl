"use client";

import { motion } from "motion/react";
import { useMagnetic } from "@/hooks/use-magnetic";
import { useCursor } from "@/hooks/use-cursor";
import { cn } from "@/lib/utils";
import type { CursorVariant } from "@/hooks/use-cursor";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  cursorVariant?: CursorVariant;
  onClick?: () => void;
  href?: string;
  as?: "button" | "a";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  cursorVariant = "hover",
  onClick,
  href,
  as = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const { ref, x, y, onPointerMove, onPointerLeave } = useMagnetic(strength);
  const { setVariant } = useCursor();

  const handlers = {
    onPointerMove,
    onPointerLeave: () => {
      onPointerLeave();
      setVariant("default");
    },
    onPointerEnter: () => setVariant(cursorVariant),
  };

  if (as === "a") {
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        className={cn("relative inline-flex will-change-transform", className)}
        style={{ x, y }}
        onClick={onClick}
        {...handlers}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      aria-label={ariaLabel}
      className={cn("relative inline-flex will-change-transform", className)}
      style={{ x, y }}
      onClick={onClick}
      {...handlers}
    >
      {children}
    </motion.button>
  );
}
