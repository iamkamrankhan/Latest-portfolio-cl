import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { AipscbEyebrow, vw } from "./shared";

const HELVETICA_STACK = '"Helvetica Neue", Helvetica, Arial, sans-serif';

export function AipscbTypography() {
  return (
    <section
      className="flex w-full flex-col items-start bg-[#07021e]"
      style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100), gap: vw(80) }}
    >
      <AipscbEyebrow label="Typography & Colors" variant="dark" delay={0.1} />

      <Reveal className="flex w-full items-center justify-center" delay={0.18} y={14}>
        <p
          className="bg-gradient-to-b from-white to-[rgba(7,2,30,0.5)] bg-clip-text text-[clamp(3rem,0.5rem+10vw,15.625rem)] font-bold leading-[1.1] text-transparent"
          style={{ fontFamily: HELVETICA_STACK }}
        >
          Helvetica
        </p>
      </Reveal>

      <Reveal
        className="flex w-full flex-col items-start gap-6 text-white sm:flex-row sm:items-start sm:justify-between"
        delay={0.26}
        y={14}
      >
        <p className="text-[clamp(0.9rem,0.8rem+0.5vw,1.125rem)] font-medium" style={{ fontFamily: HELVETICA_STACK }}>
          Light / Regular / Medium / Bold
        </p>
        <div className="flex flex-col items-start gap-2 text-[clamp(1rem,0.85rem+0.75vw,1.5rem)]" style={{ fontFamily: HELVETICA_STACK }}>
          <p className="uppercase">abcdefghijklmnopqrstuvwxyz</p>
          <p>abcdefghijklmnopqrstuvwxyz</p>
          <p>0123456789</p>
        </div>
      </Reveal>

      <Reveal className="relative w-full" style={{ maxWidth: vw(1200), aspectRatio: "1200 / 458" }} delay={0.34} y={14}>
        <Image
          src="/image/aipscb-website/typography/Color-palette.webp"
          alt="AIPSCB design system color palette"
          fill
          className="object-contain"
          sizes="(min-width: 1200px) 1200px, 100vw"
        />
      </Reveal>
    </section>
  );
}
