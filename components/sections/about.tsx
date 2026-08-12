"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site-config";
import { useCursor } from "@/hooks/use-cursor";
import { KineticText } from "@/components/ui/kinetic-text";
import { Reveal } from "@/components/ui/reveal";
import { EyeTracking } from "@/components/ui/eye-tracking";
import { CursorProvider, CursorDot, CursorFollow } from "@/components/ui/cursor-follow";

const facts = [
  { label: "Experience", value: "4+ Years" },
  { label: "Focus", value: "Product & UI/UX Design" },
  { label: "Availability", value: "Open to select projects" },
];

function useMeasuredSize(min = 240, max = 520) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(min);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setSize(Math.max(min, Math.min(width, max)));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [min, max]);

  return { ref, size };
}

export function About() {
  const { ref: eyeWrapperRef, size } = useMeasuredSize();
  const { setVariant } = useCursor();

  return (
    <section
      id="about"
      onMouseEnter={() => setVariant("hidden")}
      onMouseLeave={() => setVariant("default")}
      className="relative bg-white px-6 py-24 md:px-12 md:py-40"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:order-1 md:col-span-7">
          <KineticText
            id="about-heading"
            as="h2"
            className="max-w-2xl text-[clamp(2.1rem,1.4rem+3.85vw,4.9rem)] font-display leading-[1.02] text-ink-950"
          >
            About me
          </KineticText>

          <Reveal delay={0.15} className="mt-8 max-w-2xl text-body-lg text-neutral-600">
            A Product Designer passionate about creating intuitive digital experiences. With experience in
            sports-tech, SaaS, and enterprise products, I transform complex problems into simple,
            user-centered solutions that drive business growth and user satisfaction.
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-ink-950/10 pt-8 sm:grid-cols-3">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} delay={0.1 * index}>
                <p className="text-caption uppercase tracking-caption text-neutral-500">{fact.label}</p>
                <p className="mt-2 text-body-md text-ink-950">{fact.value}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="flex justify-center md:order-2 md:col-span-5">
          <div ref={eyeWrapperRef} className="mx-auto flex w-full max-w-[420px] items-center justify-center py-12">
            <EyeTracking
              eyeSize={size * 0.32}
              gap={size * 0.14}
              irisColor="#FF7A00"
              irisColorSecondary="#FFC285"
              pupilColor="#0A0A0A"
              scleraColor="#F5F3EF"
              variant="realistic"
            />
          </div>
        </div>
      </div>

      <CursorProvider>
        <CursorDot className="text-accent-500">
          <svg className="size-7" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
            <path
              fill="currentColor"
              d="M1.8 4.4 7 36.2c.3 1.8 2.6 2.3 3.6.8l3.9-5.7c1.7-2.5 4.5-4.1 7.5-4.3l6.9-.5c1.8-.1 2.5-2.4 1.1-3.5L5 2.5c-1.4-1.1-3.5 0-3.3 1.9Z"
            />
          </svg>
        </CursorDot>
        <CursorFollow
          align="bottom-right"
          sideOffset={18}
          className="rounded-full bg-accent-500 px-4 py-2 text-sm font-bold text-ink-950 shadow-lg"
        >
          Designer
        </CursorFollow>
      </CursorProvider>

      <p className="sr-only">
        {siteConfig.name} — {siteConfig.role}
      </p>
    </section>
  );
}
