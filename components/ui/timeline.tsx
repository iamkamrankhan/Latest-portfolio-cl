"use client";

import { useScroll, useTransform, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { KineticText } from "@/components/ui/kinetic-text";
import { Reveal } from "@/components/ui/reveal";

export interface TimelineEntry {
  title: string;
  content: ReactNode;
}

interface TimelineProps {
  data: TimelineEntry[];
  heading: string;
  description: string;
  headingId?: string;
}

export const Timeline = ({ data, heading, description, headingId }: TimelineProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full font-sans" ref={containerRef}>
      <div className="mx-auto max-w-7xl px-0 py-0">
        <KineticText
          id={headingId}
          as="h2"
          className="max-w-2xl text-[clamp(2.1rem,1.4rem+3.85vw,4.9rem)] font-display leading-[1.02] text-fg"
        >
          {heading}
        </KineticText>
        <Reveal
          delay={0.15}
          className="mt-6 max-w-full text-[clamp(0.875rem,0.7rem+0.7vw,1.25rem)] text-fg-muted md:max-w-[60vw]"
        >
          {description}
        </Reveal>
      </div>

      <div ref={ref} className="relative mx-auto max-w-7xl pb-10 pt-16">
        {data.map((item, index) => (
          <div key={index} className="flex justify-start pt-[28px] md:gap-10 md:pt-[90px]">
            <div className="sticky top-32 z-40 flex max-w-xs shrink-0 flex-col items-center self-start md:w-full md:max-w-sm md:flex-row lg:max-w-md">
              <div className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-ink-950 md:left-3">
                <div className="h-4 w-4 rounded-full border border-ink-border bg-ink-800 p-2" />
              </div>
              <h3 className="hidden text-xl font-display text-fg-muted md:block md:pl-20 md:text-4xl">
                {item.title}
              </h3>
            </div>

            <div className="w-full pl-20 pr-4 md:pl-4">
              <h3 className="mb-4 block text-left text-2xl font-display text-fg-muted md:hidden">{item.title}</h3>
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{ height: height + "px" }}
          className="absolute left-8 top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-ink-border to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] md:left-8"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-accent-600 from-[0%] via-accent-400 via-[10%] to-transparent"
          />
        </div>
      </div>
    </div>
  );
};
