import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

const GLOW_GRADIENT =
  "radial-gradient(ellipse 46% 120% at 50% 29%, rgba(117,63,201,0.7) 0%, rgba(88,47,151,0.525) 25%, rgba(59,32,101,0.35) 50%, rgba(29,16,50,0.175) 75%, rgba(0,0,0,0) 100%)";

// Percentage-anchored to the Figma frame's 1440x4302 reference (same
// technique as the Hero), so the purple backdrop band and the one
// continuous full-page screenshot stay pixel-proportional at any width.
export function KheloTechWebFullUi() {
  return (
    <section className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: "1440 / 4302" }}>
      <div className="absolute left-0 top-0 w-full overflow-hidden bg-[#040517]" style={{ height: "13.34%" }}>
        <div
          aria-hidden
          className="absolute"
          style={{ left: "-9.028%", right: "-9.028%", top: "-18.99%", height: "113.24%", background: GLOW_GRADIENT }}
        />
      </div>

      <Reveal
        className="absolute overflow-hidden"
        style={{ left: "12.99%", top: "3.417%", width: "74.03%", height: "95.21%" }}
        delay={0.15}
        y={14}
      >
        <Image
          src="/image/khelo-tech/web-full-ui/Web-full-UI.webp"
          alt="Full scroll of the Khelo Tech marketing site, showing every section from hero to footer"
          fill
          className="object-cover"
          sizes="(min-width: 1440px) 1066px, 74vw"
        />
      </Reveal>
    </section>
  );
}
