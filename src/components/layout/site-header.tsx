"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath } from "@/lib/routes";
import { addressLine, site, whatsappLink } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { LanguageSwitch } from "./language-switch";
import { WaText, waDisplay, waLabel, waSameAsPhone } from "@/components/v3/wa";

/**
 * Blueprint §1. Laptops: logo left, the page links centred (the current one carries the accent
 * bar and aria-current), the phone number as a text link and one WhatsApp button right. Phones:
 * logo and the menu button; calling and WhatsApp live in the fixed bottom bar.
 */
export function SiteHeader({ locale, dict, links }: { locale: Locale; dict: Dictionary; links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const home = localePath(locale);

  // A soft shadow once content moves under the header.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Focus moves into the menu, and back to the button when it closes.
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const button = menuButton.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      button?.focus();
    };
  }, [open]);

  return (
    <header data-scrolled={scrolled || undefined} className="site-header sticky top-0 z-40 border-b border-line bg-bg text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-[var(--radius-btn)] focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        {dict.nav.skip}
      </a>
      <div className="page-x grid h-[var(--header-h)] grid-cols-[1fr_auto] items-center gap-3 lg:grid-cols-[auto_1fr_auto] lg:gap-6">
        <Link href={home} className="inline-flex min-h-11 shrink-0 items-center justify-self-start" aria-label={`${site.name}, ${dict.nav.home}`}>
          <Logo className="h-8 w-auto sm:h-9 lg:h-8 xl:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden justify-self-center lg:block">
          <ul className="flex items-center text-[0.9375rem] font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  className="nav-link relative inline-flex h-[var(--header-h)] items-center px-2 whitespace-nowrap text-muted transition-colors duration-150 focus-visible:outline-offset-[-10px] hover:text-ink aria-[current=page]:text-ink xl:px-3"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-2 lg:gap-4">
          {waSameAsPhone() ? null : (
            <a href={site.contact.phoneHref} className="type-num hidden min-h-11 items-center text-[0.9375rem] font-medium whitespace-nowrap underline decoration-line underline-offset-4 hover:decoration-ink min-[1400px]:inline-flex">
              {site.contact.phoneDisplay}
            </a>
          )}
          <LanguageSwitch locale={locale} className="hidden lg:flex" />
          <a href={whatsappLink(dict.wa.general)} className="btn btn-primary hidden !min-h-11 !px-4 text-[0.9375rem] lg:inline-flex" aria-label={waLabel(dict.cta.whatsapp)}>
            <WhatsAppIcon className="size-4" />
            <span className="hidden xl:inline">{dict.cta.whatsappShort}</span>
            <span className="type-num">{waDisplay()}</span>
          </a>
          <button
            type="button"
            ref={menuButton}
            className="grid size-11 place-items-center rounded-[var(--radius-btn)] text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            <span className="sr-only">{open ? dict.nav.close : dict.nav.menu}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" ref={menuRef} className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-bg lg:hidden">
          <nav aria-label="Mobile" className="page-x flex flex-col py-4">
            {[{ href: home, label: dict.nav.home }, ...links].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={(l.href === home ? pathname === home : isCurrent(l.href)) ? "page" : undefined}
                className="type-h3 flex min-h-14 items-center border-b border-line text-ink aria-[current=page]:text-accent-ink"
              >
                {l.label}
              </Link>
            ))}
            <LanguageSwitch locale={locale} className="mt-6" />
            <div className="mt-8 grid gap-3 border-t border-ink pt-6">
              <a href={whatsappLink(dict.wa.general)} className="btn btn-primary">
                <WhatsAppIcon className="size-5" />
                <WaText label={dict.cta.whatsapp} />
              </a>
              <a href={site.contact.phoneHref} className="btn btn-line">
                <PhoneIcon className="size-5" />
                {dict.cta.call}
              </a>
              <p className="type-small mt-3 text-muted">
                {addressLine()}
                <br />
                {dict.contact.hoursValue}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
