import type { Metadata } from "next";
import { KheloTechHero } from "@/components/sections/projects/khelo-tech/hero";
import { KheloTechAboutProject } from "@/components/sections/projects/khelo-tech/about-project";
import { KheloTechUiGallery } from "@/components/sections/projects/khelo-tech/ui-gallery";
import { KheloTechVenue } from "@/components/sections/projects/khelo-tech/venue";
import { KheloTechBooking } from "@/components/sections/projects/khelo-tech/booking";
import { KheloTechComm } from "@/components/sections/projects/khelo-tech/comm";
import { KheloTechMobileUi } from "@/components/sections/projects/khelo-tech/mobile-ui";
import { KheloTechWebFullUi } from "@/components/sections/projects/khelo-tech/web-full-ui";
import { RelatedProjects } from "@/components/sections/related-projects";

export const metadata: Metadata = {
  title: "Khelo Tech",
  description: "A grassroots sports-booking platform redesigned end-to-end for scale, from onboarding to live match tracking.",
};

export default function KheloTechCaseStudyPage() {
  return (
    <>
      <KheloTechHero />
      <KheloTechAboutProject />
      <KheloTechUiGallery />
      <KheloTechVenue />
      <KheloTechBooking />
      <KheloTechComm />
      <KheloTechMobileUi />
      <KheloTechWebFullUi />
      <RelatedProjects currentSlug="khelo-tech" />
    </>
  );
}
