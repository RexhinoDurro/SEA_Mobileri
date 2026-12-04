import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { config } from "@/content/config";
import { isStock, shop } from "@/content/media";
import { addressLine, site, whatsappLink } from "@/content/site";
import { shapeOf } from "@/lib/photos";
import { PhoneIcon, PinIcon } from "@/components/ui/icons";

/**
 * The showroom block (blueprint §2.7 and §7): the shop front (4:3, or 4:5 when portrait) beside
 * the address, landmark, hours and phone as a hairline list, with directions and a call. On the
 * About page it also carries the map. Hidden when config.sections.showroom is off.
 * Without a shop-front photo (shop.front = null) the text and buttons take the left half and the
 * hairline list the right, so no other photo stands in for the shop.
 */
export function Visit({ locale, dict, map = false }: { locale: Locale; dict: Dictionary; map?: boolean }) {
  if (!config.sections.showroom) return null;
  const t = dict.visit;
  const c = dict.contact;
  const front = shop.front;
  const wide = front ? shapeOf(front.src) === "landscape" : false;
  const rows = [
    { k: c.address, v: addressLine(), note: t.landmark || null, href: site.google.mapsUrl },
    { k: c.hours, v: c.hoursValue, note: null, href: null },
    { k: c.phone, v: site.contact.phoneDisplay, note: null, href: site.contact.phoneHref },
  ];
  const intro = (
    <>
      <h2 id="visit-title" className="type-h2 max-w-[18ch]">{t.title}</h2>
      <p className="type-lead mt-4 max-w-[44ch] text-muted">{t.sub}</p>
    </>
  );
  const list = (
    <dl className={`facts border-y border-ink ${front ? "mt-8" : ""}`}>
      {rows.map((r) => (
        <div key={r.k} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
          <dt className="type-small pt-0.5 text-muted">{r.k}</dt>
          <dd className="font-medium">
            {r.href ? <a href={r.href} className="underline decoration-line decoration-1 underline-offset-[6px] transition-colors duration-150 hover:decoration-ink">{r.v}</a> : r.v}
            {r.note ? <span className="type-small mt-1 block font-normal text-muted">{r.note}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
  const actions = (
    <>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href={site.google.mapsUrl} className="btn btn-primary">
          <PinIcon className="size-5" />
          {dict.cta.directions}
        </a>
        <a href={site.contact.phoneHref} className="btn btn-line">
          <PhoneIcon className="size-5" />
          {dict.cta.callShort}
        </a>
      </div>
      <p className="type-small mt-5">
        <a href={whatsappLink(dict.wa.visit)} className="text-link">{dict.cta.whatsapp}</a>
      </p>
    </>
  );
  return (
    <section aria-labelledby="visit-title" className="section-y border-t border-line">
      {front ? (
        <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2 md:items-center lg:gap-x-12">
          <figure className="order-2 md:order-1">
            <div className={`tile ${wide ? "aspect-[4/3]" : "aspect-[4/5]"}`}>
              <Image src={front.src} alt={front.alt[locale]} fill sizes="(min-width: 1280px) 592px, (min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: front.focus ?? "center" }} />
            </div>
            {isStock(front.src) ? <figcaption className="type-caption mt-3 text-muted">{front.alt[locale]}</figcaption> : null}
          </figure>
          <div className="order-1 md:order-2">
            {intro}
            {list}
            {actions}
          </div>
        </div>
      ) : (
        <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-12">
          <div>
            {intro}
            {actions}
          </div>
          <div className="md:pt-1.5">{list}</div>
        </div>
      )}
      {map && config.sections.map ? (
        <div className="page-x mt-12 md:mt-16">
          <iframe title={c.mapTitle} src={site.google.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[360px] w-full rounded-[var(--radius-media)] border border-line md:h-[440px]" />
        </div>
      ) : null}
    </section>
  );
}
