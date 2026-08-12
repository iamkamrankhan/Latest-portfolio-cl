import Image from "next/image";
import { sora } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { AipscbEyebrow, vw } from "./shared";

const ROWS = [
  {
    logo: "/image/aipscb-website/benchmark-analysis/sports-authority-logo.png",
    name: "Sports Authority of India",
    works: "Structured navigation",
    doesnt: "Outdated UI, limited responsiveness",
  },
  {
    logo: "/image/aipscb-website/benchmark-analysis/khelo-india-logo.svg",
    name: "Khelo India",
    works: "Easy access to programs",
    doesnt: "Inconsistent layout",
  },
  {
    logo: "/image/aipscb-website/benchmark-analysis/ioc-logo.png",
    name: "International Olympic Committee",
    works: "Modern, responsive design",
    doesnt: "Content-heavy structure",
  },
];

function VerticalDivider({ src }: { src: string }) {
  return (
    <div className="relative hidden h-full w-px shrink-0 md:block">
      <Image src={src} alt="" fill className="object-cover" />
    </div>
  );
}

function HorizontalDivider() {
  return (
    <div className="relative h-px w-full shrink-0">
      <Image src="/image/aipscb-website/benchmark-analysis/divider-horizontal.svg" alt="" fill className="object-cover" />
    </div>
  );
}

export function AipscbBenchmarkAnalysis() {
  return (
    <section
      className="flex w-full flex-col items-start bg-white"
      style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100), gap: vw(80) }}
    >
      <div className="flex flex-col items-start" style={{ gap: vw(24) }}>
        <AipscbEyebrow label="Benchmark Analysis" delay={0.1} />
        <Reveal
          as="p"
          className={`${sora.className} max-w-3xl text-[clamp(0.9rem,0.8rem+0.5vw,1.125rem)] leading-[1.7] text-[#000413]`}
          delay={0.16}
          y={12}
        >
          Comparable government and sports platforms were analyzed to understand usability patterns, structural
          approaches, and design standards within similar ecosystems.
        </Reveal>
      </div>

      <Reveal className="w-full overflow-hidden rounded-2xl border border-[#eaecf0]" delay={0.24} y={14}>
        <div className="hidden h-[60px] w-full items-center bg-[#f9fafb] px-4 md:flex" style={{ gap: vw(40) }}>
          <p className={`${sora.className} flex-1 text-base font-semibold leading-[1.7] text-[#6b7280]`}>Platform</p>
          <VerticalDivider src="/image/aipscb-website/benchmark-analysis/divider-vertical.svg" />
          <p className={`${sora.className} w-[300px] text-base font-semibold leading-[1.7] text-[#6b7280]`}>What Works</p>
          <VerticalDivider src="/image/aipscb-website/benchmark-analysis/divider-vertical.svg" />
          <p className={`${sora.className} w-[350px] text-base font-semibold leading-[1.7] text-[#6b7280]`}>What Doesn&rsquo;t</p>
        </div>
        <div className="hidden md:block">
          <HorizontalDivider />
        </div>

        {ROWS.map((row, index) => (
          <div key={row.name}>
            {index > 0 && (
              <div className="hidden md:block">
                <HorizontalDivider />
              </div>
            )}
            <div className="hidden h-20 w-full items-center px-4 md:flex" style={{ gap: vw(40) }}>
              <div className="flex flex-1 items-center gap-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-[#eaecf0] bg-white">
                  <Image src={row.logo} alt="" fill className="object-contain p-2" />
                </div>
                <p className={`${sora.className} text-base font-semibold leading-[1.7] text-black`}>{row.name}</p>
              </div>
              <VerticalDivider src="/image/aipscb-website/benchmark-analysis/divider-row.svg" />
              <p className={`${sora.className} w-[300px] text-base leading-[1.7] text-black`}>{row.works}</p>
              <VerticalDivider src="/image/aipscb-website/benchmark-analysis/divider-row.svg" />
              <p className={`${sora.className} w-[350px] text-base leading-[1.7] text-black`}>{row.doesnt}</p>
            </div>

            <div className={`flex flex-col gap-3 p-4 md:hidden ${index > 0 ? "border-t border-[#eaecf0]" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-[#eaecf0] bg-white">
                  <Image src={row.logo} alt="" fill className="object-contain p-1.5" />
                </div>
                <p className={`${sora.className} text-sm font-semibold text-black`}>{row.name}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className={`${sora.className} text-xs font-semibold uppercase tracking-wide text-[#6b7280]`}>Works</p>
                <p className={`${sora.className} text-sm text-black`}>{row.works}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className={`${sora.className} text-xs font-semibold uppercase tracking-wide text-[#6b7280]`}>Doesn&rsquo;t</p>
                <p className={`${sora.className} text-sm text-black`}>{row.doesnt}</p>
              </div>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
