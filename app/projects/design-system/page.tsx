import type { Metadata } from "next";
import { DsHero } from "@/components/sections/projects/design-system/hero";
import { DsOverview } from "@/components/sections/projects/design-system/overview";
import { DsMethodology } from "@/components/sections/projects/design-system/methodology";
import { DsColorSystem } from "@/components/sections/projects/design-system/color-system";
import { DsTypography } from "@/components/sections/projects/design-system/typography";
import { DsIconSet } from "@/components/sections/projects/design-system/icon-set";
import { DsShadows } from "@/components/sections/projects/design-system/shadows";
import { DsCornerRadius } from "@/components/sections/projects/design-system/corner-radius";
import { DsSpacing } from "@/components/sections/projects/design-system/spacing";
import { DsDesignComponents } from "@/components/sections/projects/design-system/design-components";
import { RelatedProjects } from "@/components/sections/related-projects";

export const metadata: Metadata = {
  title: "Design System",
  description: "A comprehensive design system built to establish consistency, scalability, and cohesive user experiences across products.",
};

export default function DesignSystemCaseStudyPage() {
  return (
    <>
      <DsHero />
      <DsOverview />
      <DsMethodology />
      <DsColorSystem />
      <DsTypography />
      <DsIconSet />
      <DsShadows />
      <DsCornerRadius />
      <DsSpacing />
      <DsDesignComponents />
      <RelatedProjects currentSlug="design-system" />
    </>
  );
}
