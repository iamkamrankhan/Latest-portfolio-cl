"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const TUBES_CURSOR_CDN_URL =
  "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js";

interface TubesCursorInstance {
  dispose: () => void;
  tubes: {
    setColors: (colors: string[]) => void;
    setLightsColors: (colors: string[]) => void;
  };
}

type TubesCursorFactory = (
  canvas: HTMLCanvasElement,
  options: {
    tubes: {
      colors: string[];
      lights: { intensity: number; colors: string[] };
    };
  },
) => TubesCursorInstance;

// `import()` with a literal CDN URL would otherwise get statically analyzed
// (and rejected) by both the bundler and tsc. Routing it through `new
// Function` forces a genuine runtime-only ESM import that neither can see.
const importFromCdn = (url: string): Promise<{ default: TubesCursorFactory }> =>
  new Function("url", "return import(url)")(url);

const randomColors = (count: number) =>
  Array.from({ length: count }, () => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0"));

interface TubesCursorBackgroundProps {
  className?: string;
  tubeColors?: string[];
  lightColors?: string[];
  lightIntensity?: number;
  interactive?: boolean;
}

export function TubesCursorBackground({
  className,
  tubeColors = ["#FF7A00", "#8B5CF6", "#38BDF8"],
  lightColors = ["#FF7A00", "#38BDF8", "#8B5CF6", "#FFC285"],
  lightIntensity = 200,
  interactive = true,
}: TubesCursorBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<TubesCursorInstance | null>(null);

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    if (!container) return;

    // Created and owned imperatively (not via JSX/ref) so React never tracks
    // this canvas as one of its own children. The third-party library's own
    // dispose() can detach/replace the canvas internally on cleanup; if React
    // also thought it owned that node, its unmount would later try to
    // removeChild an already-detached node and throw during route changes.
    const canvas = document.createElement("canvas");
    canvas.className = "h-full w-full";
    container.appendChild(canvas);

    // A short delay ensures the canvas has been painted with its final
    // layout size before the library reads it — initializing too early
    // produces a "Computed radius is NaN" error from zero-size geometry.
    const initTimer = setTimeout(() => {
      importFromCdn(TUBES_CURSOR_CDN_URL)
        .then((module) => {
          if (cancelled) return;
          appRef.current = module.default(canvas, {
            tubes: {
              colors: tubeColors,
              lights: { intensity: lightIntensity, colors: lightColors },
            },
          });
        })
        .catch((err) => console.error("Failed to load TubesCursor module:", err));
    }, 100);

    return () => {
      cancelled = true;
      clearTimeout(initTimer);
      appRef.current?.dispose();
      appRef.current = null;
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClick = () => {
    if (!interactive || !appRef.current) return;
    appRef.current.tubes.setColors(randomColors(3));
    appRef.current.tubes.setLightsColors(randomColors(4));
  };

  return (
    <div
      onClick={handleClick}
      className={cn("absolute inset-0 overflow-hidden", interactive && "cursor-pointer", className)}
    >
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}
