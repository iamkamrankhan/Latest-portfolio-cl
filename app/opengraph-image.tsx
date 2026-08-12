import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(120% 120% at 15% 15%, rgba(255,122,0,0.25) 0%, transparent 55%), #0A0A0A",
          color: "#F5F3EF",
          fontSize: 28,
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#FF7A00", textTransform: "uppercase" }}>
          {siteConfig.role} · 4+ Years
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 84, fontWeight: 600, lineHeight: 1.05 }}>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: "#9C9890", maxWidth: 820 }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
