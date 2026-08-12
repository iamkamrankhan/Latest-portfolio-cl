import Image from "next/image";
import { sora } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { AipscbEyebrow, vw } from "./shared";

const GOALS = [
  {
    title: "Establish a clear information architecture",
    description: "Structure content into logical groups to improve clarity and reduce search effort",
  },
  {
    title: "Simplify navigation and user flows",
    description: "Create intuitive pathways to help users access key sections quickly and efficiently",
  },
  {
    title: "Improve content hierarchy and discoverability",
    description: "Design scannable layouts that allow users to find relevant information at a glance",
  },
  {
    title: "Build a scalable and consistent design system",
    description: "Ensure visual and functional consistency while supporting future content expansion",
  },
  {
    title: "Enable a fully responsive experience",
    description: "Optimize the platform across devices to ensure accessibility and usability everywhere",
  },
  {
    title: "Reduce cognitive load and improve task efficiency",
    description: "Minimize friction by making interactions simple, predictable, and fast",
  },
];

export function AipscbGoals() {
  return (
    <section
      className="flex w-full flex-col items-start bg-white"
      style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100), gap: vw(80) }}
    >
      <AipscbEyebrow label="Goals / Objectives" delay={0.1} />

      <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: vw(32) }}>
        {GOALS.map((goal, index) => (
          <Reveal
            key={goal.title}
            className="flex flex-col items-start rounded-3xl bg-[#f9fafb]"
            style={{ padding: vw(24), gap: vw(12) }}
            delay={0.18 + index * 0.05}
            y={12}
          >
            <div className="flex items-center" style={{ gap: vw(12) }}>
              <span className="relative size-5 shrink-0 rotate-90">
                <Image src="/image/aipscb-website/shared/polygon-arrow.svg" alt="" fill className="object-contain" />
              </span>
              <p className={`${sora.className} text-[clamp(1rem,0.85rem+0.6vw,1.125rem)] font-semibold leading-[1.7] text-[#000413]`}>
                {goal.title}
              </p>
            </div>
            <p
              className={`${sora.className} w-full text-[clamp(0.85rem,0.75rem+0.4vw,1rem)] leading-[1.7] text-[#6b7280]`}
              style={{ paddingLeft: vw(32) }}
            >
              {goal.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
