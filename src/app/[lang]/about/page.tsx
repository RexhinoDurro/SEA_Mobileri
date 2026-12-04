import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { businessSchema } from "@/lib/schema";
import { gridShape, sizeOf, tileRatio } from "@/lib/photos";
import { fill } from "@/lib/text";
import { inNav } from "@/content/config";
import { isStock, shop, type Photo } from "@/content/media";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHead } from "@/components/ui/page-head";
import { PhotoGrid } from "@/components/ui/photo-grid";
import { Visit } from "@/components/sections/visit";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PhotoBand } from "@/components/sections/photo-band";
import Image from "next/image";
import { bandPhoto, capStyle, closingPhoto, pickFit, rotate, shopPhotos, workPhotos } from "@/components/v3/kit";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.about, title: dict.meta.pageTitles.about, description: dict.heroes.about.sub });
}

function PhotoRow({ id, title, photos, locale, dict }: { id: string; title: string; photos: Photo[]; locale: Locale; dict: Dictionary }) {
  if (!photos.length) return null;
  const slides = photos.map((p) => ({ src: p.src, alt: p.alt[locale], ...(sizeOf(p.src) ?? { w: 1200, h: 900 }) }));
  return (
    <section aria-labelledby={id} className="section-y border-t border-line">
      <div className="page-x">
        <div className="v3-mark">
          <h2 id={id} className="type-h2">{title}</h2>
        </div>
        <PhotoGrid tiles={photos.map((p, i) => ({ key: p.src, cover: p.src, focus: p.focus, slides: [], start: i }))} slides={slides} ratio={tileRatio[gridShape(photos.map((p) => p.src))]} labels={dict.viewer} className="mt-10 md:mt-14" />
        {photos.some((p) => isStock(p.src)) ? <p className="type-caption mt-8 text-center text-muted">{dict.product.stockNote}</p> : null}
      </div>
    </section>
  );
}

/** About / showroom (blueprint §7): the verified story, showroom (and workshop) photos, facts, the visit block with the map, socials. */
export default async function AboutPage() {
  if (!inNav("about")) notFound();
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.about;
  // v3: the shop's own photos open the page (the largest large, two more beside the story); without
  // any, the best work photo. The rest of the showroom photos follow in a row only beyond three.
  const shopList = [...shopPhotos()].sort((a, b) => b.w * b.h - a.w * a.h);
  const main = shopList[0] ?? workPhotos()[0] ?? null;
  const smalls = shopList.slice(1).filter((p) => p.w >= 400).slice(0, 2);
  const used = [main?.src, ...smalls.map((p) => p.src)].filter((x): x is string => !!x);
  const side = pickFit(rotate(workPhotos(), 4), 470, 588, used);
  if (side) used.push(side.src);
  const band = bandPhoto(used);
  if (band) used.push(band.src);
  const closing = closingPhoto(used, 7);
  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <PageHead locale={locale} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.about }]} title={dict.heroes.about.title} sub={t.story.map((s) => fill(s))} photo={main ?? undefined} smalls={smalls} />
      {shop.showroom.length > 3 ? <PhotoRow id="showroom-title" title={t.photosTitle} photos={shop.showroom} locale={locale} dict={dict} /> : null}
      <PhotoRow id="workshop-title" title={t.workshopTitle} photos={shop.workshop} locale={locale} dict={dict} />

      {t.facts.length || site.socials.length ? (
        <section aria-labelledby={t.facts.length ? "facts-title" : undefined} aria-label={t.facts.length ? undefined : t.follow} className="section-y border-t border-line">
          <div className="page-x grid gap-x-6 gap-y-12 lg:grid-cols-12 lg:items-center">
            {side ? (
              <div className="lg:col-span-5" data-reveal>
                <div className="v3-shot v3-cap aspect-[4/3] lg:aspect-[4/5]" style={capStyle(side)}>
                  <Image src={side.src} alt={side.alt[locale]} fill sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw" className="object-cover" style={{ objectPosition: side.focus ?? "center" }} />
                </div>
              </div>
            ) : null}
            <div className={`grid gap-x-6 gap-y-12 ${side ? "lg:col-span-6 lg:col-start-7" : "md:grid-cols-2 lg:col-span-12"}`}>
              {t.facts.length ? (
                <div>
                  <div className="v3-mark">
                    <h2 id="facts-title" className="type-h2">{t.factsTitle}</h2>
                  </div>
                  <dl className="facts mt-8 border-y border-line">
                    {t.facts.map((r) => (
                      <div key={r.k} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                        <dt className="text-muted">{r.k}</dt>
                        <dd className="font-medium">{fill(r.v)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
              {site.socials.length ? (
                <div>
                  <h2 className="type-h3">{t.follow}</h2>
                  <ul className="mt-4 border-t border-line">
                    {site.socials.map((s) => (
                      <li key={s.id} className="border-b border-line">
                        <a href={s.href} className="group flex min-h-14 items-center justify-between gap-4 py-3 transition-colors duration-150 hover:text-accent-ink">
                          <span className="font-medium">{s.label}</span>
                          <span className="text-muted transition-colors duration-150 group-hover:text-accent-ink">{s.handle}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <PhotoBand locale={locale} dict={dict} photo={band} />
      <Visit locale={locale} dict={dict} map />
      <ClosingCta locale={locale} dict={dict} message={dict.wa.visit} photo={closing} />
    </>
  );
}
