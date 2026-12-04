import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { businessSchema } from "@/lib/schema";
import { config } from "@/content/config";
import { categories } from "@/content/categories";
import { addressLine, site, whatsappLink } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHead } from "@/components/ui/page-head";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { QuoteForm } from "@/components/forms/quote-form";
import { HoursTable } from "@/components/sections/hours-table";
import Image from "next/image";
import { shop, type Photo } from "@/content/media";
import { asPool, capStyle, opt, pickFit, rotate, workPhotos } from "@/components/v3/kit";
import { WaText, waDisplay } from "@/components/v3/wa";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.contact, title: dict.meta.pageTitles.contact, description: dict.contact.sub });
}

/**
 * Contact (blueprint §7, design v3): the shop front, three equal ways in (WhatsApp, phone,
 * showroom), the quote / measuring form at #oferta beside a work photo, then the map with the hours
 * on a card. No closing block: this page is the action.
 */
export default async function ContactPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const c = dict.contact;
  // An extra form choice some stores have (form.sell, e.g. "Dua të shes mobilje") sits before "Tjetër".
  const sell = opt(dict.form, "sell");
  const choices = [...categories.map((x) => ({ value: x.title[locale], label: x.title[locale], slug: x.slug })), ...(sell ? [{ value: sell, label: sell, slug: "shes" }] : []), { value: dict.form.other, label: dict.form.other }];
  // Hours not published (site.hours empty or no hoursValue): no hours in the text, the address instead of a table.
  const hoursKnown = site.hours.length > 0 && !!c.hoursValue;
  const callAhead = opt(c, "callAhead") ?? opt(c, "noHours");
  const ways = [
    { title: c.whatsapp, value: waDisplay(), text: c.whatsappText, action: { href: whatsappLink(dict.wa.general), label: <WaText label={dict.cta.whatsapp} />, icon: <WhatsAppIcon className="size-5" />, primary: true } },
    { title: c.phone, value: site.contact.phoneDisplay, text: hoursKnown ? `${c.phoneText} ${c.hoursValue}.` : c.phoneText, action: { href: site.contact.phoneHref, label: dict.cta.callShort, icon: <PhoneIcon className="size-5" />, primary: false } },
    ...(config.sections.showroom
      ? [{ title: c.showroom, value: addressLine(), text: dict.visit.landmark || (hoursKnown ? c.hoursValue : callAhead ?? ""), action: { href: site.google.mapsUrl, label: dict.cta.directions, icon: <PinIcon className="size-5" />, primary: false } }]
      : []),
  ];
  // v3 photos: the shop front opens the page (when there is one); a work photo beside the form.
  const front = config.sections.showroom ? asPool(shop.front as Photo | null) : null;
  const formPhoto = pickFit(rotate(workPhotos(), 9), 470, 352, front ? [front.src] : []);
  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <PageHead locale={locale} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.contact }]} title={dict.heroes.contact.title} sub={dict.heroes.contact.sub} photo={front ?? undefined} />

      <section aria-label={dict.heroes.contact.title} className="pb-16 md:pb-24">
        <ul className={`page-x grid gap-x-6 gap-y-10 ${ways.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {ways.map((w) => (
            <li key={w.title} className="v3-tick flex flex-col border-t border-line pt-6">
              <h2 className="type-small text-muted">{w.title}</h2>
              <p className="type-h3 type-num mt-2">{w.value}</p>
              <p className="mt-2 flex-1 text-muted">{w.text}</p>
              <a href={w.action.href} className={`btn mt-6 self-start ${w.action.primary ? "btn-primary" : "btn-line"}`}>
                {w.action.icon}
                {w.action.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="oferta" aria-labelledby="form-title" className="section-y scroll-mt-[var(--header-h)] border-t border-line">
        <div className="page-x grid gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:self-start">
            <div className="v3-mark">
              <h2 id="form-title" className="type-h2 max-w-[16ch]">{dict.form.title}</h2>
            </div>
            <p className="type-lead mt-4 max-w-[40ch] text-muted">{dict.form.sub}</p>
            {formPhoto ? (
              <div className="v3-shot v3-cap mt-10 hidden aspect-[4/3] lg:block" style={capStyle(formPhoto)} data-reveal>
                <Image src={formPhoto.src} alt={formPhoto.alt[locale]} fill sizes="(min-width: 1280px) 470px, 40vw" className="object-cover" style={{ objectPosition: formPhoto.focus ?? "center" }} />
              </div>
            ) : null}
          </div>
          <div className="v3-card p-5 sm:p-8">
            <QuoteForm locale={locale} dict={dict} choices={choices} source="contact" />
          </div>
        </div>
      </section>

      <section aria-labelledby="hours-title" className="section-y border-t border-line">
        <div className={`page-x grid gap-6 ${config.sections.map ? "lg:grid-cols-12" : "md:grid-cols-2"}`}>
          {config.sections.map ? (
            <iframe title={c.mapTitle} src={site.google.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="v3-map order-2 h-[360px] lg:order-1 lg:col-span-7 lg:h-full lg:min-h-[480px]" />
          ) : null}
          <div className={`v3-card v3-card-accent relative order-1 p-6 sm:p-8 lg:order-2 ${config.sections.map ? "lg:col-span-5" : ""}`}>
            <h2 id="hours-title" className="type-h2">{hoursKnown ? c.hours : c.address}</h2>
            {hoursKnown ? <HoursTable dict={dict} className="mt-8" /> : null}
            <p className={hoursKnown ? "mt-6" : "type-lead mt-6"}>
              <a href={site.google.mapsUrl} className="v3-link">{addressLine()}</a>
            </p>
            {dict.visit.landmark ? <p className="mt-2 text-muted">{dict.visit.landmark}</p> : null}
            {!hoursKnown && callAhead ? <p className="mt-4 max-w-[40ch] text-muted">{callAhead}</p> : null}
            {site.contact.email ? (
              <p className="mt-4 text-muted [overflow-wrap:anywhere]">
                {c.email}: <a href={`mailto:${site.contact.email}`} className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">{site.contact.email}</a>
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
