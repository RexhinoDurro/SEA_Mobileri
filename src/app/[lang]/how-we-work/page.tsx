import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { shapeOf } from "@/lib/photos";
import { inNav } from "@/content/config";
import { processPhotos } from "@/content/media";
import { whatsappLink } from "@/content/site";
import { PageHead } from "@/components/ui/page-head";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Materials } from "@/components/sections/materials";
import { Faq } from "@/components/sections/faq";
import { ClosingCta } from "@/components/sections/closing-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.process, title: dict.meta.pageTitles.process, description: dict.heroes.process.sub });
}

/**
 * How we work (blueprint §6): the real sequence, numbered; per step what you get and what we need,
 * with a photo only where the store has a matching one. Then timing and payment, materials and the
 * FAQ, each only when there are facts for it.
 */
export default async function ProcessPage() {
  if (!inNav("process")) notFound();
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.process;
  return (
    <>
      <PageHead locale={locale} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.process }]} title={dict.heroes.process.title} sub={dict.heroes.process.sub}>
        <a href={whatsappLink(dict.wa.measure)} className="btn btn-primary">
          <WhatsAppIcon className="size-5" />
          {t.action}
        </a>
      </PageHead>

      <section aria-label={t.title} className="pb-16 md:pb-24">
        <ol className="page-x">
          {t.steps.map((s, i) => {
            const photo = processPhotos[i];
            return (
              <li key={s.title} className="grid gap-x-6 gap-y-4 border-t border-ink py-8 md:grid-cols-2 md:py-10">
                <div className="grid grid-cols-[3rem_1fr] items-baseline">
                  <span className="type-num type-h2 font-normal text-muted">{i + 1}</span>
                  <h2 className="type-h2">{s.title}</h2>
                </div>
                <div className="pl-12 md:pl-0">
                  <p className="type-lead max-w-[52ch]">{s.text}</p>
                  <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    <div>
                      <dt className="type-small text-muted">{t.get}</dt>
                      <dd className="mt-0.5 font-medium">{s.get}</dd>
                    </div>
                    <div>
                      <dt className="type-small text-muted">{t.need}</dt>
                      <dd className="mt-0.5 font-medium">{s.need}</dd>
                    </div>
                  </dl>
                  {photo ? (
                    <figure className="mt-6">
                      <div className={`tile ${shapeOf(photo.src) === "landscape" ? "aspect-[4/3]" : "aspect-[4/5] max-w-sm"}`}>
                        <Image src={photo.src} alt={photo.alt[locale]} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: photo.focus ?? "center" }} />
                      </div>
                    </figure>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {t.terms.length ? (
        <section aria-labelledby="terms-title" className="section-y border-t border-line">
          <div className="page-x grid gap-x-6 gap-y-8 md:grid-cols-2">
            <h2 id="terms-title" className="type-h2">{t.termsTitle}</h2>
            <dl className="facts border-y border-ink">
              {t.terms.map((r) => (
                <div key={r.k} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="text-muted">{r.k}</dt>
                  <dd className="font-medium">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      <Materials locale={locale} dict={dict} />
      <Faq locale={locale} title={dict.faq.title} items={dict.faq.items} whatsapp={{ label: dict.cta.whatsapp, text: dict.wa.general }} />
      <ClosingCta locale={locale} dict={dict} message={dict.wa.measure} />
    </>
  );
}
