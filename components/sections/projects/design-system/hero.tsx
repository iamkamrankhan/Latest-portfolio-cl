import Image from "next/image";
import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

const PANELS = [
  {
    key: "icons",
    x: -9,
    y: 487,
    width: 1579.354,
    height: 1038.465,
    boxHeight: 840.486,
    imageHeightPct: 246.54,
    src: "/image/design-system/hero/icons-panel.png",
    intrinsicWidth: 2372,
    intrinsicHeight: 4096,
    alt: "Icon set preview panel",
    shadow: "0px 32px 64px -12px rgba(16,24,40,0.14)",
    rounded: false,
  },
  {
    key: "colors",
    x: 360,
    y: 521.583,
    width: 1543.928,
    height: 977.106,
    boxHeight: 769.634,
    imageHeightPct: 124.74,
    src: "/image/design-system/hero/colors-panel.png",
    intrinsicWidth: 4096,
    intrinsicHeight: 3277,
    alt: "Colors system preview panel",
    shadow: "-13px -3px 80px 0px rgba(0,0,0,0.02), 0px 32px 64px -12px rgba(16,24,40,0.14)",
    rounded: true,
  },
  {
    key: "typography",
    x: 748,
    y: 562.583,
    width: 1463.388,
    height: 837.606,
    boxHeight: 608.553,
    imageHeightPct: 354.71,
    src: "/image/design-system/hero/typography-panel.png",
    intrinsicWidth: 2277,
    intrinsicHeight: 4096,
    alt: "Typography scale preview panel",
    shadow: "-13px -3px 80px 0px rgba(0,0,0,0.02), 0px 32px 64px -12px rgba(16,24,40,0.14)",
    rounded: false,
  },
];

const vw = (px: number) => `${(px / 1440) * 100}vw`;

const PILLS = [
  { label: "Auto Layout", dark: true },
  { label: "Components", dark: true },
  { label: "Library", dark: true },
];

export function DsHero() {
  return (
    <section className="relative overflow-hidden bg-[#000413]" style={{ height: vw(1126.34) }}>
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{ left: vw(-311), top: vw(392), width: vw(1694), height: vw(1022) }}
      >
        <Image src="/image/design-system/hero/background-blur.svg" alt="" fill className="object-contain" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{ left: 0, top: 0, width: vw(1440), height: vw(310) }}
      >
        <Image src="/image/design-system/hero/hero-bg-pattern.png" alt="" fill className="object-cover" priority />
      </div>

      {PANELS.map((panel) => (
        <div
          key={panel.key}
          aria-hidden
          className="pointer-events-none absolute flex items-center justify-center"
          style={{ left: vw(panel.x), top: vw(panel.y), width: vw(panel.width), height: vw(panel.height) }}
        >
          <div style={{ transform: "rotate(-15deg) scaleY(0.97) skewX(15deg)" }}>
            <div
              className={`relative overflow-hidden ${panel.rounded ? "rounded-[0.56vw]" : ""}`}
              style={{ width: vw(1200), height: vw(panel.boxHeight), boxShadow: panel.shadow }}
            >
              <Image
                src={panel.src}
                alt={panel.alt}
                width={panel.intrinsicWidth}
                height={panel.intrinsicHeight}
                className="absolute left-0 top-0 max-w-none object-cover object-top"
                style={{ height: `${panel.imageHeightPct}%`, width: "100%" }}
                sizes="1200px"
              />
            </div>
          </div>
        </div>
      ))}

      <Reveal
        className="absolute flex flex-col items-center"
        style={{ left: vw(230.75), top: vw(208), width: vw(978.5), gap: vw(48) }}
        delay={0.15}
        y={14}
      >
        <div className="relative w-full" style={{ height: vw(185) }}>
          <div className="absolute left-0 flex items-center" style={{ top: vw(4), gap: vw(24) }}>
            <p
              className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-white`}
              style={{ fontSize: vw(128) }}
            >
              Design
            </p>
            <div
              className="flex items-center justify-center border-2 border-dashed border-[#753fc9]"
              style={{ padding: vw(10) }}
            >
              <p
                className={`${clashDisplay.className} whitespace-nowrap font-semibold leading-none text-[#753fc9]`}
                style={{ fontSize: vw(128) }}
              >
                System
              </p>
            </div>
          </div>
          {[
            { left: 458, top: 176 },
            { left: 968.5, top: 176 },
            { left: 969, top: 1 },
            { left: 458, top: 1 },
          ].map((corner) => (
            <div
              key={`${corner.left}-${corner.top}`}
              aria-hidden
              className="absolute bg-[#753fc9]"
              style={{ left: vw(corner.left), top: vw(corner.top), width: vw(8), height: vw(8) }}
            />
          ))}
        </div>

        <div className="flex items-center" style={{ gap: vw(16) }}>
          {PILLS.map((pill) => (
            <div
              key={pill.label}
              className="relative flex shrink-0 items-center justify-center overflow-hidden border border-[rgba(64,64,64,0.5)]"
              style={{
                paddingLeft: vw(32),
                paddingRight: vw(32),
                paddingTop: vw(12),
                paddingBottom: vw(12),
                borderRadius: vw(20),
                boxShadow: "-2px 4px 10px 0px rgba(145,145,145,0.05), -7px 17px 18px 0px rgba(145,145,145,0.04), -15px 37px 24px 0px rgba(145,145,145,0.03)",
              }}
            >
              <div
                aria-hidden
                className={`absolute inset-0 backdrop-blur-[10px] ${pill.dark ? "bg-white/10" : "bg-[rgba(31,28,28,0.1)]"}`}
              />
              <p
                className={`${satoshi.className} relative whitespace-nowrap text-center font-medium leading-[1.2] tracking-[0.02em] ${pill.dark ? "text-white" : "text-black"}`}
                style={{ fontSize: vw(18) }}
              >
                {pill.label}
              </p>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[inherit]"
                style={{ boxShadow: "inset 0px -3px 4px 0px rgba(255,255,255,0.15), inset 0px 3px 4px 0px rgba(255,255,255,0.15)" }}
              />
            </div>
          ))}
        </div>
      </Reveal>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0px -1px 60px 0px rgba(0,0,0,0.05)" }}
      />
    </section>
  );
}
