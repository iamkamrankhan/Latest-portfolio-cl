"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { easePremium } from "@/lib/motion-tokens";

// Minimum time between word crossfades — keeps rapid progress jumps (real
// loads rarely land on every threshold cleanly) from starting a second
// crossfade before the first has finished, which would stack two words on
// top of each other.
const WORD_TRANSITION_MS = 650;

const WORD_STOPS = [
  { max: 20, label: "DESIGN" },
  { max: 40, label: "PROTOTYPE" },
  { max: 60, label: "CREATE" },
  { max: 80, label: "BUILD" },
  { max: 100, label: "DEPLOY" },
] as const;

function wordForProgress(value: number) {
  return (WORD_STOPS.find((stop) => value <= stop.max) ?? WORD_STOPS[WORD_STOPS.length - 1]).label;
}

interface PageLoaderProps {
  progress: MotionValue<number>;
}

export function PageLoader({ progress }: PageLoaderProps) {
  const reducedMotion = useReducedMotion();
  const rounded = useTransform(progress, (value) => Math.round(value));
  const [displayValue, setDisplayValue] = useState(0);
  const [word, setWord] = useState<string>(WORD_STOPS[0].label);
  const blurFilter = useTransform(progress, (value) => `blur(${(1 - value / 100) * 6}px)`);

  const lastWordChangeRef = useRef(0);
  const pendingWordRef = useRef<string | null>(null);
  const trailingTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const applyWord = (nextWord: string) => {
    setWord((current) => {
      if (current === nextWord) return current;

      const now = performance.now();
      const elapsed = now - lastWordChangeRef.current;

      if (elapsed >= WORD_TRANSITION_MS) {
        lastWordChangeRef.current = now;
        pendingWordRef.current = null;
        clearTimeout(trailingTimeoutRef.current);
        return nextWord;
      }

      // A crossfade is still playing — remember the latest target and let
      // it land once the current transition has had time to finish.
      pendingWordRef.current = nextWord;
      clearTimeout(trailingTimeoutRef.current);
      trailingTimeoutRef.current = setTimeout(() => {
        if (pendingWordRef.current) {
          lastWordChangeRef.current = performance.now();
          setWord(pendingWordRef.current);
          pendingWordRef.current = null;
        }
      }, WORD_TRANSITION_MS - elapsed);
      return current;
    });
  };

  useMotionValueEvent(rounded, "change", (value) => {
    setDisplayValue(value);
    applyWord(wordForProgress(value));
  });

  return (
    <motion.div
      className="fixed inset-0 z-[var(--z-loader)] flex flex-col justify-between overflow-hidden bg-[#050505] px-6 py-10 md:px-12 md:py-14"
      initial={false}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.85, ease: easePremium }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.035), transparent 62%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 220px 140px rgba(0,0,0,0.7)" }}
      />
      {!reducedMotion && (
        <div
          aria-hidden
          className="loader-grain pointer-events-none absolute -left-1/2 -top-1/2 h-[200%] w-[200%] opacity-[0.035] mix-blend-overlay"
        >
          <svg className="h-full w-full">
            <filter id="loader-noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#loader-noise)" />
          </svg>
        </div>
      )}

      <div className="relative z-10 flex justify-end">
        <motion.span
          style={reducedMotion ? undefined : { filter: blurFilter }}
          className="font-sans text-[36.4vw] font-light leading-none text-[#777] opacity-40 sm:text-[21vw] md:text-[11.2vw]"
        >
          {String(displayValue).padStart(2, "0")}%
        </motion.span>
      </div>

      <div className="relative z-10 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={word}
            initial={reducedMotion ? { opacity: 0 } : { y: "40%", opacity: 0, filter: "blur(6px)" }}
            animate={reducedMotion ? { opacity: 1 } : { y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={reducedMotion ? { opacity: 0 } : { y: "-40%", opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.6, ease: easePremium }}
            className="block font-display text-[30.8vw] font-extrabold leading-[0.82] tracking-tight text-fg sm:text-[19.6vw] md:text-[11.2vw]"
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
