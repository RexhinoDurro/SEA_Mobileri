import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { categories } from "@/content/categories";
import { projects } from "@/content/projects";
import { hero, isStock, processPhotos, shop, type Photo } from "@/content/media";
import { config } from "@/content/config";
import { sizeOf } from "@/lib/photos";

/**
 * Design v3 helpers (docs: /home/claude/mobileri/DESIGN-V3.md). Presentation only: they read the
 * store's own content and never change it.
 */

type Text = { sq: string; en: string };
export type PoolPhoto = { src: string; alt: Text; focus?: string; w: number; h: number };

/** The store's own work photos, each file once, best first: hero, hero portraits, projects, categories, galleries. Stock is left out. */
export function workPhotos(withStock = false): PoolPhoto[] {
  const out: PoolPhoto[] = [];
  const seen = new Set<string>();
  const add = (src: string | undefined, alt: Text | undefined, focus?: string) => {
    if (!src || seen.has(src) || (!withStock && isStock(src))) return;
    const s = sizeOf(src);
    if (!s) return;
    seen.add(src);
    out.push({ src, alt: alt ?? { sq: "", en: "" }, focus, w: s.w, h: s.h });
  };
  add(hero.photo.src, hero.photo.alt, hero.photo.focus);
  for (const p of hero.portraits ?? []) add(p.src, p.alt, p.focus);
  for (const p of projects) add(p.photos[0], p.alt[0], p.focus);
  for (const c of categories) add(c.photo, c.photoAlt, c.focus);
  for (const p of projects) p.photos.forEach((src, i) => add(src, p.alt[i]));
  for (const c of categories) for (const g of c.gallery) add(g.src, g.alt, g.focus);
  return out;
}

export function asPool(p: Photo | null | undefined): PoolPhoto | null {
  if (!p) return null;
  const s = sizeOf(p.src);
  return s ? { src: p.src, alt: p.alt, focus: p.focus, w: s.w, h: s.h } : null;
}

/** Shop photos (front, showroom, workshop), each once. `shop.front` may be null on some sites. */
export function shopPhotos(): PoolPhoto[] {
  const front = shop.front as Photo | null;
  const list = [front, ...(shop.showroom ?? []), ...(shop.workshop ?? [])].map(asPool).filter((p): p is PoolPhoto => !!p && !isStock(p.src));
  return list.filter((p, i) => list.findIndex((q) => q.src === p.src) === i);
}

/**
 * Picks a photo that can fill a cover frame of `w` x `h` CSS px without being drawn larger than the
 * file, skipping `avoid`. Prefers the first in the list (best first). Null when none is big enough.
 */
export function pickFit(list: PoolPhoto[], w: number, h: number, avoid: string[] = []): PoolPhoto | null {
  return list.find((p) => !avoid.includes(p.src) && fits(p, w, h)) ?? null;
}

/** True when a cover frame of w x h never upscales the photo. */
export function fits(p: { w: number; h: number }, w: number, h: number) {
  return Math.max(w / p.w, h / p.h) <= 1.01;
}

/** Widest photo first (for full-width moments). */
export function byWidth(list: PoolPhoto[]) {
  return [...list].sort((a, b) => b.w - a.w);
}

/** Process step photos: the store's own step photo, else a different work photo per step. */
export function stepPhotos(count: number, avoid: string[] = []): (PoolPhoto | null)[] {
  const pool = workPhotos().filter((p) => !avoid.includes(p.src) && p.w >= 600);
  const used = new Set<string>();
  return Array.from({ length: count }, (_, i) => {
    const own = asPool(processPhotos[i] ?? null);
    if (own) {
      used.add(own.src);
      return own;
    }
    const next = pool.find((p) => !used.has(p.src));
    if (next) used.add(next.src);
    return next ?? null;
  });
}

/** Inline style for a photo frame: the frame is never wider or taller than the file. */
export function capStyle(p: { w: number; h: number }) {
  return { "--pw": `${p.w}px`, "--ph": `${p.h}px` } as CSSProperties;
}

/** "landscape" (wider than 1.05:1), "portrait" or "square". */
export function orient(p: { w: number; h: number }) {
  return p.w > p.h * 1.05 ? "landscape" : p.h > p.w * 1.05 ? "portrait" : "square";
}

/**
 * Optional copy for v3 (not in every store's dictionaries): read safely, with fallbacks built from
 * keys every store has. See DESIGN-V3.md "Optional dictionary keys".
 */
type Extra = {
  /** Line on the full-width photo moment. Fallback: footer.lead. */
  moment?: string;
};
export function extra(dict: Dictionary): Extra {
  return ((dict as unknown as { v3?: Extra }).v3 ?? {}) as Extra;
}

/** "Foto ilustruese" label: product.illustrative when a store has it, else a fixed fallback. */
export function illustrative(dict: Dictionary, locale: Locale) {
  const own = (dict.product as Record<string, unknown>).illustrative;
  return typeof own === "string" && own ? own : locale === "sq" ? "Foto ilustruese" : "Illustrative photo";
}

/** Optional string from any dictionary group (e.g. contact.callAhead on some sites). */
export function opt(group: object, key: string): string | undefined {
  const v = (group as Record<string, unknown>)[key];
  return typeof v === "string" && v ? v : undefined;
}

/**
 * Home opening photos: the main one (hero.photo; the first portrait for the "portraits" variant)
 * and two smaller ones beside the text on laptops (hero.portraits first, then other work photos).
 * Fewer than two smaller photos: the text stands alone beside the main photo.
 */
export function heroPhotos(): { main: PoolPhoto | null; smalls: PoolPhoto[] } {
  const portraits = (hero.portraits ?? []).map(asPool).filter((p): p is PoolPhoto => !!p);
  const photo = asPool(hero.photo);
  const main = config.hero === "portraits" ? (portraits[0] ?? photo) : (photo ?? portraits[0] ?? null);
  if (!main) return { main: null, smalls: [] };
  const stock = isStock(main.src);
  const rest = [...portraits, ...workPhotos(stock)].filter((p) => p.src !== main.src && p.w >= 400 && (stock || !isStock(p.src)));
  const smalls = rest.filter((p, i) => rest.findIndex((q) => q.src === p.src) === i).slice(0, 2);
  return { main, smalls: smalls.length === 2 ? smalls : [] };
}

/** Full-width moment: the best landscape work photo at least 1100px wide (else any 1000px+), or none. */
export function bandPhoto(avoid: string[] = []): PoolPhoto | null {
  const pool = workPhotos().filter((p) => !avoid.includes(p.src));
  return pool.find((p) => orient(p) === "landscape" && p.w >= 1100) ?? byWidth(pool.filter((p) => p.w >= 1000))[0] ?? null;
}

/** The pool started `seed` places later (wrapping), so pages do not all pick the same first photo. */
export function rotate<T>(list: T[], seed = 0): T[] {
  if (!list.length) return list;
  const n = seed % list.length;
  return [...list.slice(n), ...list.slice(0, n)];
}

/**
 * Photo behind the closing block: big enough for a wide block, else a narrower one, else none
 * (white block). `seed` varies the choice per page.
 */
export function closingPhoto(avoid: string[] = [], seed = 0): PoolPhoto | null {
  const pool = rotate(workPhotos(), seed);
  return pickFit(pool, 1000, 600, avoid) ?? pickFit(pool, 720, 600, avoid) ?? pickFit(pool, 1000, 600) ?? pickFit(pool, 720, 600);
}

/**
 * Photos for the home page's single-photo sections, chosen so they repeat neither the opening nor
 * (where the store has enough photos) the category and recent-work tiles.
 */
export function homePlan(stepCount: number) {
  const { main, smalls } = heroPhotos();
  const used = [main?.src, ...smalls.map((p) => p.src)].filter((s): s is string => !!s);
  const tiles = [...projects.slice(0, config.homeProjects).map((p) => p.photos[0]), ...categories.map((c) => c.photo)];
  let steps = stepPhotos(stepCount, [...used, ...tiles]);
  if (!steps.every(Boolean)) steps = stepPhotos(stepCount, used);
  const taken = [...used, ...tiles, ...steps.filter((p): p is PoolPhoto => !!p).map((p) => p.src)];
  const band = bandPhoto(taken) ?? bandPhoto(used);
  if (band) taken.push(band.src);
  const why = pickFit(workPhotos(), 470, 588, taken) ?? pickFit(workPhotos(), 470, 588, used);
  if (why) taken.push(why.src);
  const closing = closingPhoto(taken);
  return { steps, band, why, closing };
}
