import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { config } from "@/content/config";
import { isStock, shop, type Photo } from "@/content/media";
import { addressLine, site, whatsappLink } from "@/content/site";
import { PhoneIcon, PinIcon } from "@/components/ui/icons";
import { asPool, capStyle, orient } from "@/components/v3/kit";
import { waDisplay } from "@/components/v3/wa";

/**
 * The showroom block (design v3), composed: the shop-front photo large, and a card over its edge
 * with the address, landmark, hours and phone, directions and a call. With `map` (About) the map
 * joins the composition. No shop photo (shop.front null): the card beside the map, or the title
 * beside the card; no other photo stands in for the shop. Rows without a value (hours not
 * published) are left out. Hidden when config.sections.showroom is off.
 */
export function Visit({ locale, dict, map = false }: { locale: Locale; dict: Dictionary; map?: boolean }) {
  if (!config.sections.showroom) return null;
  const t = dict.visit;
  const c = dict.contact;
  const front = asPool(shop.front as Photo | null);
  const showMap = map && config.sections.map;
  const rows = [
    { k: c.address, v: addressLine(), note: t.landmark || null, href: site.google.mapsUrl },
    ...(site.hours.length && c.hoursValue ? [{ k: c.hours, v: c.hoursValue, note: null, href: null }] : []),
    { k: c.phone, v: site.contact.phoneDisplay, note: null, href: site.contact.phoneHref },
  ];
  const head = (
    <div className="v3-mark">
      <h2 id="visit-title" className="type-h2 max-w-[16ch]">{t.title}</h2>
      <p className="type-lead mt-4 max-w-[40ch] text-muted">{t.sub}</p>
    </div>
  );
  const details = (
    <dl className="facts">
      {rows.map((r) => (
        <div key={r.k} className="grid gap-1 py-3.5 sm:grid-cols-[6.5rem_1fr] sm:gap-5">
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
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
        <a href={whatsappLink(dict.wa.visit)} className="v3-link">{dict.cta.whatsapp} <span className="type-num whitespace-nowrap">{waDisplay()}</span></a>
      </p>
    </>
  );
  const card = (className = "") => (
    <div className={`v3-card v3-card-accent relative p-6 sm:p-8 ${className}`}>
      {details}
      {actions}
    </div>
  );
  const mapFrame = (className: string) => <iframe title={c.mapTitle} src={site.google.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className={`v3-map ${className}`} />;

  // No shop photo: title and card, with the map when asked for.
  if (!front) {
    return (
      <section aria-labelledby="visit-title" className="section-y border-t border-line">
        <div className="page-x grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {head}
            {card("mt-10")}
          </div>
          {showMap ? <div className="lg:col-span-7">{mapFrame("h-[360px] lg:h-full lg:min-h-[480px]")}</div> : null}
        </div>
      </section>
    );
  }

  const ratio = orient(front) === "portrait" ? "aspect-[4/5]" : "aspect-[4/3]";
  const photo = (
    <figure data-reveal>
      <div className={`v3-shot v3-cap ${ratio}`} style={capStyle(front)}>
        <Image src={front.src} alt={front.alt[locale]} fill sizes="(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw" className="object-cover" style={{ objectPosition: front.focus ?? "center" }} />
      </div>
      {isStock(front.src) ? <figcaption className="type-caption mt-3 text-muted">{front.alt[locale]}</figcaption> : null}
    </figure>
  );

  if (showMap) {
    // About: the title over a photo | card + map composition.
    return (
      <section aria-labelledby="visit-title" className="section-y border-t border-line">
        <div className="page-x">
          {head}
          <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-12">
            <div className="lg:col-span-7">{photo}</div>
            <div className="grid gap-6 lg:col-span-5 lg:grid-rows-[auto_1fr]">
              {card()}
              {mapFrame("h-[300px] lg:h-full lg:min-h-[240px]")}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Home: the photo large, the card over its right edge.
  return (
    <section aria-labelledby="visit-title" className="section-y border-t border-line">
      <div className="page-x grid items-center lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">{photo}</div>
        <div className="relative z-10 -mt-10 px-3 sm:px-8 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mt-0 lg:px-0">
          <div className="v3-card p-6 sm:p-8 lg:p-10">
            {head}
            <div className="mt-6">{details}</div>
            {actions}
          </div>
        </div>
      </div>
    </section>
  );
}
