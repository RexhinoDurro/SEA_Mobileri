import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { inNav } from "@/content/config";
import { whatsappLink } from "@/content/site";
import { PageHead } from "@/components/ui/page-head";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Materials } from "@/components/sections/materials";
import { Faq } from "@/components/sections/faq";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PhotoBand } from "@/components/sections/photo-band";
import { bandPhoto, capStyle, closingPhoto, orient, pickFit, stepPhotos, workPhotos, type PoolPhoto } from "@/components/v3/kit";
import { WaText } from "@/components/v3/wa";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.process, title: dict.meta.pageTitles.process, description: dict.heroes.process.sub });
}

/**
 * How we work (blueprint §6, design v3): the real sequence as alternating photo and text rows, a
 * large accent numeral per step, what you get and what we need; a photo of the store's work per
 * step (its own step photo where media.processPhotos has one). Then one full-width photo moment,
 * timing and payment, materials and the FAQ (each only with facts), and the closing block.
 */
export default async function ProcessPage() {
  if (!inNav("process")) notFound();
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.process;
  const photos = stepPhotos(t.steps.length);
  const used = photos.filter((p): p is PoolPhoto => !!p).map((p) => p.src);
  const band = bandPhoto(used);
  if (band) used.push(band.src);
  const side = pickFit(workPhotos(), 448, 336, used);
  if (side) used.push(side.src);
  const side2 = pickFit(workPhotos(), 448, 336, used);
  if (side2) used.push(side2.src);
  const closing = closingPhoto(used, 5);

  return (
    <>
      <PageHead locale={locale} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.process }]} title={dict.heroes.process.title} sub={dict.heroes.process.sub}>
        <a href={whatsappLink(dict.wa.measure)} className="btn btn-primary">
          <WhatsAppIcon className="size-5" />
          <WaText label={t.action} />
        </a>
      </PageHead>

      <section aria-label={t.title} className="pb-16 md:pb-24">
        <ol className="page-x">
          {t.steps.map((s, i) => {
            const photo = photos[i];
            const flip = i % 2 === 1;
            const text = (
              <>
                <span className="v3-num block" aria-hidden="true">{i + 1}</span>
                <h2 className="type-h2 mt-5 max-w-[18ch]">{s.title}</h2>
                <p className="type-lead mt-4 max-w-[48ch]">{s.text}</p>
                <dl className="mt-8 grid gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="type-small text-muted">{t.get}</dt>
                    <dd className="mt-1 font-medium">{s.get}</dd>
                  </div>
                  <div>
                    <dt className="type-small text-muted">{t.need}</dt>
                    <dd className="mt-1 font-medium">{s.need}</dd>
                  </div>
                </dl>
              </>
            );
            if (!photo) {
              return (
                <li key={s.title} className="border-t border-line py-12 md:py-16">
                  <div className="max-w-3xl">{text}</div>
                </li>
              );
            }
            return (
              <li key={s.title} className="grid gap-x-6 gap-y-8 border-t border-line py-12 first:border-t-0 first:pt-4 md:py-16 lg:grid-cols-12 lg:items-center">
                <div className={`lg:col-span-6 ${flip ? "lg:col-start-7 lg:row-start-1" : ""}`} data-reveal>
                  <div className={`v3-shot v3-cap ${orient(photo) === "portrait" ? "aspect-[4/5] lg:aspect-[5/6]" : "aspect-[4/3]"}`} style={capStyle(photo)}>
                    <Image src={photo.src} alt={photo.alt[locale]} fill sizes="(min-width: 1280px) 580px, (min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: photo.focus ?? "center" }} />
                  </div>
                </div>
                <div className={`lg:col-span-5 lg:row-start-1 ${flip ? "lg:col-start-1" : "lg:col-start-8"}`}>{text}</div>
              </li>
            );
          })}
        </ol>
      </section>

      <PhotoBand locale={locale} dict={dict} photo={band} />

      {t.terms.length ? (
        <section aria-labelledby="terms-title" className="section-y">
          <div className="page-x">
            <div className="v3-mark">
              <h2 id="terms-title" className="type-h2">{t.termsTitle}</h2>
            </div>
            <dl className={`mt-10 grid gap-x-6 gap-y-8 md:mt-12 ${t.terms.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
              {t.terms.map((r) => (
                <div key={r.k} className="v3-tick border-t border-line pt-6">
                  <dt className="type-small text-muted">{r.k}</dt>
                  <dd className="type-h3 mt-2">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      <Materials locale={locale} dict={dict} photo={side} />
      <Faq locale={locale} title={dict.faq.title} items={dict.faq.items} whatsapp={{ label: dict.cta.whatsapp, text: dict.wa.general }} photo={side2} />
      <ClosingCta locale={locale} dict={dict} message={dict.wa.measure} photo={closing} />
    </>
  );
}
