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

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.contact, title: dict.meta.pageTitles.contact, description: dict.contact.sub });
}

/**
 * Contact (blueprint §7): three equal ways in (WhatsApp, phone, showroom), the quote / measuring
 * form at #oferta, then the map and the hours. No closing block: this page is the action.
 */
export default async function ContactPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const c = dict.contact;
  const choices = [...categories.map((x) => ({ value: x.title[locale], label: x.title[locale], slug: x.slug })), { value: dict.form.other, label: dict.form.other }];
  const ways = [
    { title: c.whatsapp, value: site.contact.phoneDisplay, text: c.whatsappText, action: { href: whatsappLink(dict.wa.general), label: dict.cta.whatsapp, icon: <WhatsAppIcon className="size-5" />, primary: true } },
    { title: c.phone, value: site.contact.phoneDisplay, text: `${c.phoneText} ${c.hoursValue}.`, action: { href: site.contact.phoneHref, label: dict.cta.callShort, icon: <PhoneIcon className="size-5" />, primary: false } },
    ...(config.sections.showroom
      ? [{ title: c.showroom, value: addressLine(), text: dict.visit.landmark || c.hoursValue, action: { href: site.google.mapsUrl, label: dict.cta.directions, icon: <PinIcon className="size-5" />, primary: false } }]
      : []),
  ];
  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <PageHead locale={locale} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.contact }]} title={dict.heroes.contact.title} sub={dict.heroes.contact.sub} />

      <section aria-label={dict.heroes.contact.title} className="pb-16 md:pb-24">
        <ul className={`page-x grid gap-x-6 gap-y-10 ${ways.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {ways.map((w) => (
            <li key={w.title} className="flex flex-col border-t border-ink pt-5">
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
          <div>
            <h2 id="form-title" className="type-h2 max-w-[16ch]">{dict.form.title}</h2>
            <p className="type-lead mt-4 max-w-[40ch] text-muted">{dict.form.sub}</p>
          </div>
          <div className="rounded-[var(--radius-btn)] border border-ink p-5 sm:p-8">
            <QuoteForm locale={locale} dict={dict} choices={choices} source="contact" />
          </div>
        </div>
      </section>

      <section aria-labelledby="hours-title" className="section-y border-t border-line">
        <div className={`page-x grid gap-x-6 gap-y-10 ${config.sections.map ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-12" : "md:grid-cols-2"}`}>
          {config.sections.map ? (
            <iframe title={c.mapTitle} src={site.google.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="order-2 block h-[360px] w-full rounded-[var(--radius-media)] border border-line lg:order-1 lg:h-full lg:min-h-[420px]" />
          ) : null}
          <div className="order-1 lg:order-2">
            <h2 id="hours-title" className="type-h2">{c.hours}</h2>
            <HoursTable dict={dict} className="mt-8" />
            <p className="mt-6 text-muted">
              <a href={site.google.mapsUrl} className="text-link text-ink">{addressLine()}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
