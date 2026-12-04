import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { capStyle, extra, type PoolPhoto } from "@/components/v3/kit";

/**
 * The one full-width photo moment of a long page (design v3): the store's own line, large and
 * centred on the white page, then the store's widest work photo across the screen with nothing on
 * it (never wider or taller than the file). The line: dictionary `v3.moment` when a store has it,
 * else `footer.lead`.
 */
export function PhotoBand({ locale, dict, photo, line, link }: { locale: Locale; dict: Dictionary; photo: PoolPhoto | null; line?: string; link?: { href: string; label: string } }) {
  if (!photo) return null;
  const text = line ?? extra(dict).moment ?? dict.footer.lead;
  return (
    <section aria-label={text} className="pt-4 md:pt-8">
      <div className="page-x pb-10 text-center md:pb-14">
        <p className="v3-band-line mx-auto max-w-[24ch]">{text}</p>
        {link ? (
          <Link href={link.href} className="v3-link mt-6 inline-block">
            {link.label}
          </Link>
        ) : null}
      </div>
      <div className="v3-band" style={capStyle(photo)} data-reveal>
        <Image src={photo.src} alt={photo.alt[locale]} fill sizes={`min(100vw, ${photo.w}px)`} className="object-cover" style={{ objectPosition: photo.focus ?? "center" }} />
      </div>
    </section>
  );
}
