import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { localeTags, locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { gridShape, tileRatio } from "@/lib/photos";
import { categoryTiles } from "@/lib/tiles";
import { fill } from "@/lib/text";
import { categories, getCategory } from "@/content/categories";
import { isStock } from "@/content/media";
import { absoluteUrl, site, whatsappLink } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHead } from "@/components/ui/page-head";
import { PhotoGrid } from "@/components/ui/photo-grid";
import { SectionHead } from "@/components/ui/section-head";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Faq } from "@/components/sections/faq";
import { ClosingCta } from "@/components/sections/closing-cta";
import { projectsFor } from "@/content/projects";
import { asPool, closingPhoto, fits, illustrative, workPhotos } from "@/components/v3/kit";
import { WaText } from "@/components/v3/wa";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => categories.map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const c = getCategory(slug);
  if (!c) return {};
  return pageMetadata({ locale, path: paths.product(slug), title: c.seoTitle[locale], description: c.intro[locale] });
}

/** One category (blueprint §4, design v3): head with the best photo (and two more), the bento gallery, options, what to send, FAQ, the others, the closing block on the category photo. */
export default async function CategoryPage({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const c = getCategory(slug);
  if (!c) notFound();
  const t = dict.product;
  const others = categories.filter((o) => o.slug !== c.slug);
  // Lower-case only the first letter, so names like "Corian" keep their capital.
  const name = c.title[locale];
  const wa = fill(dict.wa.category, { category: name.charAt(0).toLocaleLowerCase(localeTags[locale].html) + name.slice(1) });
  const gallery = categoryTiles(c.slug, locale, dict);
  const send = c.send?.[locale] ?? t.send.items;
  const stock = isStock(c.photo) || gallery.slides.some((s) => isStock(s.src));
  // v3: two more photos of this category beside the title, the category's own photo behind the closing block when it is big enough.
  const own = [...projectsFor(c.slug).flatMap((p) => p.photos.map((src, i) => ({ src, alt: p.alt[i] ?? c.photoAlt }))), ...c.gallery.map((g) => ({ src: g.src, alt: g.alt, focus: g.focus }))];
  // Only with 5+ photos, so the head does not repeat a short gallery right under it.
  const smalls = own.length >= 5 ? own.filter((p) => p.src !== c.photo && (!isStock(p.src) || isStock(c.photo)) && (asPool(p)?.w ?? 0) >= 400) : [];
  const cover = asPool({ src: c.photo, alt: c.photoAlt, focus: c.focus });
  const closing = cover && !isStock(cover.src) && fits(cover, 720, 600) ? cover : closingPhoto(own.map((p) => p.src));
  const faqPhoto = own.map((p) => asPool(p)).find((p) => p && p.src !== c.photo && !smalls.slice(0, 2).some((s) => s.src === p.src) && p.w >= 450) ?? workPhotos().find((p) => p.src !== c.photo && p.w >= 450 && p.src !== workPhotos()[0]?.src) ?? null;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: site.name, item: absoluteUrl(localePath(locale)) },
            { "@type": "ListItem", position: 2, name: t.breadcrumb, item: absoluteUrl(localePath(locale, paths.products)) },
            { "@type": "ListItem", position: 3, name: c.title[locale] },
          ],
        }}
      />

      <PageHead
        locale={locale}
        crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: t.breadcrumb, href: localePath(locale, paths.products) }, { label: c.title[locale] }]}
        title={c.title[locale]}
        sub={c.intro[locale]}
        photo={{ src: c.photo, alt: c.photoAlt, focus: c.focus }}
        smalls={smalls}
        note={isStock(c.photo) ? c.photoAlt[locale] : undefined}
      >
        <a href={whatsappLink(wa)} className="btn btn-primary">
          <WhatsAppIcon className="size-5" />
          <WaText label={dict.cta.whatsapp} />
        </a>
        <Link href={`${localePath(locale, paths.contact)}?lloji=${c.slug}#oferta`} className="btn btn-line">{t.quote}</Link>
      </PageHead>

      {gallery.tiles.length ? (
        <section aria-labelledby="gallery-title" className="section-y border-t border-line">
          <div className="page-x">
            <SectionHead id="gallery-title" title={fill(t.gallery, { category: c.title[locale] })} sub={t.gallerySub} align="split" />
            <PhotoGrid tiles={gallery.tiles} slides={gallery.slides} ratio={tileRatio[gridShape(gallery.slides.map((s) => s.src))]} labels={dict.viewer} className="mt-10 md:mt-14" />
            {stock ? <p className="type-caption mt-8 text-center text-muted">{t.stockNote}</p> : null}
          </div>
        </section>
      ) : null}

      {/* What you choose, and what to send us: two equal halves on one rule. */}
      <section aria-label={`${t.options}, ${t.send.title}`} className="section-y border-t border-line">
        <div className={`page-x grid gap-x-6 gap-y-14 ${c.options.length ? "md:grid-cols-2" : ""}`}>
          {c.options.length ? (
            <div>
              <div className="v3-mark">
                <h2 className="type-h2">{t.options}</h2>
              </div>
              <dl className="facts mt-8 border-y border-line">
                {c.options.map((o) => (
                  <div key={o.k.en} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                    <dt className="text-muted">{o.k[locale]}</dt>
                    <dd className="font-medium">{o.v[locale]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          <div>
            <div className="v3-mark">
              <h2 className="type-h2">{t.send.title}</h2>
            </div>
            <p className="type-lead mt-4 max-w-[44ch] text-muted">{t.send.sub}</p>
            <ol className="mt-8 border-t border-line">
              {send.map((item, i) => (
                <li key={item} className="grid grid-cols-[3.5rem_1fr] items-baseline border-b border-line py-5">
                  <span className="v3-num-sm" aria-hidden="true">{i + 1}</span>
                  <span className="type-lead">{item}</span>
                </li>
              ))}
            </ol>
            <a href={whatsappLink(wa)} className="btn btn-primary mt-8">
              <WhatsAppIcon className="size-5" />
              <WaText label={dict.cta.whatsapp} />
            </a>
          </div>
        </div>
      </section>

      <Faq locale={locale} id="category-faq-title" title={t.faq} items={c.faqs.map((f) => ({ q: f.q[locale], a: f.a[locale] }))} photo={faqPhoto} />

      {others.length ? (
        <section aria-labelledby="others-title" className="section-y border-t border-line">
          <div className="page-x">
            <SectionHead id="others-title" title={t.others} align="split">
              <Link href={localePath(locale, paths.products)} className="v3-link">{dict.categories.more}</Link>
            </SectionHead>
            <ul className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-6">
              {others.map((o) => (
                <li key={o.slug} className="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-6rem)/5)]">
                  <Link href={localePath(locale, paths.product(o.slug))} className="v3-hover block">
                    <span className="v3-shot aspect-[4/5]">
                      <Image src={o.photo} alt="" fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-cover" style={{ objectPosition: o.focus ?? "center" }} />
                    </span>
                    <span className="v3-caption flex-wrap gap-y-1">
                      <span className="v3-caption-title">{o.title[locale]}</span>
                      {isStock(o.photo) ? <span className="v3-caption-meta">{illustrative(dict, locale)}</span> : null}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ClosingCta locale={locale} dict={dict} message={wa} photo={closing} />
    </>
  );
}
