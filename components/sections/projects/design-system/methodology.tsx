import Image from "next/image";
import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { DashedBox, vw } from "./shared";

const BLOCKS = [
  {
    name: "Design Tokens",
    description: "Basic design variables that define visual design parameters (fonts, color, spacing)",
    icon: "/image/design-system/methodology/design-tokens.svg",
    iconWidth: 127,
    iconHeight: 116,
  },
  {
    name: "Atoms",
    description: "Basic building blocks such as icons, buttons and checkboxes.",
    icon: "/image/design-system/methodology/atoms.svg",
    iconWidth: 124,
    iconHeight: 124,
  },
  {
    name: "Molecules",
    description: "Simple combinations of atoms like input fields, search bars, and form groups.",
    icon: "/image/design-system/methodology/molecules.svg",
    iconWidth: 130,
    iconHeight: 122,
  },
  {
    name: "Organisms",
    description: "More complex components formed by combining molecules, such as cards and tables.",
    icon: "/image/design-system/methodology/organisms.svg",
    iconWidth: 122,
    iconHeight: 122,
  },
  {
    name: "Templates",
    description: "Layout structures that define the placement of components across pages.",
    icon: "/image/design-system/methodology/templates.svg",
    iconWidth: 116,
    iconHeight: 147,
  },
  {
    name: "Pages",
    description: "Final screens that showcase real content using templates.",
    icon: "/image/design-system/methodology/pages.svg",
    iconWidth: 115,
    iconHeight: 146,
  },
];

export function DsMethodology() {
  return (
    <section className="bg-[#000413]" style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(60), paddingBottom: vw(60) }}>
      <div className="flex w-full flex-col items-start" style={{ gap: vw(100) }}>
        <Reveal
          className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between"
          delay={0.1}
          y={14}
        >
          <div className="relative">
            <p className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-white`} style={{ fontSize: vw(60) }}>
              Using <span className="text-[#bd98f1]">Atomic</span>{" "}
            </p>
            <p className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-white`} style={{ fontSize: vw(60) }}>
              Design Methodology
            </p>
            <DashedBox
              className="border-[#bd98f1]"
              style={{ left: vw(176), top: vw(3.66), width: vw(238), height: vw(65) }}
            />
          </div>
          <p className={`${satoshi.className} text-[#d1d5db]`} style={{ fontSize: vw(18), maxWidth: vw(442), lineHeight: 1.5 }}>
            Inspired by Brad Frost&rsquo;s Atomic Design methodology, the system is structured into scalable building blocks—from atoms to pages—ensuring consistency, flexibility, and efficient product development.
          </p>
        </Reveal>

        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: vw(24) }}>
          {BLOCKS.map((block, index) => (
            <Reveal
              key={block.name}
              className="flex flex-col items-start overflow-hidden rounded-[24px] bg-[#151f2d]"
              style={{ gap: vw(24), padding: vw(24), height: vw(400) }}
              delay={0.18 + index * 0.05}
              y={14}
            >
              <div
                className="flex items-center justify-center rounded-[8px] border border-[#4b5563] bg-[#151f2d]"
                style={{ paddingLeft: vw(8), paddingRight: vw(8), paddingTop: vw(4), paddingBottom: vw(4) }}
              >
                <p className={`${satoshi.className} whitespace-nowrap font-medium text-[#f9fafb]`} style={{ fontSize: vw(16) }}>
                  {block.name}
                </p>
              </div>
              <p className={`${satoshi.className} text-[#d1d5db]`} style={{ fontSize: vw(18), lineHeight: 1.5 }}>
                {block.description}
              </p>
              <div className="relative flex flex-1 w-full items-center justify-center">
                <div className="relative" style={{ width: vw(block.iconWidth), height: vw(block.iconHeight) }}>
                  <Image src={block.icon} alt="" fill sizes={`${block.iconWidth}px`} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
