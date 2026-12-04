import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { config } from "@/content/config";
import { fill } from "@/lib/text";
import { capStyle, type PoolPhoto } from "@/components/v3/kit";

/**
 * "Pse ne" (design v3): a large photo of the store's work beside the 3-4 verified facts, each fact
 * under a hairline with an accent tick. No icons. Without a photo the facts take the full width.
 * Hidden with fewer than three facts or when switched off.
 */
export function Why({ dict, locale = "sq", photo = null }: { dict: Dictionary; locale?: Locale; photo?: PoolPhoto | null }) {
  const t = dict.why;
  if (!config.sections.why || t.items.length < 3) return null;
  const pairs = t.items.length % 2 === 0;
  return (
    <section aria-labelledby="why-title" className="section-y">
      <div className="page-x grid gap-x-6 gap-y-10 lg:grid-cols-12 lg:items-center">
        {photo ? (
          <div className="lg:col-span-5" data-reveal>
            <div className="v3-shot v3-cap aspect-[4/3] lg:aspect-[4/5]" style={capStyle(photo)}>
              <Image src={photo.src} alt={photo.alt[locale]} fill sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw" className="object-cover" style={{ objectPosition: photo.focus ?? "center" }} />
            </div>
          </div>
        ) : null}
        <div className={photo ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-12"}>
          <div className="v3-mark">
            <h2 id="why-title" className="type-h2 max-w-[18ch]">{t.title}</h2>
          </div>
          <ul className={`mt-10 grid gap-x-8 gap-y-9 md:mt-12 ${pairs ? "sm:grid-cols-2" : photo ? "" : "md:grid-cols-3"}`}>
            {t.items.map((it) => (
              <li key={it.title} className="v3-tick border-t border-line pt-6">
                <h3 className="type-h3">{fill(it.title)}</h3>
                <p className="mt-2 max-w-[40ch] text-muted">{fill(it.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
