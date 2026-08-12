import Image from "next/image";
import { dmSerifDisplay } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

const PROBLEMS = [
  "Delayed approval and item allocation.",
  "Difficulty tracking inventory movement.",
  "Limited visibility of warehouse stock.",
  "Poor tracking of issued and returned items.",
  "Manual records increase errors and duplication.",
];

const SOLUTIONS = [
  "Role-based access for four different user types.",
  "Centralized request and approval workflow.",
  "Real-time inventory and warehouse tracking.",
  "Complete lifecycle tracking from request to return.",
  "Simple, organized interface for faster daily operations.",
];

function EyebrowLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="size-[14px] shrink-0 rounded-[3px] bg-[#8a38f5]" />
      <p className="text-[16px] font-medium tracking-[0.01em] text-black">{label}</p>
    </div>
  );
}

export function ImsProblemSolution() {
  return (
    <section className="relative overflow-x-hidden overflow-y-visible bg-white px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-[90px] lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{ left: "73.8vw", top: "-5.97vw", width: "52.36vw", height: "52.36vw" }}
      >
        <Image src="/image/inventory-management/problem-solution/decorative-circles.svg" alt="" fill className="object-contain" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1260px] flex-col gap-10 lg:gap-[45px]">
        <Reveal as="h2" className={`${dmSerifDisplay.className} text-[clamp(1.75rem,1.2rem+2.2vw,2.625rem)] leading-[1.3] tracking-[0.02em] text-black`} delay={0.1} y={14}>
          Problem &amp; Solution
        </Reveal>

        <div className="flex flex-col gap-16 lg:flex-row lg:gap-[227px]">
          <Reveal className="flex flex-1 flex-col gap-8 lg:gap-[38px]" delay={0.18} y={14}>
            <div className="flex flex-col gap-6">
              <EyebrowLabel label="Problem" />
              <p className="text-[16px] leading-[1.4] tracking-[0.01em] text-black/80">
                Managing sports inventory across multiple warehouses, districts, and events was a time-consuming process. Most inventory requests were handled manually, making it difficult to track stock movement, approvals, and item allocation. This often resulted in delays, inaccurate records, and poor visibility across different departments.
              </p>
            </div>
            <ul className="flex flex-col gap-6">
              {PROBLEMS.map((item) => (
                <li key={item} className="flex items-center gap-[10px]">
                  <Image src="/image/inventory-management/problem-solution/minus-circle.svg" alt="" width={22} height={22} className="shrink-0" />
                  <p className="text-[16px] leading-[1.25] tracking-[0.01em] text-black">{item}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="flex flex-1 flex-col gap-8 lg:gap-[38px] lg:pt-[200px]" delay={0.26} y={14}>
            <div className="flex flex-col gap-6">
              <EyebrowLabel label="Solution" />
              <p className="text-[16px] leading-[1.4] tracking-[0.01em] text-black/80">
                To solve these problems, I designed a role-based Inventory Management System where every user logs in with separate credentials and only accesses the features relevant to their responsibilities. The platform digitizes the complete inventory lifecycle—from raising requests to approval, allocation, issue, return, and warehouse tracking.
              </p>
            </div>
            <ul className="flex flex-col gap-6">
              {SOLUTIONS.map((item) => (
                <li key={item} className="flex items-center gap-[10px]">
                  <Image src="/image/inventory-management/problem-solution/checkmark-circle.svg" alt="" width={24} height={24} className="shrink-0" />
                  <p className="text-[16px] leading-[1.25] tracking-[0.01em] text-black">{item}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
