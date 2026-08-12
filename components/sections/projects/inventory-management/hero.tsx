import Image from "next/image";
import { dmSerifDisplay } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

export function ImsHero() {
  return (
    <section className="relative flex flex-col items-center gap-10 overflow-x-hidden overflow-y-visible bg-[#040517] px-6 pt-20 sm:gap-14 sm:px-10 sm:pt-28 md:gap-16 md:px-12 md:pt-32 lg:gap-[80px] lg:px-[64px] lg:pt-[156px]">
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{ left: "-16.25vw", top: "17.99vw", width: "132.5vw", height: "55.28vw" }}
      >
        <Image src="/image/inventory-management/hero/background-blur.svg" alt="" fill className="object-contain" />
      </div>

      <Reveal className="relative flex w-full flex-col items-center gap-6 text-center" delay={0.1} y={14}>
        <h1
          className={`${dmSerifDisplay.className} mx-auto max-w-[764px] text-[clamp(2rem,1.2rem+4vw,4.5rem)] leading-[1.2] tracking-[-0.02em] text-white`}
        >
          Inventory Management System
        </h1>
        <p className="mx-auto max-w-[954px] text-[clamp(1rem,0.9rem+0.3vw,1.125rem)] leading-[1.6] tracking-[0.01em] text-[#dadada]">
          A role-based web platform designed to digitize a manual government inventory process across warehouses, departments, and user levels. The system was built to improve visibility, reduce manual tracking errors, and streamline requests, approvals, stock allocation, issued items, and returns.
        </p>
      </Reveal>

      <Reveal className="relative w-full max-w-[1200px]" style={{ aspectRatio: "3600 / 1467" }} delay={0.2} y={14}>
        <Image
          src="/image/inventory-management/hero/Hero-img.webp"
          alt="Inventory Management System overview dashboard showing stock totals, inventory table, and low stock alerts"
          fill
          priority
          className="object-cover object-top"
          sizes="(min-width: 1200px) 1200px, 90vw"
        />
      </Reveal>
    </section>
  );
}
