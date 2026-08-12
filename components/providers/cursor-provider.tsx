"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { CursorContext, type CursorVariant } from "@/hooks/use-cursor";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useMediaQuery } from "@/hooks/use-media-query";

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const supportsFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();
  const [trackedPathname, setTrackedPathname] = useState(pathname);

  // Hover targets set `variant` via onMouseEnter/onMouseLeave, but a route
  // change unmounts the hovered element without ever firing onMouseLeave —
  // the pointer never actually leaves it, the page just navigates away. Left
  // unhandled, a variant set to "hidden" (or any non-default hover state)
  // survives in this provider (which persists across routes, since it lives
  // above `{children}` in the root layout) and the cursor stays invisible
  // until a full reload remounts this provider with fresh state. Resetting
  // during render on pathname change (React's documented pattern for
  // adjusting state when a prop changes, rather than a setState-in-effect)
  // closes that gap for any current or future hover target, not just one
  // call site.
  if (pathname !== trackedPathname) {
    setTrackedPathname(pathname);
    setVariant("default");
  }

  const value = useMemo(() => ({ variant, setVariant }), [variant]);
  const showCursor = supportsFinePointer && !reducedMotion;

  return (
    <CursorContext.Provider value={value}>
      {showCursor && (
        <>
          <style>{`@media (hover: hover) and (pointer: fine) { body { cursor: none; } a, button { cursor: none; } }`}</style>
          <CustomCursor />
        </>
      )}
      {children}
    </CursorContext.Provider>
  );
}
