import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { categories, type Category } from "@/content/categories";
import { projectsFor } from "@/content/projects";
import { isStock } from "@/content/media";
import { localePath, paths } from "@/lib/routes";
import { shapeOf, sizeOf } from "@/lib/photos";
import { fill } from "@/lib/text";
import { SectionHead } from "@/components/ui/section-head";
import { illustrative } from "@/components/v3/kit";

/** Photos a category page will show (its projects' photos plus its own gallery, each file once). */
export function photoCount(slug: string) {
  const c = categories.find((x) => x.slug === slug);
  return new Set([...projectsFor(slug).flatMap((p) => p.photos), ...(c?.gallery ?? []).map((g) => g.src)]).size;
}

/** The category's own photo, or the first of its other photos that fills the frame without upscaling. */
function tilePhoto(c: Category, w: number, h: number) {
  const list = [{ src: c.photo, focus: c.focus }, ...projectsFor(c.slug).flatMap((p) => p.photos.map((src, i) => ({ src, focus: i === 0 ? p.focus : undefined }))), ...c.gallery];
  const fitsFrame = (src: string) => {
    const s = sizeOf(src);
    return !!s && Math.max(w / s.w, h / s.h) <= 1.01;
  };
  return list.find((p) => fitsFrame(p.src) && (!isStock(p.src) || isStock(c.photo))) ?? list[0];
}

/**
 * The categories as photo tiles (v3): the photo, then the name (left) and the photo count (right)
 * on the white page under it (never on the photo); a 1.04 zoom on the image on hover. Rows hold 2, 3 or 4 tiles so no tile is left alone where it can be
 * helped; leftovers are centred. Products page: larger tiles, with the short line under each.
 * A stock photo says "Foto ilustruese"; the count shows only from 2 photos.
 */
export function CategoryGrid({ locale, dict, size = "home", withHeading = true }: { locale: Locale; dict: Dictionary; size?: "home" | "page"; withHeading?: boolean }) {
  const t = dict.categories;
  const n = categories.length;
  const portrait = categories.filter((c) => shapeOf(c.photo) === "portrait").length >= n * 0.6;
  // Tiles per row on laptops.
  const perRow = n <= 2 ? 2 : size === "page" ? (n === 4 ? 2 : 3) : [4, 7, 8].includes(n) ? 4 : 3;
  const ratio = perRow === 2 ? (portrait ? 1 : 4 / 3) : perRow === 4 ? 3 / 4 : 4 / 5;
  const ratioClass = perRow === 2 ? (portrait ? "aspect-square" : "aspect-[4/3]") : perRow === 4 ? "aspect-[3/4]" : "aspect-[4/5]";
  const frameW = perRow === 2 ? 580 : perRow === 4 ? 280 : 379;
  const width = {
    2: "w-full sm:w-[calc((100%-1.5rem)/2)]",
    3: "w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/3)]",
    4: "w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-4.5rem)/4)]",
  }[perRow];
  const sizes = { 2: "(min-width: 1280px) 592px, (min-width: 640px) 50vw, 100vw", 3: "(min-width: 1280px) 380px, (min-width: 1024px) 33vw, 50vw", 4: "(min-width: 1280px) 290px, (min-width: 1024px) 25vw, 50vw" }[perRow];

  return (
    <section aria-labelledby={withHeading ? "categories-title" : undefined} aria-label={withHeading ? undefined : t.title} className={withHeading ? "section-y" : "pb-20 md:pb-28"}>
      <div className="page-x">
        {withHeading ? (
          <SectionHead id="categories-title" title={t.title} sub={t.sub} align="split">
            {size === "home" && n > 1 ? <Link href={localePath(locale, paths.products)} className="v3-link">{t.more}</Link> : null}
          </SectionHead>
        ) : null}
        <ul className={`flex flex-wrap justify-center gap-x-3 gap-y-6 sm:gap-x-4 lg:gap-x-6 lg:gap-y-10 ${withHeading ? "mt-10 md:mt-14" : ""}`}>
          {categories.map((c) => {
            const p = tilePhoto(c, frameW, frameW / ratio);
            const count = photoCount(c.slug);
            const meta = isStock(p.src) ? illustrative(dict, locale) : count > 1 ? fill(t.photos, { n: count }) : null;
            return (
              <li key={c.slug} data-reveal className={n === 1 ? "w-full sm:w-[calc((100%-1.5rem)/2)]" : width}>
                <Link href={localePath(locale, paths.product(c.slug))} className="v3-hover block">
                  <span className={`v3-shot ${ratioClass}`}>
                    <Image src={p.src} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: p.focus ?? "center" }} />
                  </span>
                  <span className="v3-caption">
                    <span className="v3-caption-title type-h3">{c.title[locale]}</span>
                    {meta ? <span className="v3-caption-meta">{meta}</span> : null}
                  </span>
                  {size === "page" ? (
                    <span className="mt-2 block">
                      <span className="block max-w-[44ch] text-muted">{c.short[locale]}</span>
                      <span className="v3-link type-small mt-2 inline-block text-ink">{t.see}</span>
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
