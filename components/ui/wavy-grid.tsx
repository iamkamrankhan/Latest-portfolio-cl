import { cn } from "@/lib/utils";

const VIEW_W = 1600;
const VIEW_H = 760;
const CENTER_X = VIEW_W / 2;
const ROWS = 10;
const COLS = 14;

// Straight, evenly spaced horizontal grid lines.
const HORIZONTAL_PATHS = Array.from({ length: ROWS }, (_, i) => {
  const y = (i / (ROWS - 1)) * VIEW_H;
  return `M 0 ${y.toFixed(1)} L ${VIEW_W} ${y.toFixed(1)}`;
});

// Straight, evenly spaced vertical grid lines.
const VERTICAL_PATHS = Array.from({ length: COLS + 1 }, (_, i) => {
  const k = i - COLS / 2;
  const x = CENTER_X + k * (VIEW_W / COLS);
  return `M ${x.toFixed(1)} 0 L ${x.toFixed(1)} ${VIEW_H}`;
});

export function WavyGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 h-[64%] overflow-hidden opacity-[0.24]",
        "[mask-image:radial-gradient(ellipse_65%_100%_at_50%_0%,black_35%,transparent_82%)]",
        "[-webkit-mask-image:radial-gradient(ellipse_65%_100%_at_50%_0%,black_35%,transparent_82%)]",
        className,
      )}
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMin slice"
        className="h-full w-full"
        fill="none"
      >
        <g className="text-accent-500" stroke="currentColor" strokeWidth={5} opacity={0.22} style={{ filter: "blur(4px)" }}>
          {HORIZONTAL_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
          {VERTICAL_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g className="text-accent-500" stroke="currentColor" strokeWidth={1.4} opacity={0.4}>
          {HORIZONTAL_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
          {VERTICAL_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </svg>
    </div>
  );
}
