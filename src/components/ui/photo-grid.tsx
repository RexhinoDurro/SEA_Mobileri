"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronIcon, CloseIcon, WhatsAppIcon } from "@/components/ui/icons";
import { sizeOf } from "@/lib/photos";
import { waDisplay } from "@/components/v3/wa";

export type Slide = { src: string; alt: string; w: number; h: number };
export type Tile = {
  key: string;
  /** Tile photo (the first slide unless `start` says otherwise). */
  cover: string;
  focus?: string;
  /** Caption under the tile: a title line and a quieter meta line. */
  title?: string;
  meta?: string;
  /** Photos the lightbox steps through (empty = the grid's shared `slides`), and the one it opens on. */
  slides: Slide[];
  start?: number;
  /** Links under the lightbox caption (the post, "something similar" on WhatsApp). */
  links?: { href: string; label: string; whatsapp?: boolean }[];
  /** Shown over the lightbox caption as a plain label, e.g. "Projekt 3D". */
  badge?: string;
};
type Labels = { open: string; close: string; prev: string; next: string; of: string };

/** Numeric width/height of the grid's tile ratio class. */
function ratioOf(cls: string) {
  const m = cls.match(/aspect-\[(\d+)\/(\d+)\]/);
  return m ? Number(m[1]) / Number(m[2]) : 1;
}

type Cell = { i: number; feature: boolean; right: boolean; wide: boolean };

/**
 * Bento plan (design v3): tiles in groups of six (or three), the first of each group large (two by
 * two on laptops, full width on phones), alternating sides. A tile only becomes large when its photo
 * is big enough for the large frame (never upscaled); a group without one stays equal. One or two
 * tiles left over sit centred under the groups.
 */
function plan(tiles: Tile[], ratio: number): { cells: Cell[]; rest: number[] } {
  const cellW = 379;
  const fw = cellW * 2 + 24;
  const fh = (cellW / ratio) * 2 + 24;
  const big = (t: Tile) => {
    const s = sizeOf(t.cover);
    return !!s && Math.max(fw / s.w, fh / s.h) <= 1.01;
  };
  const cells: Cell[] = [];
  let k = 0;
  let g = 0;
  while (tiles.length - k >= 3) {
    const size = tiles.length - k >= 6 ? 6 : 3;
    const group = Array.from({ length: size }, (_, j) => k + j);
    const f = group.findIndex((i) => big(tiles[i]));
    if (f > 0) group.unshift(...group.splice(f, 1));
    const hasFeature = f >= 0;
    group.forEach((i, j) =>
      cells.push({
        i,
        feature: hasFeature && j === 0,
        right: hasFeature && j === 0 && g % 2 === 1,
        // Phones (two columns): the last tile spans both when the group would leave it alone.
        wide: j === size - 1 && (hasFeature ? size === 6 : size === 3),
      }),
    );
    k += size;
    g += 1;
  }
  return { cells, rest: Array.from({ length: tiles.length - k }, (_, j) => k + j) };
}

/**
 * Project and gallery photos as a bento grid (design v3): one large tile per group, captions over
 * the photo's darkened lower edge, a 1.04 zoom on hover. Every tile opens a native modal dialog:
 * arrows and Left/Right keys step through the tile's photos with a "3 / 12" counter, Escape
 * closes, a swipe works on touch, and focus goes back to the tile. The enlarged photo is never
 * shown wider than its real size. `cols` is accepted for older callers and ignored.
 */
export function PhotoGrid({ tiles, slides: shared = [], ratio, labels, className = "" }: { tiles: Tile[]; slides?: Slide[]; ratio: string; labels: Labels; cols?: 3 | 4; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [active, setActive] = useState<{ tile: number; slide: number }>({ tile: 0, slide: 0 });
  const tile = tiles[Math.min(active.tile, tiles.length - 1)];
  const slides = tile?.slides.length ? tile.slides : shared;
  const many = slides.length > 1;
  const step = (d: number) => setActive((a) => ({ ...a, slide: (a.slide + d + slides.length) % slides.length }));

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => opener.current?.focus();
    el.addEventListener("close", onClose);
    return () => el.removeEventListener("close", onClose);
  }, []);

  if (!tiles.length) return null;
  const s = slides[active.slide] ?? slides[0];
  const { cells, rest } = plan(tiles, ratioOf(ratio));

  const button = (i: number, sizes: string, feature = false) => {
    const t = tiles[i];
    return (
      <button
        type="button"
        onClick={(e) => {
          opener.current = e.currentTarget;
          setActive({ tile: i, slide: t.start ?? 0 });
          dialog.current?.showModal();
        }}
        aria-label={`${labels.open}: ${t.title ?? (t.slides.length ? t.slides : shared)[t.start ?? 0]?.alt ?? ""}`}
        className="v3-hover v3-tile"
      >
        <span className={`v3-shot ${ratio}`}>
          <Image src={t.cover} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: t.focus ?? "center" }} />
        </span>
        {t.title || t.meta ? (
          <span className="v3-caption">
            {t.title ? <span className={`v3-caption-title ${feature ? "type-h3" : ""}`}>{t.title}</span> : <span />}
            {t.meta ? <span className="v3-caption-meta">{t.meta}</span> : null}
          </span>
        ) : null}
      </button>
    );
  };

  return (
    <>
      <div className={className}>
        {cells.length ? (
          <ul className="v3-bento">
            {cells.map((c) => (
              <li key={tiles[c.i].key} className={`swap-in ${c.feature ? "is-feature" : ""} ${c.right ? "is-right" : ""} ${c.wide ? "is-wide" : ""}`}>
                {button(c.i, c.feature ? "(min-width: 1280px) 784px, (min-width: 1024px) 66vw, 100vw" : c.wide ? "(min-width: 1024px) 380px, 100vw" : "(min-width: 1280px) 380px, (min-width: 1024px) 33vw, 50vw", c.feature)}
              </li>
            ))}
          </ul>
        ) : null}
        {rest.length ? (
          <ul className={`v3-rest ${cells.length ? "mt-3 sm:mt-4 lg:mt-6" : ""}`}>
            {rest.map((i) => (
              <li key={tiles[i].key} className="swap-in">
                {button(i, "(min-width: 1280px) 380px, (min-width: 1024px) 33vw, 50vw")}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <dialog
        ref={dialog}
        aria-label={s?.alt ?? ""}
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          const x0 = touchX.current;
          const x1 = e.changedTouches[0]?.clientX;
          touchX.current = null;
          if (many && x0 !== null && x1 !== undefined && Math.abs(x1 - x0) > 50) step(x1 < x0 ? 1 : -1);
        }}
        className="viewer"
      >
        {s ? (
          <div className="viewer-stage pointer-events-none flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8">
            <Image
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={s.w}
              height={s.h}
              sizes={`min(92vw, ${s.w}px)`}
              loading="eager"
              // As large as the screen allows, never wider than the file (no upscaling).
              style={{ width: `min(${s.w}px, 92vw, calc(72vh * ${(s.w / s.h).toFixed(4)}))` }}
              className="swap-in pointer-events-auto h-auto rounded-[var(--radius-media)]"
            />
            <div className="pointer-events-auto max-w-[70ch] text-center text-white">
              {tile.badge ? <p className="type-caption mb-1 text-white/80">{tile.badge}</p> : null}
              <p>
                {s.alt}
                {many ? (
                  <span className="type-num ml-2 text-white/75">
                    ({active.slide + 1} / {slides.length})
                  </span>
                ) : null}
              </p>
              {tile.title ? <p className="type-caption mt-1 text-white/75">{[tile.title, tile.meta].filter(Boolean).join(" · ")}</p> : null}
              {tile.links?.length ? (
                <p className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                  {tile.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium underline decoration-white/50 underline-offset-4 hover:decoration-white">
                      {l.whatsapp ? <WhatsAppIcon className="size-4" /> : null}
                      {l.label}
                      {l.whatsapp ? <span className="type-num whitespace-nowrap">{waDisplay()}</span> : null}
                    </a>
                  ))}
                </p>
              ) : null}
            </div>
            <div className="pointer-events-auto flex items-center gap-3">
              {many ? (
                <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full bg-white text-ink transition-transform duration-150 active:scale-95">
                  <ChevronIcon dir="left" className="size-5" />
                  <span className="sr-only">{labels.prev}</span>
                </button>
              ) : null}
              <button type="button" onClick={() => dialog.current?.close()} className="grid size-12 place-items-center rounded-full border border-white/60 text-white transition-transform duration-150 active:scale-95" autoFocus>
                <CloseIcon className="size-5" />
                <span className="sr-only">{labels.close}</span>
              </button>
              {many ? (
                <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full bg-white text-ink transition-transform duration-150 active:scale-95">
                  <ChevronIcon className="size-5" />
                  <span className="sr-only">{labels.next}</span>
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
