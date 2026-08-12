import Image from "next/image";
import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { DashedBox, FoundationEyebrow, vw } from "./shared";

export function DsCornerRadius() {
  return (
    <section className="bg-[#000413]" style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100) }}>
      <div className="flex w-full flex-col items-start" style={{ gap: vw(80) }}>
        <FoundationEyebrow number="05." label="// Radius" dark delay={0.1} />

        <Reveal
          className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-start lg:justify-between"
          delay={0.18}
          y={14}
        >
          <div className="relative">
            <p className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-white`} style={{ fontSize: vw(60) }}>
              Corner  <span className="text-[#bd98f1]">Radius</span>
            </p>
            <DashedBox className="border-[#bd98f1]" style={{ left: vw(230), top: vw(5.66), width: vw(218), height: vw(65) }} />
          </div>
          <p className={`${satoshi.className} text-[#d1d5db]`} style={{ fontSize: vw(18), maxWidth: vw(364), lineHeight: 1.5 }}>
            Corner radius ensures visual consistency and creates a cohesive, modern look across components and layouts.
          </p>
        </Reveal>

        <Reveal className="relative w-full overflow-hidden rounded-[24px]" style={{ aspectRatio: "1200 / 608" }} delay={0.26} y={14}>
          <Image
            src="/image/design-system/corner-radius/Corner-radius.webp"
            alt="Corner radius scale from sm (2px) to full (999px)"
            fill
            className="object-contain"
            sizes="(min-width: 1200px) 1200px, 90vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
