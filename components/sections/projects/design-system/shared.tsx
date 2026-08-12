import type { CSSProperties, ReactNode } from "react";
import { clashDisplay, satoshi } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

// Figma frame is 1440px wide — every section converts its absolute pixel
// values to vw off that baseline so the whole page scales proportionally
// while preserving the desktop composition at any viewport width.
export const vw = (px: number) => `${(px / 1440) * 100}vw`;

const CORNERS = ["-top-[3px] -left-[3px]", "-top-[3px] -right-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"] as const;

export function DashedBox({ style, className = "" }: { style?: CSSProperties; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute border border-dashed border-[#753fc9] ${className}`} style={style}>
      {CORNERS.map((pos) => (
        <div key={pos} className={`absolute size-[6px] bg-[#753fc9] ${pos}`} />
      ))}
    </div>
  );
}

export function FoundationEyebrow({
  number,
  label,
  dark = false,
  delay = 0,
}: {
  number: string;
  label: string;
  dark?: boolean;
  delay?: number;
}) {
  const textColor = dark ? "text-white" : "text-[#000413]";
  return (
    <Reveal
      className="flex w-full items-center justify-between"
      style={{ paddingLeft: vw(20), paddingRight: vw(20) }}
      delay={delay}
      y={12}
    >
      <div className="flex items-baseline" style={{ gap: vw(16) }}>
        <span className={`${clashDisplay.className} font-semibold ${textColor}`} style={{ fontSize: vw(22) }}>
          {number}
        </span>
        <span className={`${clashDisplay.className} font-semibold ${textColor}`} style={{ fontSize: vw(22) }}>
          Foundation
        </span>
      </div>
      <span className={`${satoshi.className} ${textColor}`} style={{ fontSize: vw(22) }}>
        {label}
      </span>
    </Reveal>
  );
}

export function FoundationHeader({
  heading,
  description,
  descWidth = 389,
}: {
  heading: ReactNode;
  description: string;
  descWidth?: number;
}) {
  return (
    <div className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
      {heading}
      <p className={`${satoshi.className} text-[#4b5563]`} style={{ fontSize: vw(18), maxWidth: vw(descWidth), lineHeight: 1.5 }}>
        {description}
      </p>
    </div>
  );
}

export function SwatchCard({ label, children }: { label: string; children: ReactNode }) {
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
      {children}
    </div>
  );
}

export function ColorSwatch({ name, hex, narrow = false }: { name: string; hex: string; narrow?: boolean }) {
  return (
    <div className="flex flex-1 flex-col items-start overflow-hidden" style={{ gap: vw(4), width: narrow ? vw(72) : undefined, flex: narrow ? "none" : "1 0 0" }}>
      <div className="w-full rounded-[8px]" style={{ height: vw(60), backgroundColor: hex }} />
      <div className={`${satoshi.className} flex flex-col items-start whitespace-nowrap leading-[1.5]`} style={{ fontSize: vw(12) }}>
        <p className="text-[#000413]">{name}</p>
        <p className="font-medium text-[#6b7280]">{hex}</p>
      </div>
    </div>
  );
}
