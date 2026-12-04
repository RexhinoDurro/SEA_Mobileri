import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { inNav } from "@/content/config";
import { hero, isStock } from "@/content/media";
import { getCategory } from "@/content/categories";
import { addressLine, site, whatsappLink } from "@/content/site";
import { localePath, paths } from "@/lib/routes";
import { decimal, fill } from "@/lib/text";
import { WhatsAppIcon } from "@/components/ui/icons";
import { capStyle, heroPhotos } from "@/components/v3/kit";
import { WaText } from "@/components/v3/wa";

/**
 * The home opening (v3): the store's best photo large, with two smaller work photos beside the
 * headline on laptops, and the address and hours on a small card over the photo's lower edge.
 * Phones: the photo runs edge to edge under the header; the headline sits on the white page
 * directly below it (never on the photo), then the sentence, the buttons and the facts. All three config.hero variants use this
 * composition ("portraits" leads with the first upright photo). One entrance, once.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.hero;
  const c = dict.contact;
  const cat = hero.category ? getCategory(hero.category) : null;
  const { main, smalls } = heroPhotos();
  const showRating = site.google.rating !== null && site.google.reviewCount !== null && site.google.rating >= 4.3 && site.google.reviewCount >= 10;
  // Empty values (e.g. hours not published yet) are left out.
  const facts = [
    { k: c.address, v: addressLine(), href: site.google.mapsUrl },
    // Hours only when the store has published them (site.hours); some stores reuse hoursShort for a landmark.
    { k: c.hours, v: site.hours.length ? t.hoursShort : "", href: null },
    ...(showRating ? [{ k: "Google", v: fill(t.rating, { rating: decimal(site.google.rating!, locale), count: site.google.reviewCount! }), href: site.google.mapsUrl }] : []),
  ].filter((f) => f.v);
  const workHref = localePath(locale, inNav("projects") ? paths.projects : paths.products);
  const stock = main ? isStock(main.src) : false;
  const seeMore = cat ? (
    <Link href={localePath(locale, paths.product(cat.slug))} className="v3-link type-small">
      {fill(t.see, { category: cat.title[locale] })}
    </Link>
  ) : null;

  const factList = (className: string) => (
    <dl className={className}>
      {facts.map((f) => (
        <div key={f.k} className="grid grid-cols-[4.75rem_1fr] gap-x-3 py-2.5">
          <dt className="type-small text-muted">{f.k}</dt>
          <dd className="type-small font-medium">
            {f.href ? <a href={f.href} className="underline decoration-line underline-offset-4 hover:decoration-ink">{f.v}</a> : f.v}
          </dd>
        </div>
      ))}
    </dl>
  );

  return (
    <section aria-labelledby="hero-title" className="pb-16 md:pt-4 md:pb-24 lg:pt-6 lg:pb-28">
      <div className={`page-x v3-hero-grid ${smalls.length ? "" : "is-solo"}`}>
        {main ? (
          <div className="v3-hero-main hero-frame">
            <div className="v3-shot v3-hero-photo" style={capStyle(main)}>
              <Image
                src={main.src}
                alt={main.alt[locale]}
                fill
                preload
                sizes="(min-width: 1280px) 680px, (min-width: 1024px) 57vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: main.focus ?? "center" }}
              />
            </div>
            <div className="v3-hero-card v3-card v3-card-accent px-6 pt-5 pb-4">
              {factList("facts")}
              {seeMore || stock ? (
                <p className="mt-2 flex flex-wrap gap-x-4 border-t border-line pt-3">
                  {seeMore}
                  {stock ? <span className="type-caption text-muted">{t.stockNote}</span> : null}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        <h1 id="hero-title" className="v3-hero-title v3-enter max-w-[15ch]">{t.title}</h1>

        <div className="v3-hero-body v3-enter-2">
          <p className="type-lead mt-6 max-w-[44ch] text-muted md:mt-6">{t.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={whatsappLink(dict.wa.general)} className="btn btn-primary">
              <WhatsAppIcon className="size-5" />
              <WaText label={dict.cta.whatsapp} />
            </a>
            <Link href={workHref} className="btn btn-line">{dict.cta.seeWork}</Link>
          </div>
          {factList("facts mt-8 border-t border-line md:hidden")}
          {seeMore || stock ? (
            <p className="mt-3 flex flex-wrap gap-x-4 md:hidden">
              {seeMore}
              {stock ? <span className="type-caption text-muted">{t.stockNote}</span> : null}
            </p>
          ) : null}
        </div>

        {smalls.length ? (
          <div className="v3-hero-smalls wall-in">
            {smalls.map((p) => (
              <div key={p.src} className="v3-shot aspect-square">
                <Image src={p.src} alt={p.alt[locale]} fill loading="eager" sizes="(min-width: 1280px) 230px, 20vw" className="object-cover" style={{ objectPosition: p.focus ?? "center" }} />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
