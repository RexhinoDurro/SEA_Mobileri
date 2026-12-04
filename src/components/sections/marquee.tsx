import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { config } from "@/content/config";
import { marquee } from "@/content/marquee";
import { MarqueeToggle } from "./marquee-toggle";

function Row({ locale, hidden = false }: { locale: Locale; hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[...marquee, ...marquee].map((b, i) => (
        <li key={`${b.name}-${i}`} className="flex shrink-0 items-baseline gap-3 px-7 md:px-10">
          {b.logo ? (
            <Image src={b.logo} alt={hidden ? "" : b.name} width={160} height={40} className="h-8 w-auto md:h-10" />
          ) : (
            <span className="text-[clamp(1.375rem,1.1rem+1vw,2rem)] leading-none font-semibold tracking-[-0.015em] whitespace-nowrap">{b.name}</span>
          )}
          {b.note ? <span className="type-small whitespace-nowrap text-muted">{b.note[locale]}</span> : null}
        </li>
      ))}
    </ul>
  );
}

/**
 * Optional strip of brands or materials the store works with (config.sections.marquee, off by
 * default). Pauses on hover, focus or the pause button (WCAG 2.2.2); static for reduced motion.
 */
export function Marquee({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  if (!config.sections.marquee || !marquee.length) return null;
  return (
    <section aria-label={dict.strip.label} className="marquee relative overflow-hidden border-y border-line py-7 md:py-9">
      <div className="marquee-track flex w-max">
        <Row locale={locale} />
        <Row locale={locale} hidden />
      </div>
      <MarqueeToggle pauseLabel={dict.nav.pauseStrip} playLabel={dict.nav.playStrip} />
    </section>
  );
}
