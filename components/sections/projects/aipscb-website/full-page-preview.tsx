import Image from "next/image";
import { sora } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { vw } from "./shared";

export function AipscbFullPagePreview() {
  return (
    <section
      className="flex w-full flex-col items-center bg-white"
      style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100), gap: vw(80) }}
    >
      <Reveal
        as="p"
        className={`${sora.className} text-[clamp(2rem,1.3rem+2.8vw,3.75rem)] font-semibold leading-[1.7] text-black`}
        delay={0.1}
        y={12}
      >
        Full Page Preview
      </Reveal>

      <Reveal className="relative w-full" style={{ maxWidth: vw(1200), aspectRatio: "2456 / 12429" }} delay={0.2} y={14}>
        <Image
          src="/image/aipscb-website/full-page-preview/Landing Page01.webp"
          alt="Full-page preview of the redesigned AIPSCB website"
          fill
          className="object-contain"
          sizes="(min-width: 1200px) 1200px, 100vw"
        />
      </Reveal>
    </section>
  );
}
