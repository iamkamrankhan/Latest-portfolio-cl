import { cn } from "@/lib/utils";

interface AvailabilityBadgeProps {
  label?: string;
  className?: string;
}

export function AvailabilityBadge({ label = "Available for new opportunity", className }: AvailabilityBadgeProps) {
  return (
    <span
      className={cn(
        "glow-badge relative inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-caption uppercase tracking-caption text-fg-muted",
        className,
      )}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.65)]" />
      </span>
      {label}
    </span>
  );
}
