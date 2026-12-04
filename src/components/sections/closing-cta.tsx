import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { localePath, paths } from "@/lib/routes";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { capStyle, closingPhoto, type PoolPhoto } from "@/components/v3/kit";
import { WaText } from "@/components/v3/wa";

/**
 * Closes every page except Contact (design v3): a large photo of the store's work with the text and
 * buttons on the white page beside it (laptops: two columns; phones: under the photo), with
 * WhatsApp (the page's message), a call and the form. `photo`
 * chooses the photo (null: the white block between two rules); left out, the best photo that
 * fits the block is used.
 */
export function ClosingCta({ locale, dict, message, title, sub, photo }: { locale: Locale; dict: Dictionary; message?: string; title?: string; sub?: string; photo?: PoolPhoto | null }) {
  const t = dict.closing;
  const p = photo === undefined ? closingPhoto() : photo;
  const formHref = `${localePath(locale, paths.contact)}#oferta`;

  if (!p) {
    return (
      <section aria-labelledby="closing-title" className="border-t border-line">
        <div className="page-x section-y">
          <div className="v3-mark v3-mark-center mx-auto max-w-[46rem] border-y border-ink py-12 text-center md:py-16">
            <h2 id="closing-title" className="type-h2 mx-auto max-w-[24ch]">{title ?? t.title}</h2>
            <p className="type-lead mx-auto mt-4 max-w-[48ch] text-muted">{sub ?? t.sub}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={whatsappLink(message ?? dict.wa.general)} className="btn btn-primary">
                <WhatsAppIcon className="size-5" />
                <WaText label={dict.cta.whatsapp} />
              </a>
              <Link href={formHref} className="btn btn-line">{dict.cta.form}</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="closing-title" className="pt-4 pb-16 md:pb-24 lg:pb-28">
      <div className="page-x grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="v3-shot v3-cap aspect-[4/3] w-full md:order-2 md:aspect-[6/5] lg:col-span-7" style={capStyle(p)} data-reveal>
          <Image src={p.src} alt={p.alt[locale]} fill sizes="(min-width: 1280px) 690px, (min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: p.focus ?? "center" }} />
        </div>
        <div className="v3-mark max-w-[34rem] md:order-1 lg:col-span-5 lg:pr-6">
          <h2 id="closing-title" className="type-h2">{title ?? t.title}</h2>
          <p className="type-lead mt-4 text-muted">{sub ?? t.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={whatsappLink(message ?? dict.wa.general)} className="btn btn-primary">
              <WhatsAppIcon className="size-5" />
              <WaText label={dict.cta.whatsapp} />
            </a>
            <a href={site.contact.phoneHref} className="btn btn-line">
              <PhoneIcon className="size-5" />
              {dict.cta.callShort}
            </a>
          </div>
          <p className="mt-6">
            <Link href={formHref} className="v3-link">{dict.cta.form}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
