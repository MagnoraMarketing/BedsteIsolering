"use client";
import { useState } from "react";
import type { ProjectImage } from "@/lib/projects";

/** Før/efter-sammenligning med skyder (virker med mus, touch og tastatur via range-input). */
export function BeforeAfter({ before, after }: { before: ProjectImage; after: ProjectImage }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl bg-stone-200">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after.url} alt={after.alt || "Efter"} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before.url} alt={before.alt || "Før"} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-2 py-1 text-xs font-semibold text-forest-900 shadow">◀ ▶</span>
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-forest-950/80 px-2.5 py-1 text-xs font-semibold text-white">Før</span>
      <span className="absolute right-3 top-3 rounded-full bg-clay-600 px-2.5 py-1 text-xs font-semibold text-white">Efter</span>
      <input
        type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Træk for at sammenligne før og efter"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </figure>
  );
}
