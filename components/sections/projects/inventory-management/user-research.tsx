import Image from "next/image";
import { dmSerifDisplay } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

export function ImsUserResearch() {
  return (
    <section className="bg-white px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-[90px] lg:py-24">
      <div className="mx-auto flex w-full max-w-[1260px] flex-col gap-8 lg:gap-[49px]">
        <Reveal className="flex flex-col gap-3" delay={0.1} y={14}>
          <h2 className={`${dmSerifDisplay.className} text-[clamp(1.75rem,1.2rem+2.2vw,2.625rem)] leading-[1.3] tracking-[0.02em] text-black`}>
            User Research
          </h2>
          <p className="text-[clamp(1rem,0.9rem+0.3vw,1.375rem)] leading-[1.3] tracking-[0.01em] text-black/70">
            Before starting the design process, I focused on understanding how inventory management worked in real operations.
          </p>
        </Reveal>

        <Reveal
          className="relative w-full overflow-hidden rounded-2xl lg:rounded-[24px]"
          style={{ aspectRatio: "3821 / 2799" }}
          delay={0.2}
          y={14}
        >
          <Image
            src="/image/inventory-management/user-research/user-research.webp"
            alt="User research map showing the research topic branching into manual inventory request workflows, inventory allocation methods, approval hierarchies, warehouse operations, and common operational delays"
            fill
            className="object-cover"
            sizes="(min-width: 1260px) 1264px, 90vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
