"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Mail, ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { useLenis } from "@/hooks/use-lenis";
import { useMediaQuery } from "@/hooks/use-media-query";
import { LinkedinIcon } from "@/components/ui/icons";
import { WavyDots } from "@/components/ui/wavy-dots";
import { cn } from "@/lib/utils";
import { easePremium } from "@/lib/motion-tokens";
import { killAllScrollTriggers } from "@/lib/gsap-cleanup";

export function Nav() {
  const { scrollY } = useScroll();
  const { scrollTo } = useLenis();
  const pathname = usePathname();
  const isDesktop = useMediaQuery("(min-width: 640px)");
  const [isAtTop, setIsAtTop] = useState(true);
  const [manualOpen, setManualOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const atTop = latest < 24;
    setIsAtTop(atTop);
    if (atTop) setManualOpen(false);
  });

  // On mobile the menu is closed by default and only opens via the hamburger
  // toggle — scroll position shouldn't auto-expand it into a dropdown the
  // user didn't ask for. Desktop/tablet keeps the existing auto-expand-at-top
  // behavior untouched.
  const expanded = isDesktop ? isAtTop || manualOpen : manualOpen;

  return (
    <header className="fixed inset-x-0 top-4 z-[var(--z-nav)] flex justify-center px-4 sm:top-6">
      <motion.nav
        layout
        transition={{ layout: { duration: 0.6, ease: easePremium } }}
        onMouseLeave={() => !isAtTop && setManualOpen(false)}
        className={cn(
          "relative flex max-w-[94vw] items-center gap-10 rounded-full border px-4 py-2.5 transition-colors duration-500 sm:px-6 sm:py-3",
          expanded ? "sm:w-[min(1150px,92vw)] sm:justify-between sm:gap-8" : "sm:gap-[150px]",
          isAtTop
            ? "border-white/10 bg-white/5 backdrop-blur-md"
            : "border-ink-border bg-ink-900/70 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl",
        )}
      >
        {pathname === "/" ? (
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              scrollTo(0, { duration: 1.2 });
            }}
            className="flex shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-2"
            aria-label="Back to top"
          >
            <span className="relative flex h-[41.4px] w-[41.4px] shrink-0 items-center justify-center">
              <span className="relative h-full w-full overflow-hidden rounded-full bg-ink-800">
                <Image
                  src="/image/Profile-img01.png"
                  alt={siteConfig.name}
                  fill
                  sizes="41px"
                  className="object-cover"
                  priority
                />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-dot-pulse-glow rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-ink-950 bg-emerald-400" />
              </span>
            </span>
            <span className="whitespace-nowrap font-sans text-[16.1px] text-fg">{siteConfig.name}</span>
          </a>
        ) : (
          <Link
            href="/"
            onClick={killAllScrollTriggers}
            className="flex shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-2"
            aria-label="Go to homepage"
          >
            <span className="relative flex h-[41.4px] w-[41.4px] shrink-0 items-center justify-center">
              <span className="relative h-full w-full overflow-hidden rounded-full bg-ink-800">
                <Image
                  src="/image/Profile-img01.png"
                  alt={siteConfig.name}
                  fill
                  sizes="41px"
                  className="object-cover"
                  priority
                />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-dot-pulse-glow rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-ink-950 bg-emerald-400" />
              </span>
            </span>
            <span className="whitespace-nowrap font-sans text-[16.1px] text-fg">{siteConfig.name}</span>
          </Link>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {expanded ? (
            <motion.div
              key="links"
              layout
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.35, ease: easePremium }}
              className="absolute left-1/2 top-full mt-3 flex w-[min(88vw,20rem)] -translate-x-1/2 flex-col items-stretch gap-3 rounded-2xl border border-ink-border bg-ink-900/90 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:static sm:mt-0 sm:w-auto sm:translate-x-0 sm:flex-row sm:items-center sm:gap-6 sm:rounded-full sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none"
            >
              <ul className="flex flex-col items-stretch gap-1 sm:flex-row sm:items-center sm:gap-8">
                {siteConfig.nav.map((item) => {
                  const isAnchor = item.href.startsWith("#");
                  const isInternalPage = !isAnchor && !item.external;
                  // Anchors (e.g. "#work") only exist on the homepage — from any
                  // other page they need a real navigation to "/" + the hash
                  // rather than an in-page Lenis scroll to a selector that isn't
                  // there.
                  const isCrossPageAnchor = isAnchor && pathname !== "/";
                  const navLinkClassName =
                    "group relative flex items-center gap-1 whitespace-nowrap px-2 py-2 text-xs font-medium uppercase tracking-caption text-fg sm:px-1 sm:py-1 sm:text-sm";
                  const linkContent = (
                    <>
                      {item.label}
                      {item.href.endsWith(".pdf") && <ArrowUpRight aria-hidden className="h-3.5 w-3.5 text-accent-500" />}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-2 -bottom-0.5 h-px origin-center scale-x-0 bg-fg transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 sm:inset-x-1"
                      />
                    </>
                  );

                  return (
                    <li key={item.label}>
                      {isInternalPage || isCrossPageAnchor ? (
                        <Link
                          href={isCrossPageAnchor ? `/${item.href}` : item.href}
                          onClick={killAllScrollTriggers}
                          className={navLinkClassName}
                        >
                          {linkContent}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          onClick={(event) => {
                            if (!isAnchor) return;
                            event.preventDefault();
                            scrollTo(item.href, { offset: -32, duration: 1.2 });
                          }}
                          className={navLinkClassName}
                        >
                          {linkContent}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>

              <span aria-hidden className="h-px w-full bg-ink-border sm:h-5 sm:w-px" />

              <div className="flex items-center gap-2">
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-fg-muted transition-colors duration-300 hover:bg-ink-800 hover:text-fg"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-fg-muted transition-colors duration-300 hover:bg-ink-800 hover:text-fg"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.button
              key="toggle"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: easePremium }}
              type="button"
              onClick={() => setManualOpen(true)}
              onMouseEnter={() => setManualOpen(true)}
              aria-label="Open menu"
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full text-accent-500 transition-colors duration-300 hover:bg-ink-800 sm:flex"
            >
              <WavyDots />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Mobile-only hamburger toggle — persists across open/closed states
            (unlike the desktop WavyDots button above, which the
            AnimatePresence swap removes once expanded) so there's always a
            visible way to open or close the dropdown on mobile. */}
        <button
          type="button"
          onClick={() => setManualOpen((open) => !open)}
          aria-label={manualOpen ? "Close menu" : "Open menu"}
          aria-expanded={manualOpen}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-accent-500 transition-colors duration-300 hover:bg-ink-800 sm:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            {manualOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.2, ease: easePremium }}
                className="flex"
              >
                <X className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ opacity: 0, rotate: 45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -45 }}
                transition={{ duration: 0.2, ease: easePremium }}
                className="flex"
              >
                <Menu className="h-5 w-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </motion.nav>
    </header>
  );
}
