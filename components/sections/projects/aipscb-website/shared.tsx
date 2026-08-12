import Image from "next/image";
import { sora } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

// Figma frame is 1440px wide — spacing/size/position values convert to vw
// off that baseline so the layout scales proportionally at any viewport
// width (pattern shared with components/sections/projects/design-system).
// Font sizes are NOT run through vw() — see AipscbEyebrow/section files,
// which size text with Tailwind clamp() instead so it stays legible on
// small screens.
export const vw = (px: number) => `${(px / 1440) * 100}vw`;

const EYEBROW_VARIANTS = {
  light: "bg-white border-[#eaecf0] text-[#000413]",
  amber: "bg-white border-[#ffe6c5] text-[#000413]",
  dark: "bg-[#07021e] border-[#2d3747] text-white",
} as const;

export function AipscbEyebrow({
  label,
  variant = "light",
  delay = 0,
}: {
  label: string;
  variant?: keyof typeof EYEBROW_VARIANTS;
  delay?: number;
}) {
  return (
    <Reveal
      className={cn(
        "flex shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2",
        EYEBROW_VARIANTS[variant],
      )}
      delay={delay}
      y={12}
    >
      <span className="relative size-5 shrink-0">
        <Image src="/image/aipscb-website/shared/star-icon.svg" alt="" fill className="object-contain" />
      </span>
      <p className={`${sora.className} whitespace-nowrap text-base font-semibold leading-[1.7]`}>{label}</p>
    </Reveal>
  );
}
