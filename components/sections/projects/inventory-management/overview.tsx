import { Reveal } from "@/components/ui/reveal";

const DIVIDER_GRADIENT = "linear-gradient(to right, transparent, #7F7F7F, transparent)";

const TAGS = ["UX Design", "UI Design", "SaaS", "Design System"];

const META = [
  { label: "Timeline:", value: "3 Weeks" },
  { label: "Services:", value: "Web Application" },
  { label: "Industry:", value: "Sport-Tech" },
];

export function ImsOverview() {
  return (
    <section className="bg-[#f9fafb] px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-[90px] lg:py-24">
      <div className="mx-auto flex w-full max-w-[1260px] flex-col gap-10 lg:flex-row lg:items-start lg:gap-10">
        <Reveal className="flex flex-1 flex-col gap-8 lg:gap-10" delay={0.1} y={14}>
          <div className="flex items-center gap-[10px]">
            <span className="size-[14px] shrink-0 rounded-[3px] bg-[#8a38f5]" />
            <p className="text-[16px] tracking-[0.01em] text-black">OVERVIEW</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-8">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="inline-flex w-fit items-center justify-center rounded-lg bg-black/[0.06] px-4 py-3 text-[18px] tracking-[0.01em] text-black/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="flex flex-1 flex-col gap-8 lg:gap-10" delay={0.18} y={14}>
          <div className="flex flex-col gap-6 text-[18px] leading-[1.4] tracking-[0.01em] text-black/80">
            <p>
              The platform was built to replace manual inventory management processes that often resulted in poor stock visibility, delayed approvals, inventory mismanagement, and difficulties tracking issued items. By centralizing inventory operations into a single system, the platform enables organizations to efficiently manage equipment requests while maintaining complete visibility of inventory movement.
            </p>
            <p>Worked closely with product owner and frontend team, balancing UX quality with business and development constraints.</p>
          </div>

          <div aria-hidden className="h-px w-full" style={{ background: DIVIDER_GRADIENT }} />

          <div className="flex flex-wrap gap-8 sm:gap-12 lg:gap-[80px]">
            {META.map((item) => (
              <div key={item.label} className="flex flex-col gap-3">
                <p className="text-[16px] tracking-[0.01em] text-black/60">{item.label}</p>
                <p className="text-[18px] font-medium tracking-[0.01em] text-black">{item.value}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
