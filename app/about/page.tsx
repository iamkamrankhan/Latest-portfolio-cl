import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about-page/hero";
import { DesignApproach } from "@/components/sections/about-page/design-approach";
import { Principles } from "@/components/sections/about-page/principles";
import { ToolsSection } from "@/components/sections/about-page/tools";

export const metadata: Metadata = {
  title: "About",
  description: "Get to know Kamran Khan — a Product Designer with 4+ years of experience, his design process, principles, and the tools behind the work.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <ToolsSection />
      <DesignApproach />
      <Principles />
    </>
  );
}
