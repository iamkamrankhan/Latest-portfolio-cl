import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

export function KheloTechMobileUi() {
  return (
    <section className="bg-white px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-[70px] lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-[1300px] flex-col overflow-hidden rounded-[24px] bg-[#f6f6f6] sm:rounded-[32px]">
        <Reveal
          className="flex flex-col gap-6 px-6 pb-6 pt-8 sm:flex-row sm:items-start sm:justify-between sm:gap-10 sm:px-10 sm:pb-10 sm:pt-10 md:px-12 md:pt-12 lg:-mb-[90px] lg:px-[60px] lg:pt-[60px]"
          delay={0.1}
          y={14}
        >
          <div>
            <p className="text-[clamp(1.25rem,1rem+1vw,2rem)] leading-[1.35] tracking-[0.01em] text-black/70">Mobile Experience</p>
            <p className="text-[clamp(1.25rem,1rem+1vw,2rem)] font-semibold leading-[1.35] tracking-[0.01em] text-black/80">
              Built for Every Stakeholder
            </p>
          </div>
          <p className="max-w-[646px] text-[clamp(1.05rem,0.95rem+0.4vw,1.375rem)] leading-[1.36] tracking-[0.01em] text-black/60">
            Creating a responsive mobile interface that helps athletes, officials, and organizers stay connected throughout every stage of a sporting event.
          </p>
        </Reveal>

        <Reveal className="relative w-full" style={{ aspectRatio: "1300 / 1019" }} delay={0.2} y={14}>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-0 top-0 w-full" style={{ height: "122.09%" }}>
              <Image
                src="/image/khelo-tech/mobile-ui/Mobile-UI02.webp"
                alt="Khelo Tech mobile app showing program tracking, sponsor campaigns, and live match updates"
                fill
                className="object-cover"
                sizes="(min-width: 1300px) 1300px, 100vw"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
