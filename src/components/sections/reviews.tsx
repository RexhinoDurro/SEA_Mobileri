import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { config } from "@/content/config";
import { reviews } from "@/content/reviews";
import { site } from "@/content/site";
import { decimal, fill } from "@/lib/text";
import { StarIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";

function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="flex text-accent" role="img" aria-label={`${n}/5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} className={`size-4 ${i < n ? "" : "opacity-25"}`} />
      ))}
    </span>
  );
}

/**
 * Three real Google reviews in equal cards (blueprint §2.6), quoted as written, with the link to
 * all of them. Renders nothing with fewer than three texts in src/content/reviews.ts.
 */
export function Reviews({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.reviews;
  if (!config.sections.reviews || reviews.length < 3) return null;
  const picked = reviews.slice(0, 3);
  const rating = site.google.rating !== null && site.google.reviewCount !== null ? fill(t.sub, { rating: decimal(site.google.rating, locale), count: site.google.reviewCount }) : undefined;
  return (
    <section aria-labelledby="reviews-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="reviews-title" title={t.title} sub={rating} align="split">
          <a href={site.google.mapsUrl} className="text-link">{t.all}</a>
        </SectionHead>
        <ul className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3">
          {picked.map((r) => (
            <li key={r.name + r.text.slice(0, 12)}>
              <figure className="flex h-full flex-col border-t border-ink pt-6">
                <Stars n={r.stars} />
                <blockquote lang={r.lang} className="mt-4 flex-1 text-[1.0625rem] leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="type-small mt-5 text-muted">
                  <span className="font-medium text-ink">{r.name}</span>
                  {r.date ? `, ${r.date[locale]}` : ""} · {t.source}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
