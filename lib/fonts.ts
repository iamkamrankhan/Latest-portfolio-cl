import localFont from "next/font/local";
import { DM_Serif_Display, DM_Serif_Text, Fraunces, Geist, Sora } from "next/font/google";

export const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
  display: "swap",
});

export const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

// Scoped to the Khelo Tech case-study page's serif headings only (matches
// that Figma design's own type choice) — not wired into the root layout,
// so it never affects the rest of the site's Fraunces/Geist pairing.
export const dmSerifText = DM_Serif_Text({
  variable: "--font-khelo-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

// Scoped to the Inventory Management System case-study page's serif
// headings only (matches that Figma design's own type choice) — not wired
// into the root layout.
export const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-ims-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

// Scoped to the Design System case-study page's display headings only
// (matches that Figma design's own type choice — Clash Display isn't on
// Google Fonts, so it's self-hosted from the provided font files). Not
// wired into the root layout.
export const clashDisplay = localFont({
  variable: "--font-ds-display",
  display: "swap",
  src: [
    { path: "../public/fonts/ClashDisplay-Extralight.woff", weight: "200", style: "normal" },
    { path: "../public/fonts/ClashDisplay-Light.woff", weight: "300", style: "normal" },
    { path: "../public/fonts/ClashDisplay-Regular.woff", weight: "400", style: "normal" },
    { path: "../public/fonts/ClashDisplay-Medium.woff", weight: "500", style: "normal" },
    { path: "../public/fonts/ClashDisplay-Semibold.woff", weight: "600", style: "normal" },
    { path: "../public/fonts/ClashDisplay-Bold.woff", weight: "700", style: "normal" },
  ],
});

// Scoped to the Design System case-study page's body text only (matches
// that Figma design's own type choice — Satoshi isn't on Google Fonts, so
// it's self-hosted from the provided font files). Not wired into the root
// layout.
export const satoshi = localFont({
  variable: "--font-ds-sans",
  display: "swap",
  src: [
    { path: "../public/fonts/Satoshi-Light.woff", weight: "300", style: "normal" },
    { path: "../public/fonts/Satoshi-Regular.woff", weight: "400", style: "normal" },
    { path: "../public/fonts/Satoshi-Medium.woff", weight: "500", style: "normal" },
    { path: "../public/fonts/Satoshi-Bold.woff", weight: "700", style: "normal" },
    { path: "../public/fonts/Satoshi-Black.woff", weight: "900", style: "normal" },
    { path: "../public/fonts/Satoshi-BlackItalic.woff", weight: "900", style: "italic" },
  ],
});

// Scoped to the AIPSCB Website case-study page's body/heading text only
// (matches that Figma design's own type choice — Sora is on Google Fonts).
// Not wired into the root layout.
export const sora = Sora({
  variable: "--font-aipscb-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});
