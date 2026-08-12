import Image from "next/image";
import { sora } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { AipscbEyebrow, vw } from "./shared";

const CALLOUTS = [
  { text: "Too many navigation menus. Overwhelming and hard to scan.", left: vw(22), top: vw(22), width: vw(186) },
  { text: "Weak visual hierarchy. Headline, subtext and CTAs don't have clear priority.", left: vw(22), top: vw(161), width: vw(186) },
  { text: "Multiple CTAs competing for attention. No clear primary action.", left: vw(31), top: vw(284), width: vw(177) },
  { text: "Background image + gradient overlay reduce text readability.", left: vw(481), top: vw(403), width: vw(209) },
  { text: "Decorative curved element adds visual noise without any clear purpose.", left: vw(970), top: vw(264), width: vw(182) },
  { text: "Large logo takes too much space and distracts from main message.", left: vw(982), top: vw(78), width: vw(177) },
];

function Callout({
  text,
  left,
  top,
  width,
  delay = 0,
}: {
  text: string;
  left: string;
  top: string;
  width: string;
  delay?: number;
}) {
  return (
    <Reveal
      className="absolute flex items-center justify-center rounded-xl border-2 border-[#eaecf0] bg-white"
      style={{ left, top, width, padding: vw(8) }}
      delay={delay}
      y={8}
    >
      <p className={`${sora.className} flex-1 text-[10px] leading-[1.7] text-[#000413]`}>{text}</p>
    </Reveal>
  );
}

export function AipscbUxAudit() {
  return (
    <section
      className="flex w-full flex-col items-start bg-white"
      style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100), gap: vw(80) }}
    >
      <AipscbEyebrow label="UX Audit" delay={0.1} />

      <Reveal className="relative hidden w-full lg:block" style={{ height: vw(461) }} delay={0.18} y={14}>
        <div className="absolute left-1/2 top-0 -translate-x-1/2" style={{ width: vw(683), height: vw(384) }}>
          <Image
            src="/image/aipscb-website/ux-audit/screenshot.png"
            alt="AIPSCB website hero screen with UX audit annotations"
            fill
            className="object-cover"
            sizes="60vw"
          />
        </div>

        <div className="absolute" style={{ left: vw(544), top: vw(256), width: vw(42), height: vw(147) }}>
          <Image src="/image/aipscb-website/ux-audit/line-01.svg" alt="" fill className="object-contain" />
        </div>
        <div className="absolute" style={{ left: vw(791), top: vw(302), width: vw(178.5), height: vw(4) }}>
          <Image src="/image/aipscb-website/ux-audit/line-02.svg" alt="" fill className="object-contain" />
        </div>
        <div className="absolute" style={{ left: vw(798.5), top: vw(116), width: vw(183), height: vw(25) }}>
          <Image src="/image/aipscb-website/ux-audit/line-03.svg" alt="" fill className="object-contain" />
        </div>
        <div
          className="absolute flex items-center justify-center"
          style={{ left: vw(209), top: vw(264), width: vw(109), height: vw(62) }}
        >
          <div className="w-full -scale-y-100 rotate-180">
            <Image src="/image/aipscb-website/ux-audit/line-04.svg" alt="" width={109} height={62} className="h-auto w-full" />
          </div>
        </div>
        <div
          className="absolute flex items-center justify-center"
          style={{ left: vw(208), top: vw(223), width: vw(110), height: vw(103) }}
        >
          <div className="w-full rotate-180">
            <Image src="/image/aipscb-website/ux-audit/line-05.svg" alt="" width={110} height={103} className="h-auto w-full" />
          </div>
        </div>
        <div
          className="absolute flex items-center justify-center"
          style={{ left: vw(208), top: vw(140), width: vw(110), height: vw(60) }}
        >
          <div className="w-full rotate-180">
            <Image src="/image/aipscb-website/ux-audit/line-06.svg" alt="" width={110} height={60} className="h-auto w-full" />
          </div>
        </div>
        <div
          className="absolute flex items-center justify-center"
          style={{ left: vw(208), top: vw(44), width: vw(216), height: vw(16) }}
        >
          <div className="w-full rotate-180">
            <Image src="/image/aipscb-website/ux-audit/line-07.svg" alt="" width={216} height={16} className="h-auto w-full" />
          </div>
        </div>

        {CALLOUTS.map((callout, index) => (
          <Callout key={callout.text} {...callout} delay={0.3 + index * 0.05} />
        ))}
      </Reveal>

      <Reveal className="flex w-full flex-col items-center gap-8 lg:hidden" delay={0.18} y={14}>
        <div className="relative w-full" style={{ aspectRatio: "683 / 384" }}>
          <Image
            src="/image/aipscb-website/ux-audit/screenshot.png"
            alt="AIPSCB website hero screen with UX audit annotations"
            fill
            className="rounded-2xl object-cover"
            sizes="100vw"
          />
        </div>
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          {CALLOUTS.map((callout, index) => (
            <Reveal
              key={callout.text}
              className="flex items-center rounded-xl border-2 border-[#eaecf0] bg-white p-3"
              delay={0.3 + index * 0.05}
              y={10}
            >
              <p className={`${sora.className} text-sm leading-[1.7] text-[#000413]`}>{callout.text}</p>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
