"use client";

import { KineticText } from "@/components/ui/kinetic-text";
import { Reveal } from "@/components/ui/reveal";
import HowItWorks, { type Step } from "@/components/ui/how-it-works";

const STEPS: Step[] = [
  {
    title: "Discover",
    description: "Digging into user needs, business context, and the real problem before jumping to solutions.",
    colorTheme: "orange",
  },
  {
    title: "Define",
    description: "Framing a clear point of view — what we're solving, for whom, and why it matters.",
    colorTheme: "blue",
  },
  {
    title: "Design",
    description: "Exploring directions and shaping high-fidelity screens grounded in that point of view.",
    colorTheme: "purple",
  },
  {
    title: "Test",
    description: "Validating decisions with real users and honest, unhurried iteration before anything ships.",
    colorTheme: "orange",
  },
  {
    title: "Deliver",
    description: "Partnering closely with engineering to ship every last detail with care.",
    colorTheme: "blue",
  },
];

export function DesignApproach() {
  return (
    <section className="relative bg-ink-950 px-6 py-24 text-fg md:px-12 md:py-40" aria-labelledby="design-approach-heading">
      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="mb-6 flex items-center justify-center gap-2 text-caption uppercase tracking-caption text-fg-muted">
            <span aria-hidden className="h-1 w-1 rounded-full bg-accent-500" />
            My Process
          </Reveal>

          <KineticText
            id="design-approach-heading"
            as="h2"
            className="text-[clamp(2.1rem,1.4rem+3.85vw,4.9rem)] font-display leading-[1.02] text-fg"
          >
            How I approach design
          </KineticText>

          <Reveal delay={0.15} className="mx-auto mt-6 max-w-xl text-body-lg text-fg-muted">
            A repeatable rhythm that keeps every project grounded in real problems, not just polished screens.
          </Reveal>
        </div>

        <HowItWorks features={STEPS} className="mt-20" />
      </div>
    </section>
  );
}
