"use client";

import { Sparkles, PenTool, Layers, Target, type LucideIcon } from "lucide-react";
import { KineticText } from "@/components/ui/kinetic-text";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { cn } from "@/lib/utils";

interface Principle {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const PRINCIPLES: Principle[] = [
  {
    number: "01",
    title: "Clarity first",
    description: "Good design should make a product easier to use, not harder to understand.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Purposeful details",
    description: "Every layout, interaction, and micro-detail should earn its place in the experience.",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Systems thinking",
    description: "I build design systems that stay usable, flexible, and consistent as products scale.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Thoughtful execution",
    description: "The final result should feel polished, intentional, and ready to ship with confidence.",
    icon: Target,
  },
];

export function Principles() {
  return (
    <section className="relative bg-white px-6 py-24 text-ink-950 md:px-12 md:py-40" aria-labelledby="principles-heading">
      <div className="mx-auto max-w-[1400px] text-center">
        <Reveal className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-950/10 px-4 py-1.5 text-caption uppercase tracking-caption text-neutral-500">
          Principles
        </Reveal>

        <KineticText
          id="principles-heading"
          as="h2"
          className="mx-auto max-w-2xl text-[clamp(2.1rem,1.4rem+3.85vw,4.9rem)] font-display leading-[1.02] text-ink-950"
        >
          The values behind my work
        </KineticText>

        <Reveal delay={0.15} className="mx-auto mt-6 max-w-xl text-body-lg text-neutral-600">
          A few simple principles guide every project, from early direction to final execution.
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((principle, index) => {
            const isHighlighted = index === 1;
            const Icon = principle.icon;

            return (
              <Reveal key={principle.number} delay={0.1 * index} className="h-full">
                <TiltCard
                  tiltLimit={12}
                  scale={1.03}
                  className={cn(
                    "flex h-full flex-col rounded-2xl border p-6",
                    isHighlighted ? "border-ink-950 bg-ink-950 text-fg" : "border-ink-950/10 bg-white text-ink-950",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl",
                        isHighlighted ? "bg-fg/10" : "bg-ink-950/5",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className={cn("text-caption", isHighlighted ? "text-fg-muted" : "text-neutral-400")}>
                      {principle.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-body-lg font-semibold">{principle.title}</h3>
                  <p className={cn("mt-3 text-body-md", isHighlighted ? "text-fg-muted" : "text-neutral-600")}>
                    {principle.description}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
