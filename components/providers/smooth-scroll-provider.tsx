"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LenisContext } from "@/hooks/use-lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const instance = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });
    lenisRef.current = instance;

    instance.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      instance.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      instance.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Lenis measures scroll limits via a ResizeObserver on document.documentElement,
  // but that observer doesn't reliably re-fire across Next.js client-side route
  // swaps (the document resizes without a matching callback), so Lenis keeps
  // clamping scroll to the previous page's height. Forcing a resize once the new
  // route's DOM has committed keeps its limit in sync with the actual page.
  useEffect(() => {
    lenisRef.current?.resize();
  }, [pathname]);

  const value = useMemo(
    () => ({
      get lenis() {
        return lenisRef.current;
      },
      scrollTo: (target: string | number | HTMLElement, options?: Parameters<Lenis["scrollTo"]>[1]) => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, options);
          return;
        }
        const behavior = reducedMotion ? "auto" : "smooth";
        if (typeof target === "number") {
          window.scrollTo({ top: target, behavior });
        } else if (typeof target === "string") {
          document.querySelector(target)?.scrollIntoView({ behavior });
        } else {
          target.scrollIntoView({ behavior });
        }
      },
    }),
    [reducedMotion],
  );

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}
