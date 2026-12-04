import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { inNav } from "@/content/config";
import { localePath, paths } from "@/lib/routes";
import { SectionHead } from "@/components/ui/section-head";

/**
 * Home "Si punojmë", short (blueprint §2.4): the steps in one row on laptops, a vertical list on
 * phones. A real sequence, so numbered; the numbers are plain, in the text face.
 */
export function ProcessSteps({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.process;
  const steps = t.steps;
  if (!steps.length) return null;
  const cols = ({ 3: "md:grid-cols-3", 4: "md:grid-cols-4", 5: "md:grid-cols-5" } as Record<number, string>)[steps.length] ?? "md:grid-cols-4";
  const inset = ({ 3: "16.67%", 4: "12.5%", 5: "10%" } as Record<number, string>)[steps.length] ?? "12.5%";
  return (
    <section aria-labelledby="process-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="process-title" title={t.title} sub={t.sub} align="split">
          {inNav("process") ? <Link href={localePath(locale, paths.process)} className="text-link">{t.more}</Link> : null}
        </SectionHead>
        <ol data-stagger className={`relative mt-12 grid gap-y-8 md:mt-14 md:gap-x-6 ${cols}`}>
          <span aria-hidden="true" className="grow-x absolute top-5 hidden h-px bg-ink md:block" style={{ left: inset, right: inset }} />
          {steps.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[2.5rem_1fr] gap-x-4 md:block md:text-center">
              <span className="type-num grid size-10 place-items-center rounded-full border border-ink bg-bg font-medium md:mx-auto">{i + 1}</span>
              <div>
                <h3 className="type-h3 md:mt-5">{s.title}</h3>
                <p className="type-small mt-2 text-muted md:mx-auto md:max-w-[26ch]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
