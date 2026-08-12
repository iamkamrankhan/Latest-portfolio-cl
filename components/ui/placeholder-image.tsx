import Image from "next/image";
import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  alt: string;
  color: string;
  src?: string;
  aspectRatio?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function PlaceholderImage({
  alt,
  color,
  src,
  aspectRatio = "4 / 3",
  className,
  sizes = "100vw",
  priority = false,
}: PlaceholderImageProps) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden", className)} style={{ aspectRatio }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("relative overflow-hidden", className)}
      style={{
        aspectRatio,
        background: `radial-gradient(120% 120% at 15% 20%, ${color}55 0%, transparent 55%), radial-gradient(100% 100% at 85% 85%, ${color}33 0%, transparent 60%), linear-gradient(160deg, #121212 0%, #0a0a0a 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
