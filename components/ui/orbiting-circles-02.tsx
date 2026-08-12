"use client";

import React, { useSyncExternalStore } from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

// The center particle globe (components/ui/orbiting-circles-02-utils/particalsphear.tsx)
// is replaced by a fixed Figma logo at the orbit's center (see the "Center
// logo" block below) — re-add
// `import ParticleSphereAnimation from "@/components/ui/orbiting-circles-02-utils/particalsphear";`
// to restore the old particle animation if ever needed instead.

interface OrbitIcon {
  alt: string;
  angle: number;
  color: string;
}

// Real tool logos, randomly assigned to each orbit placeholder (see
// getRingLogosSnapshot below) so every page load gets a different
// arrangement without touching the orbit layout/animation markup. Figma is
// excluded here since it's fixed at the orbit's center instead (see the
// "Center logo" block below), not part of the rotating set.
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
    cachedRingLogos = orbits.map((orbit) => shuffledLogos(orbit.icons.length * 2));
  }
  return cachedRingLogos;
}
function getRingLogosServerSnapshot() {
  return null;
}

const orbits: { size: string; duration: number; icons: OrbitIcon[] }[] = [
  {
    size: "w-110 h-110 md:w-180 md:h-180",
    duration: 18,
    icons: [
      { alt: "Figma", angle: -60, color: "#FF7A00" },
      { alt: "Illustrator", angle: 0, color: "#38BDF8" },
      { alt: "Photoshop", angle: 60, color: "#8B5CF6" },
    ],
  },
  {
    size: "w-150 h-150 md:w-220 md:h-220",
    duration: 24,
    icons: [
      { alt: "Webflow", angle: 0, color: "#FB7185" },
      { alt: "After Effects", angle: -90, color: "#FF7A00" },
    ],
  },
  {
    size: "w-180 h-180 md:w-265 md:h-265",
    duration: 30,
    icons: [
      { alt: "Framer", angle: -60, color: "#38BDF8" },
      { alt: "Slack", angle: 0, color: "#8B5CF6" },
      { alt: "Notion", angle: 60, color: "#FB7185" },
    ],
  },
];

export default function OrbitingCirclesGlobeDemo() {
  const reducedMotion = useReducedMotion();
  const ringLogos = useSyncExternalStore(noopSubscribe, getRingLogosSnapshot, getRingLogosServerSnapshot);

  return (
    <div className="relative flex h-100 w-full shrink-0 justify-center overflow-hidden md:h-150">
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

      {/* Center logo — anchored at the exact same point the orbit rings share
          (bottom-0 left-1/2, shifted back by half its own size), so it sits
          fixed at the shared center while the rings rotate around it. Sized
          to roughly half the innermost ring's radius so it reads as a hub
          without crowding that ring's own orbiting icons, and styled as the
          same bordered, color-tinted "socket" the ring icons use. */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 aspect-square w-56 -translate-x-1/2 translate-y-1/2 rounded-full border border-ink-border bg-ink-900 p-4 md:w-90 md:p-6">
        <span
          aria-hidden
          className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full"
          style={{ backgroundColor: "#FF7A0022" }}
        >
          <Image src="/image/logo/Figma.svg" alt="" fill sizes="360px" className="object-contain p-2" />
        </span>
        <span className="sr-only">Figma</span>
      </div>

      {/* Orbiting rings */}
      {orbits.map((orbit, index) => {
        const isCW = index % 2 === 0;
        const orbitAnim = isCW ? "orbit-cw" : "orbit-ccw";
        const counterAnim = isCW ? "counter-cw" : "counter-ccw";

        const allIcons = [
          ...orbit.icons,
          ...orbit.icons.map((ic) => ({
            ...ic,
            angle: ic.angle + 180,
            alt: `${ic.alt}-mirror`,
          })),
        ];

        return (
          <div
            key={index}
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full border border-ink-border ${orbit.size}`}
          >
            {allIcons.map((iconData, iconIndex) => (
              <div
                key={iconIndex}
                className="absolute left-1/2 top-0 -ml-9 flex h-1/2 origin-bottom flex-col items-center justify-start"
                style={
                  {
                    "--start-angle": `${iconData.angle}deg`,
                    animation: reducedMotion ? "none" : `${orbitAnim} ${orbit.duration}s linear infinite`,
                    transform: reducedMotion ? `rotate(${iconData.angle}deg)` : undefined,
                  } as React.CSSProperties
                }
              >
                <div
                  className="relative z-10 -mt-9 rounded-full border border-ink-border bg-ink-900 p-3 sm:p-4"
                  style={
                    {
                      "--counter-offset": `${-iconData.angle}deg`,
                      animation: reducedMotion ? "none" : `${counterAnim} ${orbit.duration}s linear infinite`,
                      transform: reducedMotion ? `rotate(${-iconData.angle}deg)` : undefined,
                    } as React.CSSProperties
                  }
                >
                  {(() => {
                    const logoFile = ringLogos?.[index]?.[iconIndex];
                    const logoName = logoFile?.replace(/\.svg$/, "");
                    return (
                      <>
                        <span
                          aria-hidden
                          className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full md:h-10 md:w-10"
                          style={{ backgroundColor: `${iconData.color}22` }}
                        >
                          {logoFile ? (
                            <Image
                              src={`/image/logo/${encodeURIComponent(logoFile)}`}
                              alt={logoName ?? iconData.alt}
                              fill
                              sizes="40px"
                              className="rounded-full object-cover"
                            />
                          ) : (
                            <ImageIcon className="h-3 w-3 md:h-5 md:w-5" style={{ color: iconData.color }} />
                          )}
                        </span>
                        <span className="sr-only">{logoName ?? iconData.alt}</span>
                      </>
                    );
                  })()}
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
