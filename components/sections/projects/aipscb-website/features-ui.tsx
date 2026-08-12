import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { vw } from "./shared";

export function AipscbFeaturesUi() {
  return (
    <section
      className="flex w-full flex-col items-start bg-white sm:h-[55.14vw] sm:flex-row"
      style={{ padding: vw(24), gap: vw(24) }}
    >
      <Reveal
        className="relative aspect-[1696/1492] w-full shrink-0 overflow-hidden rounded-[32px] bg-[#f3f4f6] sm:aspect-auto sm:h-full sm:flex-1"
        delay={0.1}
        y={14}
      >
        <Image
          src="/image/aipscb-website/features-ui/dashboard-screenshot.png"
          alt="AIPSCB dashboard screens showcase"
          fill
          className="object-cover"
          sizes="(min-width: 640px) 70vw, 100vw"
        />
      </Reveal>

      <Reveal
        className="relative aspect-square w-full shrink-0 overflow-hidden rounded-[32px] bg-[#f3f4f6] sm:aspect-auto sm:h-full sm:w-[36.11vw]"
        delay={0.18}
        y={14}
      >
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: vw(313.31),
            height: vw(623),
          }}
        >
          <Image
            src="/image/aipscb-website/features-ui/Mobile-mockup01.webp"
            alt="AIPSCB mobile app mockup on an iPhone"
            fill
            className="object-contain"
            sizes="(min-width: 640px) 30vw, 80vw"
          />
        </div>
      </Reveal>
    </section>
  );
}
