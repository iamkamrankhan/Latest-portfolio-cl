import { TextImageShowcase } from "@/components/sections/projects/khelo-tech/text-image-showcase";

export function KheloTechVenue() {
  return (
    <section className="bg-white px-6 sm:px-10 md:px-12 lg:px-[93.5px]">
      <TextImageShowcase
        eyebrow="Venue Page"
        heading="Venue Management"
        description="Complete venue hierarchy management with mapping, capacity control, role-based oversight, and operational visibility across all your locations."
        accentColor="#8a38f5"
        images={[
          {
            src: "/image/khelo-tech/venue/venue-img1.png",
            alt: "Khelo Tech venue mapping and clusters screen",
            crop: { top: "-0.45%", left: "0.11%", width: "100%", height: "108.56%" },
          },
          {
            src: "/image/khelo-tech/venue/venue-img2.png",
            alt: "Khelo Tech hierarchical venue structure screen",
            crop: { top: "-0.58%", left: "-0.33%", width: "100.83%", height: "115.6%" },
          },
          {
            src: "/image/khelo-tech/venue/venue-img3.png",
            alt: "Khelo Tech capacity and roles management screen",
            crop: { top: "-3.9%", left: "-0.28%", width: "101.01%", height: "123.47%" },
          },
        ]}
      />
    </section>
  );
}
