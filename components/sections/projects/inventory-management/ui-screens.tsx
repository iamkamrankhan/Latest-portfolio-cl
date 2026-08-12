import { dmSerifDisplay } from "@/lib/fonts";
import { Reveal } from "@/components/ui/reveal";
import { DiagonalMarqueeRows, type DiagonalMarqueeTile } from "@/components/ui/diagonal-marquee-rows";

const TILES: DiagonalMarqueeTile[] = [
  { src: "/image/inventory-management/ui-screens/cards/tile-01.png", alt: "Request detail screen with requested items table" },
  { src: "/image/inventory-management/ui-screens/cards/tile-02.png", alt: "Product details screen for a cricket bat with barcode" },
  { src: "/image/inventory-management/ui-screens/cards/tile-03.png", alt: "Edit item form with product image and specification fields" },
  { src: "/image/inventory-management/ui-screens/cards/tile-04.png", alt: "Warehouse item list showing condition and status" },
  { src: "/image/inventory-management/ui-screens/cards/tile-05.png", alt: "Warehouse detail screen with overall inventory table" },
  { src: "/image/inventory-management/ui-screens/cards/tile-06.png", alt: "Inventory dashboard with stock summary cards" },
  { src: "/image/inventory-management/ui-screens/cards/tile-07.png", alt: "Requests list screen with approval status" },
  { src: "/image/inventory-management/ui-screens/cards/tile-08.png", alt: "Low stock alert panel with item quantities" },
  { src: "/image/inventory-management/ui-screens/cards/tile-09.png", alt: "Product history timeline screen" },
  { src: "/image/inventory-management/ui-screens/cards/tile-10.png", alt: "User management screen with users list and approval requests" },
  { src: "/image/inventory-management/ui-screens/cards/tile-11.png", alt: "Overview dashboard with inventory and low stock alert tables" },
  { src: "/image/inventory-management/ui-screens/cards/tile-12.png", alt: "District wise inventory table with item requests" },
];

export function ImsUiScreens() {
  return (
    <section className="flex flex-col items-center gap-8 overflow-hidden bg-[#080013] py-16 sm:gap-10 md:py-20 lg:gap-10 lg:py-24">
      <Reveal
        as="h2"
        className={`${dmSerifDisplay.className} px-6 text-center text-[clamp(1.75rem,1.2rem+2.2vw,2.625rem)] leading-[1.3] tracking-[0.02em] text-white`}
        delay={0.1}
        y={14}
      >
        UI Screens
      </Reveal>

      {/* The marquee tiles already animate continuously on their own — no
          extra reveal wrapping inside, just the section/heading cascade. */}
      <div className="relative w-full overflow-hidden bg-[#080013]" style={{ aspectRatio: "1440 / 908" }}>
        <DiagonalMarqueeRows tiles={TILES} />
      </div>
    </section>
  );
}
