"use client";

import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface MagneticRevealProps {
  /** Text revealed inside the circle as it grows in. */
  text?: string;
  /** Circle diameter at full size, in px. */
  size?: number;
  className?: string;
}

/**
 * A "View Project"-style hover reveal: a filled circle grows in from zero
 * and magnetically follows the cursor within its own container (lerped via
 * requestAnimationFrame, not snapped directly to the pointer). Meant to be
 * layered `absolute inset-0` over a card's image — the container itself is
 * the hover/track surface, so it only activates while the cursor is over
 * that image, and the underlying Link still receives the click since
 * nothing here stops event propagation.
 */
export function MagneticReveal({ text = "View Project", size = 140, className }: MagneticRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mousePos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const frameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

    const animate = () => {
      currentPos.current.x = lerp(currentPos.current.x, mousePos.current.x, 0.15);
      currentPos.current.y = lerp(currentPos.current.y, mousePos.current.y, 0.15);

      if (circleRef.current) {
        circleRef.current.style.transform = `translate(${currentPos.current.x}px, ${currentPos.current.y}px) translate(-50%, -50%)`;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mousePos.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }, []);

  const handleMouseEnter = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    mousePos.current = point;
    currentPos.current = point;
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => setIsHovered(false), []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn("absolute inset-0 z-10 overflow-hidden", className)}
    >
      <div
        ref={circleRef}
        className="absolute left-0 top-0 flex items-center justify-center overflow-hidden rounded-full bg-fg"
        style={{
          width: isHovered ? size : 0,
          height: isHovered ? size : 0,
          transition: "width 0.5s cubic-bezier(0.33, 1, 0.68, 1), height 0.5s cubic-bezier(0.33, 1, 0.68, 1)",
          willChange: "transform, width, height",
        }}
      >
        <span className="whitespace-nowrap px-2 font-sans text-xs font-medium uppercase tracking-caption text-ink-950">
          {text}
        </span>
      </div>
    </div>
  );
}
