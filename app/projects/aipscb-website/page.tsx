import type { Metadata } from "next";
import { AipscbHero } from "@/components/sections/projects/aipscb-website/hero";
import { AipscbOverview } from "@/components/sections/projects/aipscb-website/overview";
import { AipscbFeaturesUi } from "@/components/sections/projects/aipscb-website/features-ui";
import { AipscbProblemStatement } from "@/components/sections/projects/aipscb-website/problem-statement";
import { AipscbGoals } from "@/components/sections/projects/aipscb-website/goals";
import { AipscbResearchInsights } from "@/components/sections/projects/aipscb-website/research-insights";
import { AipscbBenchmarkAnalysis } from "@/components/sections/projects/aipscb-website/benchmark-analysis";
import { AipscbUxAudit } from "@/components/sections/projects/aipscb-website/ux-audit";
import { AipscbTypography } from "@/components/sections/projects/aipscb-website/typography";
import { AipscbFullPagePreview } from "@/components/sections/projects/aipscb-website/full-page-preview";
import { RelatedProjects } from "@/components/sections/related-projects";

export const metadata: Metadata = {
  title: "AIPSCB Website",
  description:
    "A UX overhaul of the All India Police Sports Control Board website — rebuilt information architecture, navigation, and UI for clarity and scale.",
};

export default function AipscbWebsiteCaseStudyPage() {
  return (
    <>
      <AipscbHero />
      <AipscbOverview />
      <AipscbFeaturesUi />
      <AipscbProblemStatement />
      <AipscbGoals />
      <AipscbResearchInsights />
      <AipscbBenchmarkAnalysis />
      <AipscbUxAudit />
      <AipscbTypography />
      <AipscbFullPagePreview />
      <RelatedProjects currentSlug="aipscb-website" />
    </>
  );
}
