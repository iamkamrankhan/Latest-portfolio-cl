"use client";

import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

export interface DiagonalMarqueeTile {
  src: string;
  alt: string;
}

interface DiagonalMarqueeRowsProps {
  tiles: DiagonalMarqueeTile[];
  angle?: number;
  className?: string;
}

const ROW_DURATIONS = [46, 60, 50, 66];

function TileCard({ tile }: { tile: DiagonalMarqueeTile }) {
  return (
    <div className="relative h-[210px] w-[370px] shrink-0 overflow-hidden rounded-[18px] shadow-[0px_20px_46px_0px_rgba(0,0,0,0.16)]">
      <Image src={tile.src} alt={tile.alt} fill className="object-cover object-top" sizes="370px" />
    </div>
  );
}

const ROW_COUNT = 4;

// Marquee only duplicates each row's content once to loop it, so a row built
// from a handful of unique cards runs out of content before it fills wide
// viewports — the trailing edge goes blank for the rest of that cycle. Each
// row rotates through the full tile set (offset per row for variety) and
// repeats it until it's comfortably wider than any realistic viewport, so
// there's always a card in view.
function buildRow(tiles: DiagonalMarqueeTile[], offset: number, minCount: number) {
  const rotated = [...tiles.slice(offset), ...tiles.slice(0, offset)];
  const row: DiagonalMarqueeTile[] = [];
  while (row.length < minCount) {
    row.push(...rotated);
  }
  return row;
}

export function DiagonalMarqueeRows({ tiles, angle = -14, className }: DiagonalMarqueeRowsProps) {
  const rows = Array.from({ length: ROW_COUNT }, (_, i) => buildRow(tiles, i * 3, tiles.length * 2));

  return (
    <div className={cn("absolute inset-0 flex items-center justify-center overflow-hidden", className)}>
      <div className="flex w-[150%] flex-col gap-14" style={{ transform: `rotate(${angle}deg)` }}>
        {rows.map((row, i) => (
          <Marquee key={i} duration={ROW_DURATIONS[i % ROW_DURATIONS.length]} reverse={i % 2 === 1}>
            {row.map((tile, idx) => (
              <TileCard key={`${tile.src}-${idx}`} tile={tile} />
            ))}
          </Marquee>
        ))}
      </div>
    </div>
  );
}
