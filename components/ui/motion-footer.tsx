"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, ArrowUp, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLenis } from "@/hooks/use-lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { killAllScrollTriggers } from "@/lib/gsap-cleanup";
import { siteConfig } from "@/data/site-config";
import { LinkedinIcon } from "@/components/ui/icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. THEME-ADAPTIVE INLINE STYLES — repointed at this project's own design
// tokens (--color-ink-950/--color-fg/--color-accent-500, defined in
// app/globals.css) instead of the generic shadcn --background/--foreground
// set, and using the site's existing Fraunces/Geist fonts instead of a
// third typeface.
// -------------------------------------------------------------------------
const STYLES = `
.cinematic-footer-wrapper {
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;

  --pill-bg-1: color-mix(in oklch, var(--color-fg) 3%, transparent);
  --pill-bg-2: color-mix(in oklch, var(--color-fg) 1%, transparent);
  --pill-shadow: color-mix(in oklch, var(--color-ink-950) 50%, transparent);
  --pill-highlight: color-mix(in oklch, var(--color-fg) 10%, transparent);
  --pill-inset-shadow: color-mix(in oklch, var(--color-ink-950) 80%, transparent);
  --pill-border: color-mix(in oklch, var(--color-fg) 8%, transparent);

  --pill-bg-1-hover: color-mix(in oklch, var(--color-fg) 8%, transparent);
  --pill-bg-2-hover: color-mix(in oklch, var(--color-fg) 2%, transparent);
  --pill-border-hover: color-mix(in oklch, var(--color-fg) 20%, transparent);
  --pill-shadow-hover: color-mix(in oklch, var(--color-ink-950) 70%, transparent);
  --pill-highlight-hover: color-mix(in oklch, var(--color-fg) 20%, transparent);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(251, 113, 133, 0.5)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px rgba(251, 113, 133, 0.8)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 40s linear infinite;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

.footer-bg-grid {
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, color-mix(in oklch, var(--color-fg) 3%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklch, var(--color-fg) 3%, transparent) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%,
    color-mix(in oklch, var(--color-accent-500) 18%, transparent) 0%,
    color-mix(in oklch, #8b5cf6 15%, transparent) 40%,
    transparent 70%
  );
}

.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow:
      0 10px 30px -10px var(--pill-shadow),
      inset 0 1px 1px var(--pill-highlight),
      inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow:
      0 20px 40px -10px var(--pill-shadow-hover),
      inset 0 1px 1px var(--pill-highlight-hover);
  color: var(--color-fg);
}

.footer-giant-bg-text {
  font-family: var(--font-display);
  font-size: 22vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.02em;
  color: transparent;
  -webkit-text-stroke: 1px color-mix(in oklch, var(--color-fg) 5%, transparent);
  background: linear-gradient(180deg, color-mix(in oklch, var(--color-fg) 10%, transparent) 0%, transparent 60%);
  -webkit-background-clip: text;
  background-clip: text;
}

.footer-text-glow {
  background: linear-gradient(180deg, var(--color-fg) 0%, color-mix(in oklch, var(--color-fg) 40%, transparent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 20px color-mix(in oklch, var(--color-fg) 15%, transparent));
}

/* Cursor-tracking spotlight, adapted from the "Forever AI Components"
   04-spotlight-hover pattern: a radial glow plus a mask-revealed grid,
   both centered on --footer-spot-x/y (set imperatively in CinematicFooter,
   auto-orbiting when idle). Namespaced to avoid clashing with the ambient
   .footer-aurora/.footer-bg-grid layers underneath. */
.footer-spotlight-glow {
  background: radial-gradient(
    420px circle at var(--footer-spot-x, 50%) var(--footer-spot-y, 40%),
    color-mix(in oklch, var(--color-accent-500) 20%, transparent),
    transparent 45%
  );
}

.footer-spotlight-grid {
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, color-mix(in oklch, var(--color-fg) 14%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklch, var(--color-fg) 14%, transparent) 1px, transparent 1px);
  -webkit-mask-image: radial-gradient(300px circle at var(--footer-spot-x, 50%) var(--footer-spot-y, 40%), #000 0%, transparent 62%);
  mask-image: radial-gradient(300px circle at var(--footer-spot-x, 50%) var(--footer-spot-y, 40%), #000 0%, transparent 62%);
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE — GSAP-driven 3D tilt, scoped to this file.
// The site already has a Motion-spring-based MagneticButton elsewhere with
// a different feel; this one keeps the footer's own distinct tilt effect
// rather than conflating the two.
// -------------------------------------------------------------------------
type FooterMagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

const FooterMagneticButton = React.forwardRef<HTMLElement, FooterMagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement | null>(null);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
      const element = localRef.current;
      if (!element || reducedMotion) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.4,
            y: y * 0.4,
            rotationX: -y * 0.15,
            rotationY: x * 0.15,
            scale: 1.05,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, [reducedMotion]);

    return (
      <Component
        ref={(node: HTMLElement | null) => {
          localRef.current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) forwardedRef.current = node;
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  },
);
FooterMagneticButton.displayName = "FooterMagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN COMPONENT
// -------------------------------------------------------------------------
const MARQUEE_ITEMS = [
  "Product & UI/UX Design",
  "Design Systems",
  "Motion & Interaction",
  "Open to Select Projects",
  "4+ Years Experience",
];

const MarqueeItem = () => (
  <div className="flex items-center space-x-12 px-6">
    {MARQUEE_ITEMS.map((label, i) => (
      <React.Fragment key={label}>
        <span>{label}</span>
        <span className={i % 2 === 0 ? "text-accent-500/60" : "text-fg/30"}>✦</span>
      </React.Fragment>
    ))}
  </div>
);

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useLenis();
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.8, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          },
        },
      );

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 40%",
            end: "bottom bottom",
            scrub: 1,
          },
        },
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  // Cursor-tracking spotlight (footer only) — adapted from the "Forever AI
  // Components" 04-spotlight-hover demo: pointer position drives CSS custom
  // properties consumed by .footer-spotlight-glow/.footer-spotlight-grid.
  // Rect is cached on resize (not re-read per pointermove) to avoid layout
  // thrash; the spotlight auto-orbits slowly when idle, freezes to a static
  // position under prefers-reduced-motion, and its rAF loop is stopped
  // entirely (not just skipped) whenever the tab is hidden or the footer is
  // out of view.
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    let rect = el.getBoundingClientRect();
    let hovering = false;
    let angle = 0;
    let rafId = 0;
    let tabHidden = document.hidden;
    let inView = true;

    const applyPosition = (x: number, y: number) => {
      el.style.setProperty("--footer-spot-x", `${x}px`);
      el.style.setProperty("--footer-spot-y", `${y}px`);
    };

    const refreshRect = () => {
      rect = el.getBoundingClientRect();
    };

    const handlePointerMove = (event: PointerEvent) => {
      hovering = true;
      applyPosition(event.clientX - rect.left, event.clientY - rect.top);
    };

    const handlePointerLeave = () => {
      hovering = false;
    };

    window.addEventListener("resize", refreshRect);
    el.addEventListener("pointermove", handlePointerMove);
    el.addEventListener("pointerleave", handlePointerLeave);

    if (reducedMotion) {
      applyPosition(rect.width * 0.5, rect.height * 0.35);
      return () => {
        window.removeEventListener("resize", refreshRect);
        el.removeEventListener("pointermove", handlePointerMove);
        el.removeEventListener("pointerleave", handlePointerLeave);
      };
    }

    const tick = () => {
      angle += 0.006;
      if (!hovering) {
        applyPosition(rect.width * (0.5 + Math.cos(angle) * 0.32), rect.height * (0.5 + Math.sin(angle * 1.3) * 0.32));
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && !tabHidden && inView) rafId = requestAnimationFrame(tick);
    };
    const stopLoop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const handleVisibilityChange = () => {
      tabHidden = document.hidden;
      if (tabHidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 },
    );
    io.observe(el);

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener("resize", refreshRect);
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      io.disconnect();
    };
  }, [reducedMotion]);

  const handleAnchorClick = (href: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    scrollTo(href, { offset: -32, duration: 1.2 });
  };

  const scrollToTop = () => scrollTo(0, { duration: 1.2 });

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <div
        ref={wrapperRef}
        className="relative h-screen w-full"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer
          ref={footerRef}
          className="cinematic-footer-wrapper fixed bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-ink-950 text-fg"
        >
          <div className="footer-aurora pointer-events-none absolute left-1/2 top-1/2 z-0 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[80px]" />
          <div className="footer-bg-grid pointer-events-none absolute inset-0 z-0" />
          <div className="footer-spotlight-grid pointer-events-none absolute inset-0 z-0" />
          <div className="footer-spotlight-glow pointer-events-none absolute inset-0 z-0" />

          <div
            ref={giantTextRef}
            className="footer-giant-bg-text pointer-events-none absolute -bottom-[5vh] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap"
          >
            KAMRAN
          </div>

          <div className="absolute left-0 top-12 z-10 w-full -rotate-2 scale-110 overflow-hidden border-y border-ink-border bg-ink-950/60 py-4 shadow-2xl backdrop-blur-md">
            <div className="flex w-max animate-footer-scroll-marquee text-xs font-bold uppercase tracking-[0.3em] text-fg-muted md:text-sm">
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          <div className="relative z-10 mx-auto mt-20 flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6">
            <h2
              ref={headingRef}
              className="footer-text-glow mb-12 text-center text-5xl font-black tracking-tighter md:text-8xl"
            >
              Let&rsquo;s build something memorable.
            </h2>

            <div ref={linksRef} className="flex w-full flex-col items-center gap-6">
              <div className="flex w-full flex-wrap justify-center gap-4">
                <FooterMagneticButton
                  as="a"
                  href={`mailto:${siteConfig.email}`}
                  className="footer-glass-pill group flex items-center gap-3 rounded-full px-10 py-5 text-sm font-bold text-fg md:text-base"
                >
                  <Mail className="h-5 w-5 text-fg-muted transition-colors group-hover:text-fg" />
                  Email Me
                </FooterMagneticButton>

                <FooterMagneticButton
                  as="a"
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-glass-pill group flex items-center gap-3 rounded-full px-10 py-5 text-sm font-bold text-fg md:text-base"
                >
                  <LinkedinIcon className="h-5 w-5 text-fg-muted transition-colors group-hover:text-fg" />
                  LinkedIn
                </FooterMagneticButton>
              </div>

              <div className="mt-2 flex w-full flex-wrap justify-center gap-3 md:gap-6">
                <FooterMagneticButton
                  as={Link}
                  href="/about"
                  onClick={killAllScrollTriggers}
                  className="footer-glass-pill rounded-full px-6 py-3 text-xs font-medium text-fg-muted hover:text-fg md:text-sm"
                >
                  About
                </FooterMagneticButton>
                {pathname === "/" ? (
                  <FooterMagneticButton
                    as="a"
                    href="#work"
                    onClick={handleAnchorClick("#work")}
                    className="footer-glass-pill rounded-full px-6 py-3 text-xs font-medium text-fg-muted hover:text-fg md:text-sm"
                  >
                    Projects
                  </FooterMagneticButton>
                ) : (
                  <FooterMagneticButton
                    as={Link}
                    href="/#work"
                    onClick={killAllScrollTriggers}
                    className="footer-glass-pill rounded-full px-6 py-3 text-xs font-medium text-fg-muted hover:text-fg md:text-sm"
                  >
                    Projects
                  </FooterMagneticButton>
                )}
                <FooterMagneticButton
                  as="a"
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-glass-pill flex items-center gap-1 rounded-full px-6 py-3 text-xs font-medium text-fg-muted hover:text-fg md:text-sm"
                >
                  Resume
                  <ArrowUpRight aria-hidden className="h-3.5 w-3.5 text-accent-500" />
                </FooterMagneticButton>
              </div>
            </div>
          </div>

          <div className="relative z-20 flex w-full flex-col items-center justify-between gap-6 px-6 pb-8 md:flex-row md:px-12">
            <div className="order-2 text-[10px] font-semibold uppercase tracking-widest text-fg-muted md:order-1 md:text-xs">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </div>

            <FooterMagneticButton
              as="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="footer-glass-pill group order-3 flex h-12 w-12 items-center justify-center rounded-full text-fg-muted hover:text-fg"
            >
              <ArrowUp className="h-5 w-5 transform transition-transform duration-300 group-hover:-translate-y-1.5" />
            </FooterMagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}
