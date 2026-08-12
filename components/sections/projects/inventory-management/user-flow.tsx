import Image from "next/image";
import { dmSerifDisplay } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

export function ImsUserFlow() {
  return (
    <section className="relative overflow-x-hidden overflow-y-visible bg-[#080013] px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-[71px] lg:py-[60px]">
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{ left: "80.9vw", top: "-3.61vw", width: "34.1vw", height: "34.1vw" }}
      >
        <Image src="/image/inventory-management/user-flow/decorative-circles.svg" alt="" fill className="object-contain" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1298px] flex-col items-center justify-center gap-10 lg:gap-10">
        <Reveal className="flex w-full flex-col gap-3" delay={0.1} y={14}>
          <h2 className={`${dmSerifDisplay.className} text-[clamp(1.75rem,1.2rem+2.2vw,2.625rem)] leading-[1.3] tracking-[0.02em] text-white`}>
            User Flow
          </h2>
          <p className="max-w-[1066px] text-[clamp(1rem,0.9rem+0.3vw,1.375rem)] leading-[1.36] tracking-[0.01em] text-white/70">
            The user flow illustrates how each role navigates the system to complete their tasks efficiently, ensuring a clear and structured workflow from start to finish.
          </p>
        </Reveal>

        <Reveal className="relative w-full overflow-x-auto" delay={0.2} y={14}>
          <div className="relative mx-auto min-w-[720px]" style={{ aspectRatio: "3515 / 1728" }}>
            <Image
              src="/image/inventory-management/user-flow/User-Flow.webp"
              alt="User flow diagram from Login through Dashboard branching into Inventory, Requests, User Management, Warehouse Management, and Profile & Setting flows"
              fill
              className="object-contain"
              sizes="(min-width: 1172px) 1172px, 90vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
