import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

const DIVIDER_GRADIENT = "linear-gradient(to right, transparent, #7F7F7F, transparent)";

interface KeyMatrixItemProps {
  label: string;
  value: string;
}

function KeyMatrixItem({ label, value }: KeyMatrixItemProps) {
  return (
    <div className="flex flex-1 items-center justify-between gap-4">
      <p className="shrink-0 text-[clamp(0.9rem,0.8rem+0.3vw,1.25rem)] italic text-[#7c7c7c]">{label}</p>
      <p className="text-[clamp(1rem,0.9rem+0.4vw,1.5rem)] font-medium text-black">{value}</p>
    </div>
  );
}

function Divider() {
  return <div aria-hidden className="h-px w-full" style={{ background: DIVIDER_GRADIENT }} />;
}

export function KheloTechAboutProject() {
  return (
    <section className="bg-white px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-[70px] lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-[1300px] flex-col gap-10 rounded-[24px] bg-[#f6f6f6] p-6 sm:gap-14 sm:rounded-[32px] sm:p-10 md:p-12 lg:gap-[61px] lg:rounded-[32px] lg:p-[60px]">
        <Reveal
          className="flex w-full flex-col items-center gap-8 text-center sm:gap-12 md:gap-16 lg:gap-[90px]"
          delay={0.1}
          y={14}
        >
          <p className="w-full text-[clamp(1.125rem,0.95rem+0.9vw,2rem)] tracking-[0.02em] text-black/70">About Project</p>

          <p className="mx-auto max-w-[1004px] text-[clamp(1.375rem,1rem+2vw,2.5rem)] leading-[1.5] tracking-[0.01em] text-black/80">
            <span className="font-medium">SportsTech Platform</span>{" "}
            <span className="relative -top-[0.05em] mx-1 inline-block h-[1.75em] w-[4em] translate-y-[0.15em] overflow-hidden rounded-full align-middle">
              <Image
                src="/image/khelo-tech/about-project/khelo-badge.png"
                alt="Khelo Tech product preview"
                fill
                className="object-cover"
                sizes="160px"
              />
            </span>{" "}
            <span className="font-normal text-black/60">
              that Empowers Federations and Event Organizers to Seamlessly Manage Sports Operations at Every Scale.
            </span>
          </p>
        </Reveal>

        <Divider />

        <Reveal className="flex w-full flex-col gap-6 sm:gap-8 md:gap-10 lg:gap-[40px]" delay={0.2} y={14}>
          <div className="flex w-full flex-col gap-6 sm:flex-row sm:gap-10 md:gap-16 lg:gap-[100px]">
            <KeyMatrixItem label="Project" value="Khelo Tech" />
            <KeyMatrixItem label="Timeline" value="2 Weeks" />
          </div>
          <Divider />
          <div className="flex w-full flex-col gap-6 sm:flex-row sm:gap-10 md:gap-16 lg:gap-[100px]">
            <KeyMatrixItem label="Industry" value="Sports-Tech" />
            <KeyMatrixItem label="Service" value="Website" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
