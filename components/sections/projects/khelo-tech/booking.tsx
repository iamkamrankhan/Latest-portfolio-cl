import { TextImageShowcase } from "@/components/sections/projects/khelo-tech/text-image-showcase";

const GLOW_GRADIENT =
  "radial-gradient(ellipse 46% 120% at 50% 29%, rgba(117,63,201,0.7) 0%, rgba(88,47,151,0.525) 25%, rgba(59,32,101,0.35) 50%, rgba(29,16,50,0.175) 75%, rgba(0,0,0,0) 100%)";

export function KheloTechBooking() {
  return (
    <section className="relative overflow-hidden bg-[#040517] px-6 sm:px-10 md:px-12 lg:px-[93.5px]">
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{ left: "-10vw", top: "-6.11vw", width: "118.06vw", height: "45.14vw", background: GLOW_GRADIENT }}
      />

      <TextImageShowcase
        eyebrow="Booking Page"
        heading="Booking Management"
        description="Complete venue hierarchy management with mapping, capacity control, role-based oversight, and operational visibility across all your locations."
        accentColor="#ffb535"
        headingColor="#ffffff"
        descriptionColor="#bebebe"
        images={[
          {
            src: "/image/khelo-tech/booking/booking-img1.png",
            alt: "Khelo Tech booking calendar and slot management screen",
            crop: { top: "-0.11%", left: "0.04%", width: "100%", height: "112.49%" },
          },
          {
            src: "/image/khelo-tech/booking/booking-img2.png",
            alt: "Khelo Tech booking approvals and requests screen",
            crop: { top: "-2.53%", left: "-0.08%", width: "100%", height: "142.98%" },
          },
          {
            src: "/image/khelo-tech/booking/booking-img3.png",
            alt: "Khelo Tech booking analytics screen",
            crop: { top: "0%", left: "0%", width: "100%", height: "100%" },
          },
        ]}
      />
    </section>
  );
}
