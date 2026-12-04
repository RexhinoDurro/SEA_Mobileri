import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { inNav } from "@/content/config";
import { localePath, paths } from "@/lib/routes";
import { SectionHead } from "@/components/ui/section-head";
import { heroPhotos, stepPhotos, type PoolPhoto } from "@/components/v3/kit";

/**
 * Home "Si punojmë", short (design v3): one column per step on laptops, each with a photo of the
 * store's work (its own step photo when media.processPhotos has one), a large accent numeral on a
 * rule that draws in once, the title and one line. Phones: a list with a small photo per step.
 * Without a photo for every step, the steps stand as numerals and text only.
 */
export function ProcessSteps({ locale, dict, photos: given }: { locale: Locale; dict: Dictionary; photos?: (PoolPhoto | null)[] }) {
  const t = dict.process;
  const steps = t.steps;
  if (!steps.length) return null;
  const { main, smalls } = heroPhotos();
  const photos = given ?? stepPhotos(steps.length, [main?.src ?? "", ...smalls.map((p) => p.src)]);
  const withPhotos = photos.every(Boolean);
  const cols = ({ 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4", 5: "md:grid-cols-5" } as Record<number, string>)[steps.length] ?? "md:grid-cols-4";
  return (
    <section aria-labelledby="process-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="process-title" title={t.title} sub={t.sub} align="split">
          {inNav("process") ? <Link href={localePath(locale, paths.process)} className="v3-link">{t.more}</Link> : null}
        </SectionHead>
        <ol data-stagger className={`mt-12 grid gap-y-8 md:mt-16 md:gap-x-6 ${cols}`}>
          {steps.map((s, i) => {
            const p = photos[i];
            return (
              <li key={s.title} className={`grid gap-x-5 md:block ${withPhotos ? "grid-cols-[6.5rem_1fr] sm:grid-cols-[9rem_1fr]" : ""}`}>
                {withPhotos && p ? (
                  <div className="v3-shot aspect-[4/5] self-start" data-reveal>
                    <Image src={p.src} alt={p.alt[locale]} fill sizes="(min-width: 1280px) 280px, (min-width: 768px) 25vw, 144px" className="object-cover" style={{ objectPosition: p.focus ?? "center" }} />
                  </div>
                ) : null}
                <div>
                  <div className="flex items-end gap-4 md:mt-6">
                    <span className="v3-num-sm" aria-hidden="true">{i + 1}</span>
                    <span aria-hidden="true" className="grow-x mb-1.5 h-px flex-1 bg-line" />
                  </div>
                  <h3 className="type-h3 mt-3 md:mt-4">{s.title}</h3>
                  <p className="type-small mt-2 max-w-[34ch] text-muted">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
