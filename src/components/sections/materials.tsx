import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { config } from "@/content/config";
import { materialsFor } from "@/content/materials";

/**
 * Materials and finishes the store names (blueprint §6.4), as a hairline list: the title held on
 * the left, name and one line per row on the right, a close-up photo only when the store has one.
 */
export function Materials({ locale, dict, category }: { locale: Locale; dict: Dictionary; category?: string }) {
  const list = materialsFor(category);
  if (!config.sections.materials || !list.length) return null;
  const t = dict.materials;
  return (
    <section aria-labelledby="materials-title" className="section-y border-t border-line">
      <div className="page-x grid gap-x-6 gap-y-8 md:grid-cols-2">
        <div className="md:sticky md:top-[calc(var(--header-h)+40px)] md:self-start">
          <h2 id="materials-title" className="type-h2 max-w-[16ch]">{t.title}</h2>
          <p className="type-lead mt-4 max-w-[40ch] text-muted">{t.sub}</p>
        </div>
        <ul className="border-t border-ink">
          {list.map((m) => (
            <li key={m.name.en} className={`grid items-start gap-x-5 border-b border-line py-5 ${m.photo ? "grid-cols-[4.5rem_1fr]" : ""}`}>
              {m.photo ? (
                <div className="tile aspect-square">
                  <Image src={m.photo} alt="" fill sizes="72px" className="object-cover" />
                </div>
              ) : null}
              <div>
                <h3 className="type-h3">{m.name[locale]}</h3>
                <p className="mt-1.5 text-muted">{m.text[locale]}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
