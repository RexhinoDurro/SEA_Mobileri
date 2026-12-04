import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { localePath, paths } from "@/lib/routes";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Closes every page except Contact (blueprint §2.8): white, between two rules, one line and two
 * actions: WhatsApp with the page's message, and the form on the Contact page.
 */
export function ClosingCta({ locale, dict, message, title, sub }: { locale: Locale; dict: Dictionary; message?: string; title?: string; sub?: string }) {
  const t = dict.closing;
  return (
    <section aria-labelledby="closing-title" className="border-t border-line">
      <div className="page-x section-y">
        <div className="mx-auto max-w-[46rem] border-y border-ink py-12 text-center md:py-16">
          <h2 id="closing-title" className="type-h2 mx-auto max-w-[24ch]">{title ?? t.title}</h2>
          <p className="type-lead mx-auto mt-4 max-w-[48ch] text-muted">{sub ?? t.sub}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsappLink(message ?? dict.wa.general)} className="btn btn-primary">
              <WhatsAppIcon className="size-5" />
              {dict.cta.whatsapp}
            </a>
            <Link href={`${localePath(locale, paths.contact)}#oferta`} className="btn btn-line">{dict.cta.form}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
