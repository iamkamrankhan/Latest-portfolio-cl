import Image from "next/image";
import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { DashedBox, vw } from "./shared";

const PARTNERS = [
  { name: "Figma", icon: "/image/design-system/overview/figma-icon.png" },
  { name: "Notion", icon: "/image/design-system/overview/notion-icon.png" },
];

export function DsOverview() {
  return (
    <section className="bg-white" style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(140) }}>
      <div className="flex w-full flex-col items-start" style={{ gap: vw(80) }}>
        <Reveal
          className="relative inline-flex items-center justify-center"
          style={{ paddingLeft: vw(12), paddingRight: vw(12), paddingTop: vw(4), paddingBottom: vw(4) }}
          delay={0.1}
          y={12}
        >
          <DashedBox style={{ inset: 0 }} />
          <p className={`${clashDisplay.className} whitespace-nowrap text-center font-semibold text-[#753fc9]`} style={{ fontSize: vw(18) }}>
            Overview
          </p>
        </Reveal>

        <Reveal
          as="p"
          className={`${satoshi.className} font-medium leading-[1.5] tracking-[-0.01em]`}
          style={{ fontSize: vw(32) }}
          delay={0.18}
          y={14}
        >
          <span className="text-[#000413]">This Design System was created to establish consistency and scalability across products. </span>
          <span className="text-[#6b7280]">It provides a unified set of foundations, components, and guidelines to streamline the design process, improve collaboration, and ensure cohesive user experiences.</span>
        </Reveal>

        <Reveal className="flex items-center" style={{ gap: vw(40) }} delay={0.26} y={14}>
          {PARTNERS.map((partner) => (
            <div key={partner.name} className="flex items-center" style={{ gap: vw(15) }}>
              <div className="flex items-center justify-center rounded-[12px] border border-[#eaecf0] bg-white" style={{ width: vw(48), height: vw(48) }}>
                <div className="relative" style={{ width: vw(32), height: vw(32) }}>
                  <Image src={partner.icon} alt={partner.name} fill className="object-contain" sizes="32px" />
                </div>
              </div>
              <p className={`${satoshi.className} whitespace-nowrap text-center font-medium text-[#000413]`} style={{ fontSize: vw(20) }}>
                {partner.name}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
