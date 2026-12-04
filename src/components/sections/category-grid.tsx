import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { categories } from "@/content/categories";
import { projectsFor } from "@/content/projects";
import { localePath, paths } from "@/lib/routes";
import { gridShape, tileRatio } from "@/lib/photos";
import { fill } from "@/lib/text";
import { SectionHead } from "@/components/ui/section-head";

/** Photos a category page will show (its projects' photos plus its own gallery, each file once). */
export function photoCount(slug: string) {
  const c = categories.find((x) => x.slug === slug);
  return new Set([...projectsFor(slug).flatMap((p) => p.photos), ...(c?.gallery ?? []).map((g) => g.src)]).size;
}

/**
 * The categories as equal tiles, label below the photo (blueprint §2.2 and §3.2). Home: three
 * across on laptops, two on phones (one when there are only two or three). Products page: larger
 * tiles, two across with four categories or fewer. Leftovers in the last row are centred.
 */
export function CategoryGrid({ locale, dict, size = "home", withHeading = true }: { locale: Locale; dict: Dictionary; size?: "home" | "page"; withHeading?: boolean }) {
  const t = dict.categories;
  const n = categories.length;
  const shape = gridShape(categories.map((c) => c.photo));
  const few = n <= 3;
  // Width of one tile per breakpoint (gap 16px on phones, 24px from sm).
  const width =
    size === "page" && n <= 4
      ? "w-full sm:w-[calc((100%-1.5rem)/2)]"
      : few
        ? "w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
        : "w-[calc((100%-1rem)/2)] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]";
  const sizes = size === "page" && n <= 4 ? "(min-width: 1280px) 592px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1280px) 380px, (min-width: 1024px) 33vw, 50vw";

  return (
    <section aria-labelledby={withHeading ? "categories-title" : undefined} aria-label={withHeading ? undefined : t.title} className={withHeading ? "section-y border-t border-line" : "pb-16 md:pb-24"}>
      <div className="page-x">
        {withHeading ? (
          <SectionHead id="categories-title" title={t.title} sub={t.sub} align="split">
            {size === "home" && n > 1 ? <Link href={localePath(locale, paths.products)} className="text-link">{t.more}</Link> : null}
          </SectionHead>
        ) : null}
        <ul className={`flex flex-wrap justify-center gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 ${withHeading ? "mt-10 md:mt-12" : ""}`}>
          {categories.map((c) => (
            <li key={c.slug} className={width}>
              <Link href={localePath(locale, paths.product(c.slug))} className="card block">
                <div className={`tile ${tileRatio[shape]}`}>
                  <Image src={c.photo} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: c.focus ?? "center" }} />
                </div>
                <h3 className="type-h3 card-title mt-4">{c.title[locale]}</h3>
                <p className="type-small mt-1.5 max-w-[40ch] text-muted">{c.short[locale]}</p>
                {size === "page" ? (
                  <p className="type-small mt-3 flex flex-wrap items-baseline gap-x-3">
                    <span className="text-link">{t.see}</span>
                    <span className="text-muted">{fill(t.photos, { n: photoCount(c.slug) })}</span>
                  </p>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
