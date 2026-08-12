import Image from "next/image";
import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { DashedBox, FoundationEyebrow, vw } from "./shared";

export function DsSpacing() {
  return (
    <section className="bg-white" style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100) }}>
      <div className="flex w-full flex-col items-start" style={{ gap: vw(80) }}>
        <FoundationEyebrow number="06." label="// Spacing" delay={0.1} />

        <Reveal
          className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-start lg:justify-between"
          delay={0.18}
          y={14}
        >
          <div className="relative">
            <p className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-[#000413]`} style={{ fontSize: vw(60) }}>
              Spacing  <span className="text-[#753fc9]">System</span>
            </p>
            <DashedBox style={{ left: vw(251), top: vw(5.66), width: vw(247), height: vw(65) }} />
          </div>
          <p className={`${satoshi.className} text-[#4b5563]`} style={{ fontSize: vw(18), maxWidth: vw(458), lineHeight: 1.5 }}>
            A consistent spacing system based on the 4-point grid ensures balanced layouts, predictable spacing, and scalable design across all components and screens.
          </p>
        </Reveal>

        <div className="flex w-full flex-col items-start gap-8 lg:flex-row" style={{ gap: vw(24) }}>
          <Reveal className="relative w-full lg:flex-[461]" style={{ aspectRatio: "461 / 437" }} delay={0.26} y={14}>
            <Image
              src="/image/design-system/spacing/typo-space.webp"
              alt="Typography component annotated with 4-point grid padding measurements"
              fill
              className="object-contain"
              sizes="(min-width: 1024px) 461px, 90vw"
            />
          </Reveal>
          <Reveal className="relative w-full lg:flex-[715]" style={{ aspectRatio: "715 / 644" }} delay={0.32} y={14}>
            <Image
              src="/image/design-system/spacing/padding-space.webp"
              alt="Padding scale from 0px to 40px shown as a bar chart"
              fill
              className="object-contain"
              sizes="(min-width: 1024px) 715px, 90vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
