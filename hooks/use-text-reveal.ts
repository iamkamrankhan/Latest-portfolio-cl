"use client";

import { useRef } from "react";
import SplitType from "split-type";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useIsomorphicLayoutEffect } from "@/hooks/use-isomorphic-layout-effect";

gsap.registerPlugin(ScrollTrigger);

interface UseTextRevealOptions {
  splitBy?: "words" | "chars" | "lines";
  trigger?: "mount" | "scroll";
  delay?: number;
  stagger?: number;
}

export function useTextReveal<T extends HTMLElement>({
  splitBy = "words",
  trigger = "scroll",
  delay = 0,
  stagger = 0.04,
}: UseTextRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      el.style.opacity = "1";
      return;
    }

    const types: ("words" | "chars" | "lines")[] =
      splitBy === "chars" ? ["lines", "chars"] : splitBy === "lines" ? ["lines"] : ["lines", "words"];
    const split = new SplitType(el, { types });
    const targets = splitBy === "chars" ? split.chars : splitBy === "lines" ? split.lines : split.words;

    gsap.set(targets, { yPercent: 110, opacity: 0 });

    const animation = gsap.to(targets, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      delay,
      stagger,
      ease: "expo.out",
      paused: trigger === "scroll",
    });

    let scrollTrigger: ScrollTrigger | undefined;
    if (trigger === "scroll") {
      scrollTrigger = ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        onEnter: () => animation.play(),
      });
    }

    return () => {
      animation.kill();
      scrollTrigger?.kill();
      split.revert();
    };
  }, [splitBy, trigger, delay, stagger, reducedMotion]);

  return ref;
}
