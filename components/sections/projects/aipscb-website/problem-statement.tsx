import { sora } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { AipscbEyebrow, vw } from "./shared";

const CARDS = [
  {
    number: 2,
    title: "Inefficient Navigation",
    description: "Inconsistent navigation, requiring multiple steps and guesswork to reach important sections.",
  },
  {
    number: 4,
    title: "Scalability & Responsiveness",
    description: "The design wasn't optimized for different devices and lacked a system to support future growth.",
  },
  {
    number: 1,
    title: "Poor Information Architecture",
    description: "Scattered content without a clear structure, making it difficult for users to find key information.",
  },
  {
    number: 3,
    title: "Low Content Discoverability",
    description: "Lack of hierarchy made it hard to scan and quickly locate relevant content.",
  },
];

function ProblemCard({
  number,
  title,
  description,
  delay,
}: {
  number: number;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <Reveal
      className="relative flex flex-col items-start overflow-hidden rounded-[32px]"
      style={{ padding: vw(48), gap: vw(24) }}
      delay={delay}
      y={12}
    >
      <div aria-hidden className="absolute inset-0 rounded-[32px] bg-[rgba(0,0,0,0.1)] backdrop-blur-[6px] [mix-blend-mode:plus-lighter]" />
      <ol
        className={`${sora.className} relative list-decimal text-[clamp(1.15rem,0.95rem+0.8vw,1.5rem)] font-semibold leading-[1.2] text-black`}
        start={number}
      >
        <li className="ms-9">{title}</li>
      </ol>
      <p className={`${sora.className} relative text-[clamp(1rem,0.85rem+0.6vw,1.25rem)] leading-[1.6] text-[rgba(0,0,0,0.5)]`}>
        {description}
      </p>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          boxShadow:
            "inset 3px 3px 0.5px 0px rgba(255,255,255,0.5), inset 2px 2px 1px 0px #666, inset -2px -2px 1px 0px #666, inset 0px 0px 0px 0px #a6a6a6, inset 0px 0px 22px 0px #f2f2f2",
        }}
      />
    </Reveal>
  );
}

export function AipscbProblemStatement() {
  return (
    <section
      className="relative flex w-full flex-col items-start"
      style={{
        paddingLeft: vw(120),
        paddingRight: vw(120),
        paddingTop: vw(100),
        paddingBottom: vw(100),
        gap: vw(80),
        backgroundImage:
          "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(197,216,255,0.3) 100%), linear-gradient(90deg, rgb(255,255,255) 0%, rgb(255,255,255) 100%)",
      }}
    >
      <AipscbEyebrow label="Problem Statement" delay={0.1} />

      <div className="grid w-full grid-cols-1 lg:grid-cols-2" style={{ columnGap: vw(40), rowGap: vw(80) }}>
        {CARDS.map((card, index) => (
          <ProblemCard
            key={card.number}
            number={card.number}
            title={card.title}
            description={card.description}
            delay={0.18 + index * 0.06}
          />
        ))}
      </div>
    </section>
  );
}
