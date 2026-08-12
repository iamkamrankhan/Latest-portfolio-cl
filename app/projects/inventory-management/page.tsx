import type { Metadata } from "next";
import { ImsHero } from "@/components/sections/projects/inventory-management/hero";
import { ImsOverview } from "@/components/sections/projects/inventory-management/overview";
import { ImsProblemSolution } from "@/components/sections/projects/inventory-management/problem-solution";
import { ImsUserResearch } from "@/components/sections/projects/inventory-management/user-research";
import { ImsResearchFindings } from "@/components/sections/projects/inventory-management/research-findings";
import { ImsUserFlow } from "@/components/sections/projects/inventory-management/user-flow";
import { ImsFeaturedMockup } from "@/components/sections/projects/inventory-management/featured-mockup";
import { ImsDesignChallenges } from "@/components/sections/projects/inventory-management/design-challenges";
import { ImsTypography } from "@/components/sections/projects/inventory-management/typography";
import { ImsUiScreens } from "@/components/sections/projects/inventory-management/ui-screens";
import { RelatedProjects } from "@/components/sections/related-projects";

export const metadata: Metadata = {
  title: "Inventory Management System",
  description: "A role-based web platform designed to digitize a manual government inventory process across warehouses, departments, and user levels.",
};

export default function InventoryManagementCaseStudyPage() {
  return (
    <>
      <ImsHero />
      <ImsOverview />
      <ImsProblemSolution />
      <ImsUserResearch />
      <ImsResearchFindings />
      <ImsUserFlow />
      <ImsFeaturedMockup />
      <ImsDesignChallenges />
      <ImsTypography />
      <ImsUiScreens />
      <RelatedProjects currentSlug="inventory-management" />
    </>
  );
}
