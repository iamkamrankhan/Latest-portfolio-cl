"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Minus, Plus, type LucideIcon } from "lucide-react";
import { useCursor } from "@/hooks/use-cursor";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { cn } from "@/lib/utils";

export interface KineticListItem {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: LucideIcon;
  image?: string;
}

const DEFAULT_PREVIEW_IMAGE = "/image/Mobile-design/38NGUK.webp";

interface KineticHoverListProps {
  items: KineticListItem[];
  className?: string;
}

const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };

export function KineticHoverList({ items, className }: KineticHoverListProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const reducedMotion = useReducedMotion();
  const { setVariant } = useCursor();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const showFloatingPreview = isDesktop && !reducedMotion;
  const activeItem = items.find((item) => item.id === activeId) ?? null;

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!showFloatingPreview) return;
    mouseX.set(event.clientX + 20);
    mouseY.set(event.clientY + 20);
  };

  const setActive = (id: string | null) => {
    setActiveId(id);
    if (showFloatingPreview) setVariant(id ? "hidden" : "default");
  };

  return (
    <div onMouseMove={handleMouseMove} className={cn("relative flex flex-col", className)}>
      {items.map((item, index) => (
        <KineticRow
          key={item.id}
          item={item}
          index={index}
          isActive={activeId === item.id}
          isAnyActive={activeId !== null}
          isDesktop={isDesktop}
          onActivate={() => setActive(item.id)}
          onDeactivate={() => setActive(null)}
        />
      ))}

      {showFloatingPreview && (
        <motion.div
          aria-hidden
          style={{ x: cursorX, y: cursorY }}
          className="pointer-events-none fixed left-0 top-0 z-[var(--z-cursor)] hidden md:block"
        >
          <AnimatePresence mode="wait">
            {activeItem && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="relative w-80 max-w-[80vw] overflow-hidden rounded-xl border border-ink-border shadow-2xl"
              >
                <Image
                  src={activeItem.image ?? DEFAULT_PREVIEW_IMAGE}
                  alt="Mobile design preview"
                  width={1440}
                  height={900}
                  className="h-auto w-full object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

function mediaAlt(item: KineticListItem) {
  return item.title;
}

function KineticRow({
  item,
  index,
  isActive,
  isAnyActive,
  isDesktop,
  onActivate,
  onDeactivate,
}: {
  item: KineticListItem;
  index: number;
  isActive: boolean;
  isAnyActive: boolean;
  isDesktop: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const isDimmed = isAnyActive && !isActive;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: isDimmed ? 0.4 : 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onMouseEnter={() => isDesktop && onActivate()}
      onMouseLeave={() => isDesktop && onDeactivate()}
      onClick={() => !isDesktop && (isActive ? onDeactivate() : onActivate())}
      className={cn(
        "group relative border-t border-ink-border transition-colors duration-500 last:border-b",
        isDesktop ? "cursor-default" : "cursor-pointer",
      )}
    >
      <div className="relative z-10 flex items-center justify-between py-8 md:py-10">
        <h3 className="font-display text-[29px] text-fg-muted transition-all duration-500 group-hover:text-fg md:text-[58px] md:group-hover:translate-x-4">
          {item.title}
        </h3>

        <div className="flex items-center gap-6 md:gap-12">
          <div className="text-fg-muted md:hidden">{isActive ? <Minus size={18} /> : <Plus size={18} />}</div>

          <motion.div
            animate={{ x: isActive ? 0 : -10, opacity: isActive ? 1 : 0 }}
            className="hidden text-accent-400 md:block"
          >
            <ArrowUpRight size={26} strokeWidth={1.5} />
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {!isDesktop && isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-6">
              <div className="relative overflow-hidden rounded-xl">
                <PlaceholderImage alt={mediaAlt(item)} color={item.color} aspectRatio="16 / 9" />
                <div className="absolute inset-0 flex items-center justify-center text-fg/25">
                  <item.icon className="h-14 w-14" strokeWidth={1} />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-caption text-white/85">{item.description}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

