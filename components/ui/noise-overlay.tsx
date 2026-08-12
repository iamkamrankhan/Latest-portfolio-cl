export function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[var(--z-noise)] opacity-[0.045] mix-blend-overlay"
    >
      <svg className="h-full w-full">
        <filter id="noise-texture">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-texture)" />
      </svg>
    </div>
  );
}
