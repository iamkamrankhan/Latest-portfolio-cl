"use client";

import { KineticText } from "@/components/ui/kinetic-text";
import { Reveal } from "@/components/ui/reveal";
import OrbitingCirclesGlobe from "@/components/ui/orbiting-circles-02";

export function AboutHero() {
  return (
    <section className="relative flex h-screen flex-col items-center overflow-hidden bg-ink-950 px-6 pt-32 text-center text-fg md:px-12 md:pt-36">
      <div className="shrink-0">
        <Reveal className="mb-6 flex items-center justify-center gap-2.5 text-caption uppercase tracking-caption text-fg-muted">
          <span className="relative flex h-[5.6px] w-[5.6px] shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-75" />
            <span className="relative inline-flex h-[5.6px] w-[5.6px] rounded-full bg-accent-500 shadow-[0_0_6px_2px_rgba(255,122,0,0.65)]" />
          </span>
          About Me
        </Reveal>

        <KineticText
          as="h1"
          className="mx-auto max-w-[21ch] text-[clamp(1.5rem,0.8rem+3.5vw,6.5rem)] font-display leading-[1.08] text-fg"
        >
          Designing products that solve real problems.
        </KineticText>
      </div>

      <div className="mt-12 w-full shrink-0">
        <OrbitingCirclesGlobe />
      </div>
    </section>
  );
}
