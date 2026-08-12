"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface ProjectCursorProps {
  active: boolean;
  label?: [string, string];
}

export function ProjectCursor({ active, label = ["View", "Project"] }: ProjectCursorProps) {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const springX = useSpring(x, { stiffness: 220, damping: 32, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 220, damping: 32, mass: 0.6 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[var(--z-cursor)] flex h-[156px] w-[156px] flex-col items-center justify-center rounded-full bg-white/85 text-center font-sans text-sm font-medium uppercase tracking-caption text-ink-950 shadow-[0_25px_60px_rgba(0,0,0,0.4)] will-change-transform"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.5 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <span>{label[0]}</span>
      <span>{label[1]}</span>
    </motion.div>
  );
}
