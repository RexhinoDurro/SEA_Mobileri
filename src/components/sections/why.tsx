import type { Dictionary } from "@/i18n/dictionaries";
import { config } from "@/content/config";
import { fill } from "@/lib/text";

/**
 * "Pse ne" (blueprint §2.5): three or four short verified facts in one row, each under a thin
 * rule. Plain text, no icons. Hidden with fewer than three facts or when switched off.
 */
export function Why({ dict }: { dict: Dictionary }) {
  const t = dict.why;
  if (!config.sections.why || t.items.length < 3) return null;
  const cols = t.items.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
  return (
    <section aria-labelledby="why-title" className="section-y border-t border-line">
      <div className="page-x">
        <h2 id="why-title" className="type-h2 max-w-[22ch]">{t.title}</h2>
        <ul className={`mt-10 grid gap-x-6 gap-y-8 md:mt-12 ${cols}`}>
          {t.items.map((it) => (
            <li key={it.title} className="border-t border-ink pt-5">
              <h3 className="type-h3">{fill(it.title)}</h3>
              <p className="mt-2 max-w-[36ch] text-muted">{fill(it.text)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
