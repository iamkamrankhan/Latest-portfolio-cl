import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

interface GalleryImageProps {
  src: string;
  alt: string;
  aspectRatio: string;
}

function GalleryCard({ src, alt, aspectRatio }: GalleryImageProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white md:rounded-[24px]" style={{ aspectRatio }}>
      <Image src={src} alt={alt} fill className="object-contain" sizes="(min-width: 1024px) 745px, 90vw" />
    </div>
  );
}

export function KheloTechUiGallery() {
  return (
    <section className="relative overflow-hidden bg-[#f6f6f6] px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:pb-0 lg:pl-[80px] lg:pr-0 lg:pt-[60px]">
      <div
        className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-4 sm:gap-6 md:grid-cols-[2235fr_1746fr] md:gap-8 lg:gap-[33px]"
      >
        {/* Anchored to the grid's own box (not the section) so it tracks the
            card layout's actual proportions at every breakpoint. */}
        <div
          aria-hidden
          className="pointer-events-none absolute"
          style={{ left: "-5%", top: "18.53%", width: "101.29%", height: "56.54%" }}
        >
          <div className="absolute" style={{ inset: "-42.57% -17.77%" }}>
            <Image src="/image/khelo-tech/ui-gallery/background-blur.svg" alt="" fill className="object-fill" />
          </div>
        </div>

        <Reveal delay={0.1} y={14}>
          <GalleryCard
            src="/image/khelo-tech/ui-gallery/UI-gallery01.webp"
            alt="Khelo Tech admin dashboard overview"
            aspectRatio="2235 / 1521"
          />
        </Reveal>
        <Reveal delay={0.16} y={14}>
          <GalleryCard
            src="/image/khelo-tech/ui-gallery/UI-gallery02.webp"
            alt="Khelo Tech event registration screen"
            aspectRatio="1746 / 1521"
          />
        </Reveal>
        <Reveal delay={0.22} y={14}>
          <GalleryCard
            src="/image/khelo-tech/ui-gallery/UI-gallery03.webp"
            alt="Khelo Tech analytics and reporting screen"
            aspectRatio="2235 / 1155"
          />
        </Reveal>
        <Reveal delay={0.28} y={14}>
          <GalleryCard
            src="/image/khelo-tech/ui-gallery/UI-gallery04.webp"
            alt="Khelo Tech client testimonials screen"
            aspectRatio="1746 / 1155"
          />
        </Reveal>
      </div>
    </section>
  );
}
