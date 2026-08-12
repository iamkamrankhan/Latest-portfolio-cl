"use client";

import { useEffect, useState } from "react";
import { useMotionValue, type MotionValue } from "motion/react";

interface LoadingProgressResult {
  progress: MotionValue<number>;
  isComplete: boolean;
}

/**
 * Tracks real page-readiness signals — image decode completion, web font
 * loading, and the window `load` event — and combines them into a 0-100
 * value. Because a portfolio this asset-light can report "fully loaded" in
 * a handful of milliseconds, the raw signal is capped by a smooth
 * asymptotic ceiling that rises on its own over time; that ceiling only
 * limits how fast the *display* can climb, it never manufactures 100 —
 * only true readiness does that.
 */
export function useLoadingProgress(): LoadingProgressResult {
  const progress = useMotionValue(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (isComplete) return;

    const state = { imagesTotal: 0, imagesLoaded: 0, fontsReady: false, windowLoaded: false };
    const startedAt = performance.now();
    let rafId = 0;
    let displayed = 0;

    // Lazy-loaded images (e.g. below-the-fold project covers) are
    // intentionally deferred by the browser until they near the viewport —
    // gating readiness on them would keep the loader stuck forever, since
    // they'd never fetch during initial load. Only eager/priority images
    // count toward "page ready."
    const images = Array.from(document.images).filter((img) => img.loading !== "lazy");
    state.imagesTotal = images.length;
    state.imagesLoaded = images.filter((img) => img.complete).length;

    const onImageSettled = () => {
      state.imagesLoaded += 1;
    };
    images.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", onImageSettled, { once: true });
        img.addEventListener("error", onImageSettled, { once: true });
      }
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        state.fontsReady = true;
      });
    } else {
      state.fontsReady = true;
    }

    const onWindowLoad = () => {
      state.windowLoaded = true;
    };
    if (document.readyState === "complete") {
      state.windowLoaded = true;
    } else {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    const tick = () => {
      const elapsed = performance.now() - startedAt;
      const imageFraction = state.imagesTotal > 0 ? state.imagesLoaded / state.imagesTotal : 1;
      const realProgress = (imageFraction * 0.5 + (state.fontsReady ? 0.25 : 0) + (state.windowLoaded ? 0.25 : 0)) * 100;
      const ready = state.imagesLoaded >= state.imagesTotal && state.fontsReady && state.windowLoaded;

      // Asymptotic curve: fast at first, then trails off — never reaches 100 on its own.
      const simulatedCeiling = 98 * (1 - Math.exp(-elapsed / 1400));
      const target = ready ? 100 : Math.min(realProgress, simulatedCeiling);

      displayed += (target - displayed) * 0.12;
      if (Math.abs(target - displayed) < 0.05) displayed = target;
      progress.set(Math.min(100, Math.max(0, displayed)));

      if (ready && displayed >= 99.9) {
        progress.set(100);
        setIsComplete(true);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", onWindowLoad);
      images.forEach((img) => {
        img.removeEventListener("load", onImageSettled);
        img.removeEventListener("error", onImageSettled);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isComplete]);

  return { progress, isComplete };
}
