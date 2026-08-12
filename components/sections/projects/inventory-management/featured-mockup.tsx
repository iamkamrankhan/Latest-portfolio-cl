import Image from "next/image";
import { dmSerifDisplay } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

export function ImsFeaturedMockup() {
  return (
    <section className="overflow-hidden bg-white px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-[90px] lg:py-24">
      <div className="mx-auto flex w-full max-w-[1144px] flex-col items-start gap-10 lg:gap-[50px]">
        <Reveal className="flex w-full flex-col gap-6 lg:flex-row lg:items-start lg:gap-[124px]" delay={0.1} y={14}>
          <p className={`${dmSerifDisplay.className} max-w-[494px] text-[clamp(1.5rem,1.1rem+1.6vw,2.125rem)] leading-[1.3] tracking-[0.02em] text-black`}>
            Designed to simplify every step of inventory management.
          </p>
          <p className="max-w-[560px] flex-1 text-[16px] leading-[1.875] tracking-[0.01em] text-black/70">
            From stock monitoring to request approvals and product history, the platform keeps every task organized in one place.
          </p>
        </Reveal>

        <div className="flex w-full flex-col items-start">
          <Reveal
            className="relative z-0 flex w-full flex-col gap-6 sm:flex-row sm:gap-[38px] lg:mb-[-126px]"
            delay={0.18}
            y={14}
          >
            <div className="relative w-full sm:w-1/2" style={{ aspectRatio: "1080 / 1084" }}>
              <Image
                src="/image/inventory-management/featured-mockup/low-stock.webp"
                alt="Low Stock Alert card listing leather ball, wooden bat, football, and tennis racket with remaining quantities"
                fill
                className="object-contain"
                sizes="(min-width: 1144px) 540px, 45vw"
              />
            </div>
            <div className="relative w-full sm:w-1/2" style={{ aspectRatio: "1120 / 1090" }}>
              <Image
                src="/image/inventory-management/featured-mockup/product-history.webp"
                alt="Product History card showing a timeline of scrap, return, assign, and added-to-inventory events"
                fill
                className="object-contain"
                sizes="(min-width: 1144px) 560px, 45vw"
              />
            </div>
          </Reveal>

          <Reveal className="relative z-10 w-full" style={{ aspectRatio: "2288 / 2094" }} delay={0.26} y={14}>
            <Image
              src="/image/inventory-management/featured-mockup/laptop-mockup.webp"
              alt="MacBook Pro displaying the Inventory Management System request approval screen"
              fill
              className="object-contain object-top"
              sizes="(min-width: 1144px) 1144px, 100vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
