import Image from "next/image";
import { dmSerifText } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

// Shared layout for the Venue / Booking / Communication sections: an eyebrow
// + serif heading + description in one grid cell, three real product
// screenshots filling the rest of an asymmetric 2x2 grid. Each Figma image
// is scaled/offset beyond its visible box (an art-directed crop), so every
// crop's exact top/left/width/height percentages are preserved per image
// rather than a generic object-cover.
export interface ShowcaseImage {
  src: string;
  alt: string;
  crop: { top: string; left: string; width: string; height: string };
}

interface TextImageShowcaseProps {
  eyebrow: string;
  heading: string;
  description: string;
  accentColor: string;
  headingColor?: string;
  descriptionColor?: string;
  images: [ShowcaseImage, ShowcaseImage, ShowcaseImage];
  className?: string;
}

function ShowcaseCard({ src, alt, crop }: ShowcaseImage) {
  return (
    <div className="relative overflow-hidden rounded-2xl md:rounded-[20px]" style={{ aspectRatio: "612.93 / 417.12" }}>
      <div className="absolute" style={crop}>
        <Image src={src} alt={alt} fill className="object-cover" sizes="(min-width: 1024px) 613px, 90vw" />
      </div>
    </div>
  );
}

export function TextImageShowcase({
  eyebrow,
  heading,
  description,
  accentColor,
  headingColor = "#000000",
  descriptionColor = "#4B5563",
  images,
  className,
}: TextImageShowcaseProps) {
  const [img1, img2, img3] = images;

  return (
    <div className={cn("relative mx-auto grid w-full max-w-[1253px] grid-cols-1 gap-8 py-16 sm:gap-10 md:grid-cols-2 md:py-20 lg:gap-x-[27px] lg:gap-y-[27px] lg:py-[90px]", className)}>
      <Reveal className="flex flex-col gap-6 md:self-start md:gap-8 lg:gap-[40px]" delay={0.1} y={14}>
        <div className="flex flex-col gap-3 lg:gap-[12px]">
          <p className="text-[clamp(0.95rem,0.85rem+0.3vw,1.125rem)] leading-[1.6]" style={{ color: accentColor }}>
            {eyebrow}
          </p>
          <h2
            className={cn(dmSerifText.className, "text-[clamp(2.25rem,1.4rem+3.5vw,4.5rem)] leading-[1.167]")}
            style={{ color: headingColor }}
          >
            {heading}
          </h2>
        </div>
        <p className="max-w-[613px] text-[clamp(1rem,0.9rem+0.4vw,1.5rem)] leading-[1.6]" style={{ color: descriptionColor }}>
          {description}
        </p>
      </Reveal>

      <Reveal delay={0.18} y={14}>
        <ShowcaseCard {...img1} />
      </Reveal>
      <Reveal delay={0.24} y={14}>
        <ShowcaseCard {...img2} />
      </Reveal>
      <Reveal delay={0.3} y={14}>
        <ShowcaseCard {...img3} />
      </Reveal>
    </div>
  );
}
