import { TextImageShowcase } from "@/components/sections/projects/khelo-tech/text-image-showcase";

export function KheloTechComm() {
  return (
    <section className="bg-white px-6 sm:px-10 md:px-12 lg:px-[93.5px]">
      <TextImageShowcase
        eyebrow="Communication Page"
        heading="Communication Management"
        description="Complete venue hierarchy management with mapping, capacity control, role-based oversight, and operational visibility across all your locations."
        accentColor="#8a38f5"
        images={[
          {
            src: "/image/khelo-tech/comm/comm-img1.png",
            alt: "Khelo Tech messaging and announcements screen",
            crop: { top: "0%", left: "0%", width: "100%", height: "100%" },
          },
          {
            src: "/image/khelo-tech/comm/comm-img2.png",
            alt: "Khelo Tech notifications and alerts screen",
            crop: { top: "-1.6%", left: "-0.98%", width: "101.47%", height: "121.52%" },
          },
          {
            src: "/image/khelo-tech/comm/comm-img3.png",
            alt: "Khelo Tech communication templates screen",
            crop: { top: "0%", left: "0%", width: "100%", height: "100%" },
          },
        ]}
      />
    </section>
  );
}
