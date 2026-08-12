"use client";

import { motion } from "motion/react";
import { siteConfig } from "@/data/site-config";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useTypewriter } from "@/hooks/use-typewriter";
import { useIsLoaded } from "@/components/providers/loading-provider";
import { Reveal } from "@/components/ui/reveal";
import { AvailabilityBadge } from "@/components/ui/availability-badge";
import { TubesCursorBackground } from "@/components/ui/tubes-cursor";
import { WavyGrid } from "@/components/ui/wavy-grid";

const HEADLINE_WORDS = ["Kamran Khan", "Experience Designer", "Product Designer", "Creative Strategist"] as const;

export function Hero() {
  const reducedMotion = useReducedMotion();
  const isLoaded = useIsLoaded();
  const { text } = useTypewriter({ words: HEADLINE_WORDS, enabled: isLoaded });

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pb-10 pt-28 md:px-12 md:pt-32"
    >
      <WavyGrid className="z-0" />
      {!reducedMotion && <TubesCursorBackground className="z-[1] opacity-70 mix-blend-screen" />}

      <div className="relative z-10 -mt-8 flex flex-1 flex-col items-center justify-center text-center md:-mt-12">
        {/* Stable, non-animated heading for SEO/a11y — the typing rotation below is decorative */}
        <h1 className="sr-only">
          {siteConfig.name} — {siteConfig.role}
        </h1>

        {isLoaded && (
          <>
            <Reveal delay={0.1}>
              <AvailabilityBadge />
            </Reveal>

            <Reveal delay={0.25} className="mt-6 w-full">
              <div
                aria-hidden
                className="mx-auto max-w-5xl text-[clamp(2.75rem,1rem+8vw,8.5rem)] font-display leading-[1.02] tracking-tight text-fg"
              >
                {text}
                {!reducedMotion && (
                  <span className="typewriter-caret ml-1 inline-block w-[0.05em] translate-y-[0.05em] bg-fg align-middle text-[0.9em]">
                    &nbsp;
                  </span>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.7} y={16} className="mt-16 max-w-xl text-body-lg text-fg-muted md:mt-20">
              I&rsquo;m {siteConfig.name}, a {siteConfig.role.toLowerCase()} crafting cinematic, high-craft
              interfaces for teams who care about the details.
            </Reveal>
          </>
        )}
      </div>

      {isLoaded && (
        <Reveal delay={1.1} className="relative z-10 flex items-center justify-center gap-3 self-center">
          <span className="text-caption uppercase tracking-caption text-fg-muted">Scroll</span>
          <motion.span
            aria-hidden
            className="flex h-8 w-5 items-start justify-center rounded-full border border-ink-border p-1"
          >
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-accent-500"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.span>
        </Reveal>
      )}
    </section>
  );
}
