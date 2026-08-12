import Image from "next/image";
import { sora } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { vw } from "./shared";

const TOOLS = [
  { label: "Figma", src: "/image/aipscb-website/overview/figma-icon.png", bg: "bg-white border border-[#eaecf0]" },
  { label: "Miro", src: "/image/aipscb-website/overview/miro-icon.png", bg: "bg-[#fd3]" },
];

const META = [
  { label: "Project Name", value: "AIPSCB Website" },
  { label: "Category", value: "Website Redesign" },
  { label: "Year", value: "2025" },
];

export function AipscbOverview() {
  return (
    <section
      className="flex w-full flex-col items-start bg-white"
      style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100), gap: vw(80) }}
    >
      <Reveal
        as="p"
        className={`${sora.className} w-full text-[clamp(1.25rem,1rem+1vw,1.875rem)] leading-[1.5]`}
        delay={0.1}
        y={12}
      >
        <span className="text-[#9ca3af]">Designed to bring structure to a fragmented digital experience</span>
        <span className="text-[#000413]">
          {" "}
          - this platform enables police personnel and administrators to seamlessly access, manage, and navigate
          sports events, records, and organizational updates with clarity and confidence.
        </span>
      </Reveal>

      <Reveal className="flex w-full flex-col items-start" style={{ gap: vw(12) }} delay={0.18} y={12}>
        <p className={`${sora.className} text-[clamp(1.4rem,1.1rem+1.2vw,2rem)] font-semibold leading-[1.2] text-[#000413]`}>
          Project Overview
        </p>
        <p className={`${sora.className} max-w-3xl text-[clamp(0.9rem,0.8rem+0.5vw,1.125rem)] leading-[1.7] text-[#6b7280]`}>
          Redesign of the AIPSCB website focused on fixing poor structure and navigation. Reduced navigation depth by
          ~40%, improving access to key information. Built a scalable, responsive system that enhances usability and
          reinforces authority.
        </p>
      </Reveal>

      <Reveal
        className="flex w-full flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
        delay={0.26}
        y={12}
      >
        <div className="flex flex-wrap items-start" style={{ gap: vw(100) }}>
          {META.map((item) => (
            <div key={item.label} className="flex flex-col items-start" style={{ gap: vw(8) }}>
              <p className={`${sora.className} text-[clamp(0.9rem,0.8rem+0.5vw,1.125rem)] font-light text-[#6b7280]`}>
                {item.label}
              </p>
              <p className={`${sora.className} whitespace-nowrap text-[clamp(0.9rem,0.8rem+0.5vw,1.125rem)] text-[#000413]`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-start" style={{ gap: vw(40) }}>
          {TOOLS.map((tool) => (
            <div key={tool.label} className="flex items-center" style={{ gap: vw(12) }}>
              <div
                className={`relative shrink-0 overflow-hidden rounded-xl ${tool.bg}`}
                style={{ width: vw(48), height: vw(48) }}
              >
                <div className="absolute" style={{ left: vw(7), top: vw(7), width: vw(32), height: vw(32) }}>
                  <Image src={tool.src} alt="" fill className="object-cover" />
                </div>
              </div>
              <p className={`${sora.className} whitespace-nowrap text-[clamp(1rem,0.85rem+0.6vw,1.25rem)] text-[#000413]`}>
                {tool.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
