import Image from "next/image";
import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { vw } from "./shared";

const CARDS = [
  { label: "Buttons", src: "/image/design-system/components/buttons.webp", width: 1152, height: 324, full: true },
  { label: "Checkboxes", src: "/image/design-system/components/Checkbox.webp", width: 321, height: 197 },
  { label: "Radio Buttons", src: "/image/design-system/components/Radio Button.webp", width: 321, height: 197 },
  { label: "Toggles", src: "/image/design-system/components/Toggle.png", width: 382, height: 194 },
  { label: "Badges", src: "/image/design-system/components/Primary Badge.png", width: 1152, height: 336, full: true },
  { label: "Input Fields", src: "/image/design-system/components/Input Field.webp", width: 1152, height: 460, full: true },
  { label: "Paginations", src: "/image/design-system/components/Pagination.webp", width: 770, height: 143 },
  { label: "Tabs", src: "/image/design-system/components/Tabs.webp", width: 318, height: 132 },
];

function ComponentCard({ label, src, width, height }: (typeof CARDS)[number]) {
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
      <div className="relative w-full" style={{ aspectRatio: `${width} / ${height}` }}>
        <Image src={src} alt={`${label} component showcase`} fill className="object-contain" sizes="(min-width: 1024px) 1152px, 90vw" />
      </div>
    </div>
  );
}

export function DsDesignComponents() {
  const [buttons, checkboxes, radioButtons, toggles, badges, inputFields, pagination, tabs] = CARDS;

  return (
    <section className="relative overflow-hidden bg-white" style={{ paddingLeft: vw(120), paddingRight: vw(120), paddingTop: vw(100), paddingBottom: vw(64) }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0"
        style={{ height: vw(698), background: "linear-gradient(to bottom, #753fc9, rgba(255,255,255,0))", borderRadius: `${vw(60)} ${vw(60)} 0 0` }}
      />

      <div className="relative flex w-full flex-col items-start" style={{ gap: vw(80) }}>
        <Reveal
          className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-start lg:justify-between"
          delay={0.1}
          y={14}
        >
          <p className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-white`} style={{ fontSize: vw(60) }}>
            <span className="text-[#d2b8f7]">Design</span>  Components
          </p>
          <p className={`${satoshi.className} text-[#f9fafb]`} style={{ fontSize: vw(18), maxWidth: vw(433), lineHeight: 1.5 }}>
            Reusable components built on foundational elements to ensure consistency, scalability, and efficient design across products.
          </p>
        </Reveal>

        <div className="flex w-full flex-col items-start" style={{ gap: vw(24) }}>
          <Reveal className="w-full" delay={0.18} y={14}>
            <ComponentCard {...buttons} />
          </Reveal>

          <Reveal className="flex w-full flex-col items-start gap-6 lg:flex-row" style={{ gap: vw(16) }} delay={0.24} y={14}>
            <div className="w-full lg:flex-1"><ComponentCard {...checkboxes} /></div>
            <div className="w-full lg:flex-1"><ComponentCard {...radioButtons} /></div>
            <div className="w-full lg:flex-1"><ComponentCard {...toggles} /></div>
          </Reveal>

          <Reveal className="w-full" delay={0.3} y={14}>
            <ComponentCard {...badges} />
          </Reveal>
          <Reveal className="w-full" delay={0.36} y={14}>
            <ComponentCard {...inputFields} />
          </Reveal>

          <Reveal className="flex w-full flex-col items-start gap-6 lg:flex-row" style={{ gap: vw(16) }} delay={0.42} y={14}>
            <div className="w-full lg:flex-[818]"><ComponentCard {...pagination} /></div>
            <div className="w-full lg:flex-[366]"><ComponentCard {...tabs} /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
