import Image from "next/image";
import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { DashedBox, FoundationEyebrow, vw } from "./shared";

export function DsIconSet() {
  return (
    <section className="bg-white" style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100) }}>
      <div className="flex w-full flex-col items-start" style={{ gap: vw(80) }}>
        <FoundationEyebrow number="03." label="// Icon" delay={0.1} />

        <Reveal
          className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between"
          delay={0.18}
          y={14}
        >
          <div className="relative">
            <p className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-[#000413]`} style={{ fontSize: vw(60) }}>
              <span className="text-[#753fc9]">Icon</span>  Set
            </p>
            <DashedBox style={{ left: 0, top: vw(4.66), width: vw(140), height: vw(65) }} />
          </div>
          <p className={`${satoshi.className} text-[#4b5563]`} style={{ fontSize: vw(18), maxWidth: vw(389), lineHeight: 1.5 }}>
            Consistent iconography enhances usability and visual clarity.
          </p>
        </Reveal>

        <Reveal className="relative w-full" style={{ aspectRatio: "1200 / 976" }} delay={0.26} y={14}>
          <Image
            src="/image/design-system/icon-set/Icons-set.webp"
            alt="Icon set showing directional, status, communication, commerce, and file-type icons in a grid"
            fill
            className="object-contain"
            sizes="(min-width: 1200px) 1200px, 90vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
