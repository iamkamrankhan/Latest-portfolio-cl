"use client";

import { KineticText } from "@/components/ui/kinetic-text";
import { Reveal } from "@/components/ui/reveal";
import StackFeatureSection from "@/components/ui/stack-feature-section";

export function ToolsSection() {
  return (
    <section className="relative overflow-hidden bg-neutral-50 px-6 py-24 text-ink-950 md:px-12 md:py-40" aria-labelledby="tools-heading">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-950/10 px-4 py-1.5 text-caption uppercase tracking-caption text-neutral-500">
            Tools
          </Reveal>

          <KineticText
            id="tools-heading"
            as="h2"
            className="max-w-md text-[clamp(2.1rem,1.4rem+3.85vw,3.4rem)] font-display leading-[1.05] text-ink-950"
          >
            The tools behind the work
          </KineticText>

          <Reveal delay={0.15} className="mt-6 max-w-md text-body-lg text-neutral-600">
            The tools I use to shape ideas, design systems, build interfaces, and prepare polished final work.
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative w-full">
          <div className="h-[380px] w-full overflow-hidden rounded-[2rem] border border-ink-950/10 bg-ink-950 sm:h-[440px] md:h-[500px] md:rounded-[2.5rem]">
            <StackFeatureSection />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
