import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { config, inNav } from "@/content/config";
import { hero, isStock } from "@/content/media";
import { getCategory } from "@/content/categories";
import { addressLine, site, whatsappLink } from "@/content/site";
import { localePath, paths } from "@/lib/routes";
import { shapeOf } from "@/lib/photos";
import { decimal, fill } from "@/lib/text";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * The home opening (blueprint §2.1): what and where in plain words, a WhatsApp button, a way to
 * the work, one quiet fact line, and the store's best photo. No text on the photo, no slider,
 * no gradient. Three variants (config.hero): split (default), wide, portraits.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.hero;
  const variant = config.hero;
  const cat = hero.category ? getCategory(hero.category) : null;
  const showRating = site.google.rating !== null && site.google.reviewCount !== null && site.google.rating >= 4.3 && site.google.reviewCount >= 10;
  const facts = [
    { text: addressLine(), href: site.google.mapsUrl },
    { text: t.hoursShort, href: null },
    ...(showRating ? [{ text: fill(t.rating, { rating: decimal(site.google.rating!, locale), count: site.google.reviewCount! }), href: site.google.mapsUrl }] : []),
  ];
  const workHref = localePath(locale, inNav("projects") ? paths.projects : paths.products);

  const actions = (
    <div className={`hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap ${variant === "portraits" ? "sm:justify-center" : ""}`}>
      <a href={whatsappLink(dict.wa.general)} className="btn btn-primary">
        <WhatsAppIcon className="size-5" />
        {dict.cta.whatsapp}
      </a>
      <Link href={workHref} className="btn btn-line">{dict.cta.seeWork}</Link>
    </div>
  );
  const factLine = (
    <ul className={`type-small mt-6 flex flex-col gap-x-2 gap-y-1 text-muted sm:flex-row sm:flex-wrap ${variant === "portraits" ? "items-center sm:justify-center" : ""}`}>
      {facts.map((f, i) => (
        <li key={f.text} className="flex items-center gap-x-2">
          {i > 0 ? <span aria-hidden="true" className="hidden sm:inline">·</span> : null}
          {f.href ? <a href={f.href} className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink">{f.text}</a> : <span>{f.text}</span>}
        </li>
      ))}
    </ul>
  );
  // Caption under the photo, catalogue style: what it shows (linked to that category) and, for stock, "illustrative".
  const caption = (center = false) =>
    cat || isStock(hero.photo.src) ? (
      <figcaption className={`type-caption mt-3 flex flex-wrap gap-x-4 gap-y-1 text-muted ${center ? "justify-center" : "justify-between"}`}>
        {cat ? (
          <Link href={localePath(locale, paths.product(cat.slug))} className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink">
            {fill(t.see, { category: cat.title[locale] })}
          </Link>
        ) : null}
        {isStock(hero.photo.src) ? <span>{t.stockNote}</span> : null}
      </figcaption>
    ) : null;

  if (variant === "portraits") {
    return (
      <section aria-labelledby="hero-title" className="pt-10 pb-16 sm:pt-14 md:pb-24">
        <div className="page-x text-center">
          <h1 id="hero-title" className="type-h1 mx-auto max-w-[20ch]">{t.title}</h1>
          <p className="type-lead mx-auto mt-5 max-w-[56ch] text-muted">{t.sub}</p>
          {actions}
          {factLine}
        </div>
        <figure className="page-x mt-10 sm:mt-14">
          <ul className="wall-in grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
            {hero.portraits.map((p, i) => (
              <li key={p.src} className="tile aspect-[4/5]">
                <Image src={p.src} alt={p.alt[locale]} fill preload={i === 0} loading={i === 0 ? undefined : "eager"} sizes="(min-width: 1280px) 380px, 33vw" className="object-cover" style={{ objectPosition: p.focus ?? "center" }} />
              </li>
            ))}
          </ul>
          {hero.portraits.some((p) => isStock(p.src)) ? <figcaption className="type-caption mt-3 text-center text-muted">{t.stockNote}</figcaption> : null}
        </figure>
      </section>
    );
  }

  const photo = (
    <Image src={hero.photo.src} alt={hero.photo.alt[locale]} fill preload sizes={variant === "wide" ? "(min-width: 1280px) 1184px, 100vw" : "(min-width: 1280px) 592px, (min-width: 768px) 50vw, 100vw"} className="object-cover" style={{ objectPosition: hero.photo.focus ?? "center" }} />
  );

  if (variant === "wide") {
    return (
      <section aria-labelledby="hero-title" className="pt-8 pb-16 sm:pt-12 md:pb-24">
        <div className="page-x grid gap-x-6 gap-y-2 md:grid-cols-2 md:items-end">
          <h1 id="hero-title" className="type-h1 max-w-[16ch]">{t.title}</h1>
          <div className="md:pb-1">
            <p className="type-lead max-w-[48ch] text-muted">{t.sub}</p>
            {actions}
          </div>
        </div>
        <figure className="page-x mt-10 md:mt-14">
          <div className="hero-frame tile aspect-[4/3] md:aspect-[16/9] lg:aspect-[2/1]">{photo}</div>
          {caption()}
        </figure>
        <div className="page-x">{factLine}</div>
      </section>
    );
  }

  // split
  const wide = shapeOf(hero.photo.src) === "landscape";
  return (
    <section aria-labelledby="hero-title" className="pt-8 pb-16 sm:pt-12 md:pb-20">
      <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2 md:items-center lg:gap-x-12">
        <div>
          <h1 id="hero-title" className="type-h1 max-w-[16ch]">{t.title}</h1>
          <p className="type-lead mt-5 max-w-[46ch] text-muted">{t.sub}</p>
          {actions}
          {factLine}
        </div>
        <figure>
          <div className={`hero-frame tile ${wide ? "aspect-[4/3]" : "aspect-[4/5]"}`}>{photo}</div>
          {caption()}
        </figure>
      </div>
    </section>
  );
}
