import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { DashedBox, FoundationEyebrow, vw } from "./shared";

const DROP_SHADOWS = [
  { name: "Shadow-xs", shadow: "0px 1px 2px 0px rgba(16,24,40,0.05)" },
  { name: "Shadow-sm", shadow: "0px 1px 3px 0px rgba(16,24,40,0.1), 0px 1px 2px 0px rgba(16,24,40,0.06)" },
  { name: "Shadow-md", shadow: "0px 4px 8px -2px rgba(16,24,40,0.1), 0px 2px 4px -2px rgba(16,24,40,0.06)" },
  { name: "Shadow-lg", shadow: "0px 12px 16px -4px rgba(16,24,40,0.08), 0px 4px 6px -2px rgba(16,24,40,0.03)" },
  { name: "Shadow-xl", shadow: "0px 20px 24px -4px rgba(16,24,40,0.08), 0px 8px 8px -4px rgba(16,24,40,0.03)" },
  { name: "Shadow-2xl", shadow: "0px 24px 48px -12px rgba(16,24,40,0.18)" },
  { name: "Shadow-3xl", shadow: "0px 32px 64px -12px rgba(16,24,40,0.14)" },
];

const FLAT_SHADOWS = [
  { name: "Shadow-xs", shadow: "0px 0px 8px 0px rgba(16,24,40,0.05)" },
  { name: "Shadow-sm", shadow: "0px 0px 12px 0px rgba(16,24,40,0.08)" },
  { name: "Shadow-md", shadow: "0px 0px 18px 0px rgba(16,24,40,0.08)" },
  { name: "Shadow-lg", shadow: "0px 0px 24px 0px rgba(16,24,40,0.1)" },
  { name: "Shadow-xl", shadow: "0px 0px 30px 0px rgba(16,24,40,0.12)" },
  { name: "Shadow-2xl", shadow: "0px 0px 48px 0px rgba(16,24,40,0.12)" },
  { name: "Shadow-3xl", shadow: "0px 0px 64px 0px rgba(16,24,40,0.14)" },
];

function ShadowRow({ label, items }: { label: string; items: { name: string; shadow: string }[] }) {
  return (
    <div
      className="flex w-full flex-col items-start rounded-[24px] border border-[#f3f4f6] bg-white"
      style={{ gap: vw(24), padding: vw(24) }}
    >
      <div
        className="flex items-center justify-center rounded-[8px] border border-[#d1d5db] bg-white"
        style={{ paddingLeft: vw(8), paddingRight: vw(8), paddingTop: vw(4), paddingBottom: vw(4) }}
      >
        <p className={`${satoshi.className} whitespace-nowrap text-[#000413]`} style={{ fontSize: vw(16) }}>
          {label}
        </p>
      </div>
      <div className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7" style={{ gap: vw(16) }}>
        {items.map((item) => (
          <div
            key={item.name}
            className="flex flex-col items-center justify-center overflow-hidden rounded-[16px] border border-[#eaecf0] bg-white"
            style={{ height: vw(150), paddingLeft: vw(8), paddingRight: vw(8), paddingTop: vw(16), paddingBottom: vw(16), boxShadow: item.shadow }}
          >
            <p className={`${satoshi.className} whitespace-nowrap text-[#000413]`} style={{ fontSize: vw(14) }}>
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DsShadows() {
  return (
    <section className="bg-white" style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(100) }}>
      <div className="flex w-full flex-col items-start" style={{ gap: vw(80) }}>
        <FoundationEyebrow number="04." label="// Shadow" delay={0.1} />

        <Reveal
          className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-start lg:justify-between"
          delay={0.18}
          y={14}
        >
          <div className="relative">
            <p className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-[#000413]`} style={{ fontSize: vw(60) }}>
              Shadows &  <span className="text-[#753fc9]">Effects</span>
            </p>
            <DashedBox style={{ left: vw(342), top: vw(5.34), width: vw(232), height: vw(65) }} />
          </div>
          <p className={`${satoshi.className} text-[#4b5563]`} style={{ fontSize: vw(18), maxWidth: vw(389), lineHeight: 1.5 }}>
            Shadows define depth and hierarchy, helping users understand elevation, focus, and interactive elements across the interface.
          </p>
        </Reveal>

        <div className="flex w-full flex-col items-start" style={{ gap: vw(16) }}>
          <Reveal className="w-full" delay={0.26} y={14}>
            <ShadowRow label="Drop Shadow" items={DROP_SHADOWS} />
          </Reveal>
          <Reveal className="w-full" delay={0.32} y={14}>
            <ShadowRow label="Flat Shadow" items={FLAT_SHADOWS} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
