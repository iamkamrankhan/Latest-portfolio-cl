import Image from "next/image";
import { dmSerifDisplay } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

export function ImsTypography() {
  return (
    <section
      className="relative overflow-hidden bg-[#f6f5fa]"
      style={{ paddingLeft: "6.25vw", paddingRight: "6.25vw", paddingTop: "2.7778vw", paddingBottom: "2.7778vw" }}
    >
      <p
        aria-hidden
        className="pointer-events-none absolute select-none whitespace-nowrap font-sans font-bold leading-[1.5] text-black/[0.24]"
        style={{ left: "2.0833vw", top: "10.625vw", fontSize: "9.475vw" }}
      >
        Satoshi
      </p>

      <div className="relative flex flex-col items-start">
        <Reveal as="h2" className={`${dmSerifDisplay.className} text-[#141b34] leading-[1.5] tracking-[0.02em]`} style={{ fontSize: "2.9167vw" }} delay={0.1} y={14}>
          Typography
        </Reveal>

        <div className="relative z-10 flex w-full flex-col items-end">
          <Reveal
            className="relative overflow-hidden"
            style={{ width: "60.0694vw", height: "21.9444vw", marginBottom: "-11.5972vw" }}
            delay={0.18}
            y={14}
          >
            <Image
              src="/image/inventory-management/typography/font-subheading.webp"
              alt="Sub Heading typography scale table showing S1, S2, and S3 sizes, weights, and line heights"
              fill
              className="object-cover"
              sizes="61vw"
            />
          </Reveal>

          <Reveal className="relative z-0 flex w-full items-center" style={{ gap: "6.3194vw" }} delay={0.26} y={14}>
            <div className="relative shrink-0" style={{ width: "64.6528vw", height: "38.6111vw" }}>
              <Image
                src="/image/inventory-management/typography/font-heading.webp"
                alt="Text Font typography scale table listing H1 through H7 headings with weight, size, line height, and spacing"
                fill
                className="object-cover"
                sizes="65vw"
              />
            </div>
            <div
              className="relative shrink-0 overflow-hidden"
              style={{
                width: "16.6667vw",
                height: "47.0833vw",
                borderRadius: "1.6667vw",
                boxShadow: "-0.2083vw -0.1389vw 2.2222vw 0px rgba(0,0,0,0.15)",
              }}
            >
              <Image
                src="/image/inventory-management/typography/text-styles-card.png"
                alt="Text styles panel listing Heading, Sub Heading, and Body typography tokens"
                fill
                className="object-cover"
                sizes="17vw"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
