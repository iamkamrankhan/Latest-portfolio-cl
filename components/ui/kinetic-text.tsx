"use client";

import { createElement } from "react";
import { useTextReveal } from "@/hooks/use-text-reveal";
import { cn } from "@/lib/utils";

interface KineticTextProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
  splitBy?: "words" | "chars" | "lines";
  trigger?: "mount" | "scroll";
  delay?: number;
  stagger?: number;
}

export function KineticText({
  children,
  as = "h2",
  className,
  id,
  splitBy = "words",
  trigger = "scroll",
  delay = 0,
  stagger = 0.04,
}: KineticTextProps) {
  const ref = useTextReveal<HTMLElement>({ splitBy, trigger, delay, stagger });

  return createElement(
    as,
    { ref, id, className: cn(className) },
    children,
  );
}
