import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { config } from "@/content/config";
import { categories } from "@/content/categories";
import { addressLine, site, whatsappLink } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { LanguageSwitch } from "./language-switch";
import { waDisplay } from "@/components/v3/wa";

const link = "inline-flex min-h-11 items-center text-muted transition-colors duration-150 hover:text-ink lg:min-h-9";

/**
 * Blueprint §2.9: logo and one line, then four equal columns (products, pages, showroom,
 * contact with the socials as text links), then the legal row with privacy and the language switch.
 */
export function SiteFooter({ locale, dict, links }: { locale: Locale; dict: Dictionary; links: { href: string; label: string }[] }) {
  const year = new Date().getFullYear();
  const f = dict.footer;
  return (
    <footer className="border-t border-ink">
      <div className="page-x grid gap-x-6 gap-y-6 pt-14 pb-10 md:grid-cols-2 md:items-end md:pt-16">
        <div>
          <Logo className="h-9 w-auto" />
          <p className="mt-5 max-w-[40ch] text-muted">{f.lead}</p>
        </div>
      </div>

      <div className="page-x">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line py-10 lg:grid-cols-4">
          {categories.length > 1 ? (
            <div>
              <h2 className="type-small font-semibold">{f.products}</h2>
              <ul className="mt-2">
                {categories.map((c) => (
                  <li key={c.slug}><Link href={localePath(locale, paths.product(c.slug))} className={link}>{c.title[locale]}</Link></li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <h2 className="type-small font-semibold">{dict.nav.pages}</h2>
            <ul className="mt-2">
              <li><Link href={localePath(locale)} className={link}>{dict.nav.home}</Link></li>
              {links.map((p) => (
                <li key={p.href}><Link href={p.href} className={link}>{p.label}</Link></li>
              ))}
            </ul>
          </div>
          {config.sections.showroom ? (
            <div>
              <h2 className="type-small font-semibold">{f.visit}</h2>
              <address className="mt-2 text-muted not-italic">
                <a href={site.google.mapsUrl} className={link}>{addressLine()}</a>
                <p className="mt-2">{dict.contact.hoursValue}</p>
              </address>
            </div>
          ) : null}
          <div>
            <h2 className="type-small font-semibold">{f.contact}</h2>
            <ul className="mt-2">
              <li><a href={site.contact.phoneHref} className={`${link} type-num`}>{site.contact.phoneDisplay}</a></li>
              <li><a href={whatsappLink(dict.wa.general)} className={link}><span>WhatsApp <span className="type-num whitespace-nowrap">{waDisplay()}</span></span></a></li>
              {site.contact.email ? <li><a href={`mailto:${site.contact.email}`} className={link}>{site.contact.email}</a></li> : null}
              {site.socials.map((s) => (
                <li key={s.id}><a href={s.href} className={link}>{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="page-x type-small flex flex-col gap-x-6 gap-y-2 py-5 text-muted lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {site.name}. {f.rights}
            {site.registration ? ` NIPT ${site.registration}` : ""}
          </p>
          <p className="lg:text-center">{f.note}</p>
          <div className="flex items-center gap-4">
            <Link href={localePath(locale, paths.privacy)} className={link}>{f.privacy}</Link>
            <LanguageSwitch locale={locale} />
          </div>
        </div>
      </div>
    </footer>
  );
}
