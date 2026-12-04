"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronIcon, CloseIcon, WhatsAppIcon } from "@/components/ui/icons";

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

/**
 * Equal tiles in one ratio (blueprint §8.1), three across on laptops and two on phones, leftovers
 * centred. Every tile opens a native modal dialog: arrows and Left/Right keys step through the
 * tile's photos with a "3 / 12" counter, Escape closes, a swipe works on touch, and focus goes
 * back to the tile. The enlarged photo is never shown wider than its real size.
 */
export function PhotoGrid({ tiles, slides: shared = [], ratio, labels, cols = 3, className = "" }: { tiles: Tile[]; slides?: Slide[]; ratio: string; labels: Labels; cols?: 3 | 4; className?: string }) {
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
  const width = cols === 4 ? "w-[calc((100%-1rem)/2)] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]" : "w-[calc((100%-1rem)/2)] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]";
  const s = slides[active.slide] ?? slides[0];

  return (
    <>
      <ul className={`flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 ${className}`}>
        {tiles.map((t, i) => (
          <li key={t.key} className={`${width} swap-in`}>
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setActive({ tile: i, slide: t.start ?? 0 });
                dialog.current?.showModal();
              }}
              aria-label={`${labels.open}: ${t.title ?? (t.slides.length ? t.slides : shared)[t.start ?? 0]?.alt ?? ""}`}
              className="card block w-full text-left"
            >
              <span className={`tile block ${ratio}`}>
                <Image src={t.cover} alt="" fill sizes={cols === 4 ? "(min-width: 1024px) 25vw, 50vw" : "(min-width: 1280px) 380px, (min-width: 1024px) 33vw, 50vw"} className="object-cover" style={{ objectPosition: t.focus ?? "center" }} />
              </span>
              {t.title ? <span className="card-title mt-3 block font-semibold leading-snug">{t.title}</span> : null}
              {t.meta ? <span className="type-caption mt-1 block text-muted">{t.meta}</span> : null}
            </button>
          </li>
        ))}
      </ul>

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
