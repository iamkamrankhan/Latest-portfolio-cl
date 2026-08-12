"use client";

import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

// Ring badges use real tool logos from /public/image/logo, randomly assigned
// per page load (see getRingLogosSnapshot below) — Figma is excluded from
// this pool since it's fixed at the orbit's center instead (see the "Center
// logo" block further down), not part of the rotating set.
interface OrbitIcon {
  alt: string;
  angle: number;
  color: string;
}

interface Orbit {
  /** Diameter as a % of the square orbit stage, symmetric inset on all sides. */
  inset: number;
  duration: number;
  badgeSize: string;
  icons: OrbitIcon[];
}

// Outer ring rotates slowest, inner ring fastest — sizes chosen so the
// three rings sit at even radial spacing within the stage.
const orbits: Orbit[] = [
  {
    inset: 0,
    duration: 34,
    badgeSize: "size-12 md:size-14",
    icons: [
      { alt: "Tool slot", angle: -45, color: "#FF7A00" },
      { alt: "Tool slot", angle: 135, color: "#38BDF8" },
    ],
  },
  {
    inset: 16,
    duration: 22,
    badgeSize: "size-11 md:size-12",
    icons: [
      { alt: "Photoshop", angle: -90, color: "#31A8FF" },
      { alt: "Webflow", angle: 30, color: "#4353FF" },
      { alt: "After Effects", angle: 150, color: "#9999FF" },
    ],
  },
  {
    inset: 30,
    duration: 14,
    badgeSize: "size-9 md:size-10",
    icons: [
      { alt: "Figma", angle: -90, color: "#A259FF" },
      { alt: "Illustrator", angle: 90, color: "#FF9A3D" },
    ],
  },
];

const LOGO_FILES = [
  "AI.png",
  "After effect.svg",
  "CSS.svg",
  "HTML.svg",
  "Invision.svg",
  "Notion.png",
  "PR.svg",
  "PS.svg",
  "XD01.png",
];

function shuffledLogos(count: number): string[] {
  const pool = [...LOGO_FILES];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

// Drawn once per client session (not per render) via useSyncExternalStore,
// mirroring the SSR-safe pattern in hooks/use-media-query.ts: the server
// snapshot stays null so markup matches during hydration, then the real
// random arrangement takes over on the client.
let cachedRingLogos: string[][] | null = null;
const noopSubscribe = () => () => {};
function getRingLogosSnapshot() {
  if (!cachedRingLogos) {
    cachedRingLogos = orbits.map((orbit) => shuffledLogos(orbit.icons.length));
  }
  return cachedRingLogos;
}
function getRingLogosServerSnapshot() {
  return null;
}

export default function StackFeatureSection() {
  const reducedMotion = useReducedMotion();
  const ringLogos = useSyncExternalStore(noopSubscribe, getRingLogosSnapshot, getRingLogosServerSnapshot);

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <style>{`
        @keyframes orbit-cw {
          from { transform: rotate(var(--start-angle)) }
          to   { transform: rotate(calc(var(--start-angle) + 360deg)) }
        }
        @keyframes orbit-ccw {
          from { transform: rotate(var(--start-angle)) }
          to   { transform: rotate(calc(var(--start-angle) - 360deg)) }
        }
        @keyframes counter-cw {
          from { transform: rotate(var(--counter-offset, 0deg)) }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) - 360deg)) }
        }
        @keyframes counter-ccw {
          from { transform: rotate(var(--counter-offset, 0deg)) }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) + 360deg)) }
        }
      `}</style>

      <div className="relative aspect-square h-[88%]">
        {orbits.map((orbit, index) => {
          const isCW = index % 2 === 0;
          const orbitAnim = isCW ? "orbit-cw" : "orbit-ccw";
          const counterAnim = isCW ? "counter-cw" : "counter-ccw";

          return (
            <div
              key={orbit.inset}
              className="absolute rounded-full border border-dotted border-white/25"
              style={{ inset: `${orbit.inset}%` }}
            >
              {orbit.icons.map((iconData, iconIndex) => {
                const logoFile = ringLogos?.[index]?.[iconIndex];
                const logoName = logoFile?.replace(/\.(svg|png)$/, "");

                return (
                  <div
                    key={`${iconData.alt}-${iconIndex}`}
                    className="absolute inset-0"
                    style={
                      {
                        "--start-angle": `${iconData.angle}deg`,
                        animation: reducedMotion ? "none" : `${orbitAnim} ${orbit.duration}s linear infinite`,
                        transform: reducedMotion ? `rotate(${iconData.angle}deg)` : undefined,
                      } as CSSProperties
                    }
                  >
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                      <div
                        style={
                          {
                            "--counter-offset": `${-iconData.angle}deg`,
                            animation: reducedMotion ? "none" : `${counterAnim} ${orbit.duration}s linear infinite`,
                            transform: reducedMotion ? `rotate(${-iconData.angle}deg)` : undefined,
                          } as CSSProperties
                        }
                      >
                        <span
                          aria-hidden
                          className={`relative flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-ink-900/70 shadow-[0_10px_28px_-10px_rgba(0,0,0,0.7)] backdrop-blur-md ${orbit.badgeSize}`}
                          style={{ boxShadow: `0 0 22px -2px ${iconData.color}66, 0 10px 24px -10px rgba(0,0,0,0.7)` }}
                        >
                          {logoFile ? (
                            <Image
                              src={`/image/logo/${encodeURIComponent(logoFile)}`}
                              alt=""
                              fill
                              sizes="56px"
                              className="rounded-full object-cover"
                            />
                          ) : (
                            <ImageIcon className="h-1/2 w-1/2" style={{ color: iconData.color }} />
                          )}
                        </span>
                        <span className="sr-only">{logoName ?? iconData.alt}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}

        {/* Center logo — fixed at the orbit's shared center (same inset-based
            centering as the rings above), never rotates, while the rings
            orbit around it. */}
        <div
          className="absolute flex items-center justify-center rounded-full border border-white/10"
          style={{
            inset: "38%",
            background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.1), rgba(10,10,10,0.95) 72%)",
            boxShadow: "0 0 70px -10px rgba(255,255,255,0.15), inset 0 0 32px rgba(0,0,0,0.5)",
          }}
        >
          <span aria-hidden className="relative h-2/5 w-2/5">
            <Image src="/image/logo/Figma.svg" alt="" fill sizes="120px" className="object-contain" />
          </span>
          <span className="sr-only">Figma</span>
        </div>
      </div>
    </div>
  );
}
