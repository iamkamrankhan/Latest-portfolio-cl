import Image from "next/image";
import { dmSerifDisplay } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

interface Finding {
  icon: string;
  title: string;
  intro?: string;
  points?: string[];
  description?: string;
}

const FINDINGS: Finding[] = [
  {
    icon: "/image/inventory-management/research-findings/shipment-tracking.svg",
    title: "No Proper Tracking",
    intro: "Teams could not easily track:",
    points: ["Inventory availability", "Issued items", "Return timelines"],
  },
  {
    icon: "/image/inventory-management/research-findings/bubble-chat-delay.svg",
    title: "Delayed Approvals",
    description: "Approvals were managed manually, causing delays between departments.",
  },
  {
    icon: "/image/inventory-management/research-findings/vision.svg",
    title: "Poor Visibility",
    intro: "Users had no clarity about request status. They often didn't know:",
    points: ["Whether requests were approved", "Which items were allocated", "When items should be returned"],
  },
  {
    icon: "/image/inventory-management/research-findings/warehouse.svg",
    title: "Warehouse Confusion",
    description: "Inventory across warehouses was difficult to monitor and update.",
  },
];

function IconBadge({ src }: { src: string }) {
  return (
    <div className="flex shrink-0 items-start pt-[6px]">
      <div className="flex size-[45px] items-center justify-center rounded-lg bg-gradient-to-b from-[#a973fd] to-[#6d37c1]">
        <Image src={src} alt="" width={24} height={24} />
      </div>
    </div>
  );
}

export function ImsResearchFindings() {
  return (
    <section className="bg-white px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-[90px] lg:py-24">
      <div className="mx-auto flex w-full max-w-[1260px] flex-col gap-10">
        <Reveal className="flex flex-col gap-3" delay={0.1} y={14}>
          <h2 className={`${dmSerifDisplay.className} text-[clamp(1.75rem,1.2rem+2.2vw,2.625rem)] leading-[1.3] tracking-[0.02em] text-black`}>
            Research Findings
          </h2>
          <p className="max-w-[900px] text-[clamp(1rem,0.9rem+0.3vw,1.375rem)] leading-[1.36] tracking-[0.01em] text-black/70">
            Through user research and workflow analysis, I identified the key pain points affecting inventory management. These insights helped shape the platform&apos;s structure and improve the overall user experience.
          </p>
        </Reveal>

        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <Reveal className="w-full lg:w-[597px]" delay={0.18} y={14}>
            <ul className="flex w-full flex-col gap-7">
              {FINDINGS.map((finding) => (
                <li key={finding.title} className="flex items-start justify-center gap-3.5">
                  <IconBadge src={finding.icon} />
                  <div className="flex flex-1 flex-col gap-2">
                    <p className="text-[20px] font-semibold leading-[1.5] text-black">{finding.title}</p>
                    {finding.description ? (
                      <p className="text-[16px] leading-[1.5] tracking-[0.01em] text-black/70">{finding.description}</p>
                    ) : (
                      <div className="text-[16px] leading-[1.5] tracking-[0.01em] text-black/70">
                        <p>{finding.intro}</p>
                        <ul className="list-disc ps-6">
                          {finding.points?.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            className="relative w-full overflow-hidden rounded-[24px] bg-[#e5e5e5] lg:w-[667px]"
            style={{ aspectRatio: "667 / 453" }}
            delay={0.26}
            y={14}
          >
            <Image
              src="/image/inventory-management/research-findings/scene.png"
              alt="Warehouse worker holding a tablet showing product detail and barcode scanning screen"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 667px, 90vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
