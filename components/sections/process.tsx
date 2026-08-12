"use client";

import { CloudSun, Home, Plane, Waves } from "lucide-react";
import { KineticText } from "@/components/ui/kinetic-text";
import { Reveal } from "@/components/ui/reveal";
import { KineticHoverList, type KineticListItem } from "@/components/ui/kinetic-hover-list";

const steps: KineticListItem[] = [
  {
    id: "01",
    title: "Asian Aquatics",
    description: "Validate with real users, iterate on friction points, and stress-test edge cases.",
    color: "#FB7185",
    icon: Waves,
    image: "/image/Mobile-design/Asian-aquatics.webp",
  },
  {
    id: "02",
    title: "38th National Games",
    description: "Explore, prototype, and refine — from low-fidelity wireframes to polished, production-ready UI.",
    color: "#8B5CF6",
    icon: CloudSun,
  },
  {
    id: "03",
    title: "E-com App",
    description: "Frame the right problem with clear goals, user flows, and success metrics before any pixels move.",
    color: "#38BDF8",
    icon: Home,
    image: "/image/Mobile-design/E-com_design.webp",
  },
  {
    id: "04",
    title: "Travel Booking",
    description:
      "Understand the problem space through research, stakeholder interviews, and competitive analysis.",
    color: "#FF7A00",
    icon: Plane,
    image: "/image/Mobile-design/Booking-design.webp",
  },
];

export function Process() {
  return (
    <section id="process" className="relative px-6 py-24 md:px-20 md:py-40" aria-labelledby="process-heading">
      <div className="w-full">
        <KineticText
          id="process-heading"
          as="h2"
          className="max-w-2xl text-[clamp(2.1rem,1.4rem+3.85vw,4.9rem)] font-display leading-[1.02] text-fg"
        >
          Mobile Designs
        </KineticText>

        <Reveal
          delay={0.15}
          className="mt-6 max-w-full text-[clamp(0.875rem,0.7rem+0.7vw,1.25rem)] text-fg-muted md:max-w-[60vw]"
        >
          I create digital surfaces that are visually compelling, strategically aligned, and optimized for both
          users and business growth.
        </Reveal>

        <KineticHoverList items={steps} className="mt-16" />
      </div>
    </section>
  );
}
