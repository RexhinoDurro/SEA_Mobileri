"use client";

import { useState } from "react";
import { PhotoGrid, type Tile } from "@/components/ui/photo-grid";

type Labels = { open: string; close: string; prev: string; next: string; of: string };

/**
 * The Projects page grid with plain text filter chips by category (blueprint §5.2). Chips appear
 * only when at least two categories have three projects or more; otherwise the grid stands alone.
 */
export function ProjectBrowser({
  tiles,
  chips,
  ratio,
  labels,
  filterLabel,
  allLabel,
}: {
  tiles: (Tile & { category: string })[];
  chips: { slug: string; label: string; count: number }[];
  ratio: string;
  labels: Labels;
  filterLabel: string;
  allLabel: string;
}) {
  const [filter, setFilter] = useState<string | null>(null);
  const shown = filter ? tiles.filter((t) => t.category === filter) : tiles;
  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center gap-1.5 border-b-2 px-1 transition-colors duration-150 ${active ? "border-accent text-ink" : "border-transparent text-muted hover:border-line hover:text-ink"}`;
  return (
    <>
      {chips.length ? (
        <div role="group" aria-label={filterLabel} className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-line">
          <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)} className={chip(filter === null)}>
            {allLabel} <span className="type-num text-muted">{tiles.length}</span>
          </button>
          {chips.map((c) => (
            <button key={c.slug} type="button" aria-pressed={filter === c.slug} onClick={() => setFilter(c.slug)} className={chip(filter === c.slug)}>
              {c.label} <span className="type-num text-muted">{c.count}</span>
            </button>
          ))}
        </div>
      ) : null}
      <PhotoGrid key={filter ?? "all"} tiles={shown} ratio={ratio} labels={labels} />
    </>
  );
}
