import { sora } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { AipscbEyebrow, vw } from "./shared";

const KEY_INSIGHTS = [
  "Users prioritize quick access to events, results, and updates",
  "Clear and predictable navigation is essential for task completion",
  "Scannable content significantly improves information discovery",
  "Consistency in design reinforces trust and usability",
];

const PLATFORM_GAPS = [
  "Deep navigation structure increases time to access key information",
  "Overloaded pages with dense content reduce readability",
  "Inconsistent layouts create confusion across sections",
  "Lack of clear entry points for primary user tasks",
  "No unified system for managing and scaling content",
];

export function AipscbResearchInsights() {
  return (
    <section
      className="flex w-full flex-col items-start"
      style={{
        paddingLeft: vw(120),
        paddingRight: vw(120),
        paddingTop: vw(100),
        paddingBottom: vw(100),
        gap: vw(80),
        backgroundImage:
          "linear-gradient(180deg, rgba(212,156,73,0.05) 0%, rgba(255,255,255,0.05) 65.385%), linear-gradient(90deg, rgb(255,255,255) 0%, rgb(255,255,255) 100%)",
      }}
    >
      <div className="flex w-full flex-col items-start gap-6 sm:flex-row sm:items-start sm:justify-between">
        <AipscbEyebrow label="Research & Insights" variant="amber" delay={0.1} />
        <Reveal
          as="p"
          className={`${sora.className} max-w-xl text-[clamp(0.9rem,0.8rem+0.5vw,1.125rem)] leading-[1.5] text-[#3e2b09]`}
          delay={0.16}
          y={12}
        >
          A heuristic analysis of the existing platform revealed key usability gaps in structure, navigation, and
          content hierarchy. These findings were further validated by reviewing comparable institutional websites.
        </Reveal>
      </div>

      <div className="flex w-full flex-col items-start lg:flex-row" style={{ gap: vw(60) }}>
        <Reveal
          className="w-full shrink-0 overflow-hidden rounded-[32px] bg-[#1f1400] lg:w-[35.76vw]"
          style={{
            padding: vw(40),
            boxShadow:
              "0px 160px 45px 0px rgba(31,20,0,0), 0px 103px 41px 0px rgba(31,20,0,0.02), 0px 58px 35px 0px rgba(31,20,0,0.08), 0px 26px 26px 0px rgba(31,20,0,0.13), 0px 6px 14px 0px rgba(31,20,0,0.15)",
          }}
          delay={0.24}
          y={14}
        >
          <div className="flex flex-col items-start" style={{ gap: vw(40) }}>
            <p className={`${sora.className} text-[clamp(1.4rem,1.1rem+1.2vw,2rem)] font-semibold leading-[1.5] text-white`}>
              Key Insights
            </p>
            <ul
              className={`${sora.className} w-full list-disc text-[clamp(0.9rem,0.8rem+0.5vw,1.125rem)] leading-[1.5] text-[rgba(255,255,255,0.6)]`}
              style={{ paddingLeft: vw(27), display: "flex", flexDirection: "column", gap: vw(16) }}
            >
              {KEY_INSIGHTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="w-full lg:pt-[4.17vw]" delay={0.3} y={14}>
          <div className="w-full overflow-hidden rounded-[32px] bg-[rgba(31,20,0,0.05)]" style={{ padding: vw(40) }}>
            <div className="flex flex-col items-start" style={{ gap: vw(40) }}>
              <p className={`${sora.className} text-[clamp(1.4rem,1.1rem+1.2vw,2rem)] font-semibold leading-[1.5] text-[#1f1400]`}>
                Platform Gaps
              </p>
              <ul
                className={`${sora.className} w-full list-disc text-[clamp(0.9rem,0.8rem+0.5vw,1.125rem)] leading-[1.5] text-[rgba(31,20,0,0.6)]`}
                style={{ paddingLeft: vw(27), display: "flex", flexDirection: "column", gap: vw(16) }}
              >
                {PLATFORM_GAPS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
