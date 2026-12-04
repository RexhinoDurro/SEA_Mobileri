import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { config } from "@/content/config";
import { categories } from "@/content/categories";
import { PageHead } from "@/components/ui/page-head";
import { CategoryGrid } from "@/components/sections/category-grid";
import { ClosingCta } from "@/components/sections/closing-cta";
import { closingPhoto } from "@/components/v3/kit";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.products, title: dict.meta.pageTitles.products, description: dict.products.sub });
}

/** Products overview (blueprint §3). With a single category, its page is the overview. */
export default async function ProductsPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  if (categories.length === 1) redirect(localePath(locale, paths.product(categories[0].slug)));
  const m = dict.products.madeOrReady;
  return (
    <>
      <PageHead locale={locale} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.products }]} title={dict.heroes.products.title} sub={dict.heroes.products.sub} />
      <CategoryGrid locale={locale} dict={dict} size="page" withHeading={false} />
      {config.sections.madeOrReady ? (
        <section aria-labelledby="made-title" className="section-y border-t border-line">
          <div className="page-x">
            <div className="v3-mark">
              <h2 id="made-title" className="type-h2">{m.title}</h2>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-2">
              {[m.custom, m.ready].map((b) => (
                <div key={b.title} className="v3-tick border-t border-line pt-6">
                  <h3 className="type-h3">{b.title}</h3>
                  <p className="mt-2 max-w-[46ch] text-muted">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <ClosingCta locale={locale} dict={dict} photo={closingPhoto([], 2)} />
    </>
  );
}
