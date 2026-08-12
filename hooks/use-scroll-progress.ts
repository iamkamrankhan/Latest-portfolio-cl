"use client";

import { useScroll, useSpring } from "motion/react";

export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  return useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.2 });
}
