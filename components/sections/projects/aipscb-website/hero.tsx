import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { vw } from "./shared";

export function AipscbHero() {
  return (
    <section
      className="relative flex w-full items-center justify-center bg-white"
      style={{ height: vw(755), padding: vw(20) }}
    >
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[32px] bg-[#060313]">
        <div
          aria-hidden
          className="pointer-events-none absolute"
          style={{ left: vw(61), top: vw(370), width: vw(1266), height: vw(690) }}
        >
          <div className="absolute" style={{ inset: "-43.48% -23.7%" }}>
            <Image src="/image/aipscb-website/hero/background-shadow.svg" alt="" fill className="object-contain" />
          </div>
        </div>

        <Reveal className="relative h-full shrink-0" style={{ width: vw(1253) }} delay={0.15} y={14}>
          <Image
            src="/image/aipscb-website/hero/hero-image.webp"
            alt="AIPSCB website redesign — hero screen"
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1440px) 1253px, 87vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
