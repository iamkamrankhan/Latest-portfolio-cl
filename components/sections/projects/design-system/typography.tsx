import Image from "next/image";
import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { FoundationEyebrow, vw } from "./shared";

const LEFT_COL = [
  { src: "/image/design-system/typography/heading.png", alt: "Heading typography scale from H1 to H7", width: 616, height: 570 },
  { src: "/image/design-system/typography/button-typo.png", alt: "Button typography scale: Large, Medium, Small", width: 616, height: 305 },
];

const RIGHT_COL = [
  { src: "/image/design-system/typography/subheading.png", alt: "Subheading typography scale from S1 to S3", width: 552, height: 313 },
  { src: "/image/design-system/typography/body-typo.png", alt: "Body typography scale from B1 to B4", width: 552, height: 354 },
  { src: "/image/design-system/typography/caption-typo.png", alt: "Caption typography scale from C1 to C2", width: 552, height: 322 },
];

export function DsTypography() {
  return (
    <section className="bg-[#000413]" style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100) }}>
      <div className="flex w-full flex-col items-start" style={{ gap: vw(80) }}>
        <FoundationEyebrow number="02." label="// Typography" dark delay={0.1} />

        <Reveal className="relative flex w-full flex-col items-center justify-between gap-8 lg:flex-row" delay={0.18} y={14}>
          <div className="flex flex-col items-center justify-center">
            <p
              className={`${satoshi.className} whitespace-nowrap text-center font-medium leading-[1.2] tracking-[-0.02em] text-white`}
              style={{ fontSize: vw(160) }}
            >
              Satoshi
            </p>
            <div className="flex items-center justify-center" style={{ padding: `0 ${vw(8)}` }}>
              <p className={`${satoshi.className} whitespace-nowrap text-center font-medium text-[#eaecf0]`} style={{ fontSize: vw(18) }}>
                Light / Regular / Medium / Bold / Black
              </p>
            </div>
          </div>
          <div className={`${satoshi.className} flex flex-col items-start text-[#9ca3af]`} style={{ gap: vw(8), fontSize: vw(24) }}>
            <p className="uppercase">abcdefghijklmnopqrstuvwxyz</p>
            <p>abcdefghijklmnopqrstuvwxyz</p>
            <p>0123456789</p>
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute flex items-center justify-center border border-dashed border-[#bd98f1] bg-[rgba(45,59,79,0.7)]"
            style={{ left: "38%", top: vw(160), width: vw(213), height: vw(40.2), transform: "rotate(-9deg)" }}
          >
            {["-top-[3px] -left-[3px]", "-top-[3px] -right-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"].map((pos) => (
              <div key={pos} className={`absolute size-[8px] bg-[#bd98f1] ${pos}`} />
            ))}
            <p className={`${clashDisplay.className} whitespace-nowrap font-semibold text-[#bd98f1]`} style={{ fontSize: vw(32.6) }}>
              Typography
            </p>
          </div>
        </Reveal>

        <div className="flex w-full flex-col items-start gap-8 lg:flex-row" style={{ gap: vw(32) }}>
          <Reveal className="flex w-full flex-1 flex-col items-center justify-center" style={{ gap: vw(32) }} delay={0.26} y={14}>
            {LEFT_COL.map((card) => (
              <div key={card.src} className="relative w-full" style={{ aspectRatio: `${card.width} / ${card.height}` }}>
                <Image src={card.src} alt={card.alt} fill className="object-contain" sizes="(min-width: 1024px) 616px, 90vw" />
              </div>
            ))}
          </Reveal>
          <Reveal className="flex w-full flex-1 flex-col items-start justify-center" style={{ gap: vw(32) }} delay={0.32} y={14}>
            {RIGHT_COL.map((card) => (
              <div key={card.src} className="relative w-full" style={{ aspectRatio: `${card.width} / ${card.height}` }}>
                <Image src={card.src} alt={card.alt} fill className="object-contain" sizes="(min-width: 1024px) 552px, 90vw" />
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
