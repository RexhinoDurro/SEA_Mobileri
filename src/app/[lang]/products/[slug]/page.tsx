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

/** One category (blueprint §4): head with the best photo, every photo, options, what to send, FAQ, the others. */
export default async function CategoryPage({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const c = getCategory(slug);
  if (!c) notFound();
  const t = dict.product;
  const others = categories.filter((o) => o.slug !== c.slug);
  const wa = fill(dict.wa.category, { category: c.title[locale].toLocaleLowerCase(localeTags[locale].html) });
  const gallery = categoryTiles(c.slug, locale, dict);
  const send = c.send?.[locale] ?? t.send.items;
  const stock = isStock(c.photo) || gallery.slides.some((s) => isStock(s.src));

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
        note={isStock(c.photo) ? c.photoAlt[locale] : undefined}
      >
        <a href={whatsappLink(wa)} className="btn btn-primary">
          <WhatsAppIcon className="size-5" />
          {dict.cta.whatsapp}
        </a>
        <Link href={`${localePath(locale, paths.contact)}?lloji=${c.slug}#oferta`} className="btn btn-line">{t.quote}</Link>
      </PageHead>

      {gallery.tiles.length ? (
        <section aria-labelledby="gallery-title" className="section-y border-t border-line">
          <div className="page-x">
            <SectionHead id="gallery-title" title={fill(t.gallery, { category: c.title[locale] })} sub={t.gallerySub} align="split" />
            <PhotoGrid tiles={gallery.tiles} slides={gallery.slides} ratio={tileRatio[gridShape(gallery.slides.map((s) => s.src))]} labels={dict.viewer} className="mt-10 md:mt-12" />
            {stock ? <p className="type-caption mt-8 text-center text-muted">{t.stockNote}</p> : null}
          </div>
        </section>
      ) : null}

      {/* What you choose, and what to send us: two equal halves on one rule. */}
      <section aria-label={`${t.options}, ${t.send.title}`} className="section-y border-t border-line">
        <div className={`page-x grid gap-x-6 gap-y-14 ${c.options.length ? "md:grid-cols-2" : ""}`}>
          {c.options.length ? (
            <div>
              <h2 className="type-h2">{t.options}</h2>
              <dl className="facts mt-8 border-y border-ink">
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
            <h2 className="type-h2">{t.send.title}</h2>
            <p className="type-lead mt-4 max-w-[44ch] text-muted">{t.send.sub}</p>
            <ol className="mt-8 border-t border-ink">
              {send.map((item, i) => (
                <li key={item} className="grid grid-cols-[2rem_1fr] border-b border-line py-4">
                  <span className="type-num text-muted">{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <a href={whatsappLink(wa)} className="btn btn-primary mt-8">
              <WhatsAppIcon className="size-5" />
              {dict.cta.whatsapp}
            </a>
          </div>
        </div>
      </section>

      <Faq locale={locale} id="category-faq-title" title={t.faq} items={c.faqs.map((f) => ({ q: f.q[locale], a: f.a[locale] }))} />

      {others.length ? (
        <section aria-labelledby="others-title" className="section-y border-t border-line">
          <div className="page-x">
            <SectionHead id="others-title" title={t.others} align="split">
              <Link href={localePath(locale, paths.products)} className="text-link">{dict.categories.more}</Link>
            </SectionHead>
            <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-6">
              {others.map((o) => (
                <li key={o.slug} className="w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-6rem)/5)]">
                  <Link href={localePath(locale, paths.product(o.slug))} className="card block">
                    <div className={`tile ${tileRatio[gridShape(others.map((x) => x.photo))]}`}>
                      <Image src={o.photo} alt="" fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-cover" style={{ objectPosition: o.focus ?? "center" }} />
                    </div>
                    <p className="card-title mt-3 font-semibold">{o.title[locale]}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ClosingCta locale={locale} dict={dict} message={wa} />
    </>
  );
}
