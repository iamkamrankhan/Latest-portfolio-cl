import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

// Composition is percentage-anchored to the Figma frame's 1440x1028
// reference (no separate mobile frame exists for this design), so every
// layer scales together and stays pixel-proportional at any viewport width.
export function KheloTechHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#040517]" style={{ aspectRatio: "1440 / 1028" }}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 w-full" style={{ height: "80.934%" }} aria-hidden>
          <Image src="/image/khelo-tech/hero/bg-pattern.svg" alt="" fill className="object-fill" />
        </div>
        <div
          className="absolute"
          aria-hidden
          style={{
            left: "-9.028%",
            right: "-9.028%",
            top: "-10.603%",
            height: "63.230%",
            background:
              "radial-gradient(ellipse 46% 120% at 50% 29%, rgba(117,63,201,0.7) 0%, rgba(88,47,151,0.525) 25%, rgba(59,32,101,0.35) 50%, rgba(29,16,50,0.175) 75%, rgba(0,0,0,0) 100%)",
          }}
        />
      </div>

      <Reveal
        className="absolute left-0"
        style={{ top: "-5.837%", width: "113.333%", height: "105.837%" }}
        delay={0.15}
        y={14}
      >
        <Image
          src="/image/khelo-tech/hero/hero-mockup.webp"
          alt="Khelo Tech sports-operations platform shown on an Apple Studio Display"
          fill
          priority
          className="object-cover"
          sizes="(min-width: 1440px) 1632px, 113vw"
        />
      </Reveal>
    </section>
  );
}
