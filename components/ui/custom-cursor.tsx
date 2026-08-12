"use client";

import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, type SpringOptions, useMotionValue, useSpring } from "motion/react";
import {
  type ComponentProps,
  type ComponentPropsWithoutRef,
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useCursor } from "@/hooks/use-cursor";

type MotionDivAnimate = NonNullable<ComponentProps<typeof motion.div>["animate"]>;

// Site accent-500, matching every other cursor/glow treatment sitewide
// instead of the original demo's #ff4c24.
const DEFAULT_CURSOR_COLOR = "#FF7A00";

const CURSOR_EASE = [0.625, 0.05, 0, 1] as const;

const customCursorVariants = cva("relative select-none", {
  variants: {
    layout: {
      default: "",
      demo: "flex min-h-72 items-center justify-center",
    },
  },
  defaultVariants: {
    layout: "default",
  },
});

const customCursorTargetVariants = cva(
  "flex items-center justify-center text-fg transition-opacity hover:opacity-80",
  {
    variants: {
      size: {
        sm: "size-10",
        md: "size-14",
        lg: "size-16",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

interface CustomCursorContextValue {
  setIsHovering: (isHovering: boolean) => void;
}

const CustomCursorContext = createContext<CustomCursorContextValue | null>(null);

function useCustomCursorContext() {
  const context = useContext(CustomCursorContext);

  if (!context) {
    throw new Error("CustomCursorTarget must be used within a CustomCursor provider.");
  }

  return context;
}

function hexToRgba(hex: string, alpha: number) {
  const normalized = hex.replace("#", "");

  if (normalized.length !== 6) {
    return `rgba(255, 122, 0, ${alpha})`;
  }

  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function resolveCursorAppearance(isHovering: boolean, color: string): MotionDivAnimate {
  if (!isHovering) {
    return {
      width: 16,
      height: 16,
      borderRadius: 9999,
      backgroundColor: color,
      borderColor: color,
      borderWidth: 1,
    };
  }

  return {
    width: 48,
    height: 48,
    borderRadius: 9999,
    backgroundColor: hexToRgba(color, 0.3),
    borderColor: color,
    borderWidth: 1,
  };
}

export interface CustomCursorProps
  extends Omit<ComponentPropsWithoutRef<"div">, "children">,
    VariantProps<typeof customCursorVariants> {
  children?: ReactNode;
  /** Cursor fill and border color. */
  color?: string;
  /** Spring damping for pointer follow. */
  followDamping?: number;
  /** Spring stiffness for pointer follow. */
  followStiffness?: number;
  /** Override spring options for pointer follow. */
  followTransition?: SpringOptions;
}

// Bridges to the site's existing global `useCursor()` variant (already wired
// up sitewide via MagneticButton, section hover handlers, etc.) in addition
// to its own CustomCursorTarget-driven local state, so every existing
// hover/hide call site keeps working without modification. `variant ===
// "hidden"` hides the cursor entirely (used by the landing page's About
// section and the About page's whole-page "Designer" cursor to take over);
// any other non-"default" variant is treated as a hover target. Fine-pointer
// and reduced-motion gating already happens once in CursorProvider before
// this ever mounts, so it isn't re-checked here.
function CustomCursor({
  children,
  className,
  color = DEFAULT_CURSOR_COLOR,
  followDamping = 22,
  followStiffness = 150,
  followTransition,
  layout = "default",
  ...props
}: CustomCursorProps) {
  const { variant } = useCursor();
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springTransition = followTransition ?? {
    damping: followDamping,
    stiffness: followStiffness,
    mass: 0.8,
  };

  const springX = useSpring(cursorX, springTransition);
  const springY = useSpring(cursorY, springTransition);

  const contextValue = useMemo<CustomCursorContextValue>(() => ({ setIsHovering }), []);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [cursorX, cursorY]);

  const isHidden = variant === "hidden";
  const isTargetHover = isHovering || (variant !== "default" && variant !== "hidden");
  const appearance = resolveCursorAppearance(isTargetHover, color);

  return (
    <CustomCursorContext.Provider value={contextValue}>
      <div className={cn(customCursorVariants({ layout, className }))} {...props}>
        {isHidden ? null : (
          <motion.div
            animate={appearance}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[var(--z-cursor)] border"
            initial={false}
            style={{
              x: springX,
              y: springY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            transition={{
              duration: 0.375,
              ease: CURSOR_EASE,
            }}
          />
        )}
        {children}
      </div>
    </CustomCursorContext.Provider>
  );
}

export interface CustomCursorTargetProps
  extends Omit<ComponentPropsWithoutRef<"div">, "children">,
    VariantProps<typeof customCursorTargetVariants> {
  children?: ReactNode;
}

function CustomCursorTarget({ children, className, size, ...props }: CustomCursorTargetProps) {
  const { setIsHovering } = useCustomCursorContext();

  return (
    <div
      className={cn(customCursorTargetVariants({ size, className }))}
      data-cursor=""
      onMouseEnter={() => {
        setIsHovering(true);
      }}
      onMouseLeave={() => {
        setIsHovering(false);
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export { CustomCursor, CustomCursorTarget, customCursorTargetVariants, customCursorVariants };

export default CustomCursor;
