import Image from "next/image";
import { dmSerifDisplay } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";

interface Challenge {
  number: string;
  title: string;
  problem: string;
  solutionIntro?: string;
  solutionPoints?: string[];
  solutionParagraphs?: string[];
  image: string;
  imageAlt: string;
  aspectRatio: string;
  reversed?: boolean;
}

const CHALLENGES: Challenge[] = [
  {
    number: "01",
    title: "Challenge 1 — Request Tracking",
    problem: "Users lacked visibility during the request lifecycle.",
    solutionIntro: "Designed timeline-based tracking with request states:",
    solutionPoints: ["In Review", "Approved", "Issued", "Returned", "Rejected"],
    image: "/image/inventory-management/design-challenges/challenge-01-request-update.png",
    imageAlt: "Request Update timeline card showing request initiation, approval, pickup, and return dates",
    aspectRatio: "575 / 344",
  },
  {
    number: "02",
    title: "Challenge 2 — Inventory Visibility",
    problem: "Warehouse stock tracking was difficult.",
    solutionIntro: "Designed inventory monitoring dashboards with:",
    solutionPoints: ["Stock summaries", "Item conditions", "Warehouse analytics", "Product-level tracking"],
    image: "/image/inventory-management/design-challenges/challenge-02-dashboard.png",
    imageAlt: "Dashboard screen showing item totals, in-stock items, inventory table, and low stock alerts",
    aspectRatio: "568 / 363",
    reversed: true,
  },
  {
    number: "03",
    title: "Challenge 3 — Managing Multiple User Roles",
    problem:
      "Each user has different work and responsibility like being an athlete and being an inventory manager they have totally different workflow and responsibility.",
    solutionParagraphs: [
      "Created role-based dashboards and permissions.",
      "Created user management feature where super admin can create users under him and assign them specific warehouse , role and district.",
      "Each user only sees features relevant to their responsibilities.",
    ],
    image: "/image/inventory-management/design-challenges/challenge-03-user-management.png",
    imageAlt: "User Management screen listing users with district, role, and email columns",
    aspectRatio: "568 / 357",
  },
];

function ChallengeNumber({ value, align }: { value: string; align: "left" | "right" }) {
  return (
    <p
      aria-hidden
      className={`${dmSerifDisplay.className} pointer-events-none absolute -top-12 z-10 text-[96px] leading-none tracking-[0.02em] opacity-50 sm:-top-14 sm:text-[120px] ${
        align === "left" ? "left-4 sm:left-6" : "right-4 sm:right-6"
      }`}
      style={{
        backgroundImage: "linear-gradient(to right, #6a11cb, #5134d6)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      }}
    >
      {value}
    </p>
  );
}

function ChallengeCard({ image, imageAlt, aspectRatio, number, align }: { image: string; imageAlt: string; aspectRatio: string; number: string; align: "left" | "right" }) {
  return (
    <div className="relative w-full shrink-0 lg:w-[586px]">
      <ChallengeNumber value={number} align={align} />
      <div className="relative w-full overflow-hidden rounded-[24px] border border-[#f4eefd] bg-[#f6f5fa] p-4 sm:p-8 lg:p-10">
        <div className="relative w-full overflow-hidden rounded-xl shadow-[0px_9px_20px_0px_rgba(77,6,183,0.06)]" style={{ aspectRatio }}>
          <Image src={image} alt={imageAlt} fill className="object-cover" sizes="(min-width: 1024px) 586px, 90vw" />
        </div>
      </div>
    </div>
  );
}

function ChallengeContent({ challenge }: { challenge: Challenge }) {
  return (
    <div className="flex w-full flex-col gap-6 lg:w-[627px]">
      <p className="text-[24px] font-semibold leading-[1.5] text-black">{challenge.title}</p>
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-[10px]">
            <Image src="/image/inventory-management/problem-solution/minus-circle.svg" alt="" width={22} height={22} className="shrink-0" />
            <p className="text-[20px] font-medium tracking-[0.01em] text-black">Problem</p>
          </div>
          <p className="text-[16px] leading-[1.25] tracking-[0.01em] text-black/70">{challenge.problem}</p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-[10px]">
            <Image src="/image/inventory-management/problem-solution/checkmark-circle.svg" alt="" width={24} height={24} className="shrink-0" />
            <p className="text-[20px] font-medium tracking-[0.01em] text-black">Solution</p>
          </div>
          {challenge.solutionParagraphs ? (
            <div className="flex flex-col gap-[26px] text-[16px] leading-[1.625] tracking-[0.01em] text-black/70">
              {challenge.solutionParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <div className="text-[16px] leading-[1.625] tracking-[0.01em] text-black/70">
              <p>{challenge.solutionIntro}</p>
              <ul className="list-disc ps-6">
                {challenge.solutionPoints?.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ImsDesignChallenges() {
  return (
    <section className="overflow-hidden bg-white px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-[90px] lg:py-24">
      <div className="mx-auto flex w-full max-w-[1260px] flex-col gap-16 lg:gap-[109px]">
        <Reveal className="flex flex-col gap-3" delay={0.1} y={14}>
          <h2 className={`${dmSerifDisplay.className} text-[clamp(1.75rem,1.2rem+2.2vw,2.625rem)] leading-[1.3] tracking-[0.02em] text-black`}>
            Design Challenges
          </h2>
          <p className="text-[clamp(1rem,0.9rem+0.3vw,1.375rem)] leading-[1.36] tracking-[0.01em] text-black/70">
            These are the key challenges I faced while designing the product and the solutions implemented to address them.
          </p>
        </Reveal>

        <div className="flex flex-col gap-20 lg:gap-[100px]">
          {CHALLENGES.map((challenge, index) => (
            <Reveal
              key={challenge.number}
              className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-[54px]"
              delay={0.18 + index * 0.08}
              y={14}
            >
              {challenge.reversed ? (
                <>
                  <ChallengeContent challenge={challenge} />
                  <ChallengeCard image={challenge.image} imageAlt={challenge.imageAlt} aspectRatio={challenge.aspectRatio} number={challenge.number} align="right" />
                </>
              ) : (
                <>
                  <ChallengeCard image={challenge.image} imageAlt={challenge.imageAlt} aspectRatio={challenge.aspectRatio} number={challenge.number} align="left" />
                  <ChallengeContent challenge={challenge} />
                </>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
