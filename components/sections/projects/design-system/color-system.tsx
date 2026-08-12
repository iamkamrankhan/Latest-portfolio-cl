import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { ColorSwatch, DashedBox, FoundationEyebrow, SwatchCard, vw } from "./shared";

const PURPLE = [
  ["50", "#F4EEFD"], ["100", "#E6D7FB"], ["200", "#D2B8F7"], ["300", "#BD98F1"], ["400", "#A875EB"],
  ["500", "#753FC9"], ["600", "#6939B5"], ["700", "#5C32A0"], ["800", "#4E2A89"], ["900", "#3F2271"],
] as const;

const GRAY = [
  ["50", "#F9FAFB"], ["100", "#F3F4F6"], ["200", "#EAECF0"], ["300", "#D1D5DB"], ["400", "#9CA3AF"],
  ["500", "#6B7280"], ["600", "#4B5563"], ["700", "#2D3747"], ["800", "#151F2D"], ["900", "#000413"],
] as const;

const STATUS_GROUPS = [
  { label: "Highlight", swatches: [["50", "#FFF5CC"], ["200", "#FFE066"], ["500", "#FFCC00"]] },
  { label: "Success", swatches: [["50", "#DBEDE0"], ["200", "#B7DBC1"], ["500", "#4AA564"]] },
  { label: "Warning", swatches: [["50", "#FFEDCC"], ["200", "#FFC966"], ["500", "#FFA500"]] },
  { label: "Alert", swatches: [["50", "#F4D4D4"], ["200", "#DD7E7E"], ["500", "#C62828"]] },
] as const;

export function DsColorSystem() {
  return (
    <section className="bg-white" style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100) }}>
      <div className="flex w-full flex-col items-start" style={{ gap: vw(80) }}>
        <FoundationEyebrow number="01." label="// Color" delay={0.1} />

        <Reveal
          className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between"
          delay={0.18}
          y={14}
        >
          <div className="relative">
            <p className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-[#000413]`} style={{ fontSize: vw(60) }}>
              <span className="text-[#753fc9]">Colors</span>  System
            </p>
            <DashedBox style={{ left: vw(8), top: vw(4.68), width: vw(214), height: vw(65) }} />
          </div>
          <p className={`${satoshi.className} text-[#4b5563]`} style={{ fontSize: vw(18), maxWidth: vw(389), lineHeight: 1.5 }}>
            A consistent color palette ensures visual harmony and clear communication across interfaces.
          </p>
        </Reveal>

        <div className="flex w-full flex-col items-start" style={{ gap: vw(16) }}>
          <Reveal className="w-full" delay={0.26} y={14}>
            <SwatchCard label="Purple">
              <div className="flex w-full items-start" style={{ gap: vw(12) }}>
                {PURPLE.map(([name, hex]) => (
                  <ColorSwatch key={name} name={name} hex={hex} />
                ))}
              </div>
            </SwatchCard>
          </Reveal>

          <Reveal className="w-full" delay={0.32} y={14}>
            <SwatchCard label="Gray">
              <div className="flex w-full items-start" style={{ gap: vw(12) }}>
                {GRAY.map(([name, hex]) => (
                  <ColorSwatch key={name} name={name} hex={hex} />
                ))}
              </div>
            </SwatchCard>
          </Reveal>

          <Reveal className="flex w-full flex-col items-start sm:flex-row" style={{ gap: vw(16) }} delay={0.38} y={14}>
            {STATUS_GROUPS.map((group) => (
              <div key={group.label} className="w-full flex-1">
                <SwatchCard label={group.label}>
                  <div className="flex items-start" style={{ gap: vw(12) }}>
                    {group.swatches.map(([name, hex]) => (
                      <ColorSwatch key={name} name={name} hex={hex} narrow />
                    ))}
                  </div>
                </SwatchCard>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
