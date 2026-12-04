"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, locales, localeLabels, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/lib/routes";

export function LanguageSwitch({ locale, className = "" }: { locale: Locale; className?: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  return (
    <div className={`flex items-center gap-1 text-sm font-semibold ${className}`}>
      {locales.map((code) => (
        <Link
          key={code}
          href={switchLocalePath(pathname, code)}
          hrefLang={code}
          lang={code}
          aria-current={code === locale ? "true" : undefined}
          title={localeLabels[code].name}
          onClick={() => {
            document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
          }}
          className={`inline-flex min-h-9 items-center rounded-[var(--radius-btn)] px-2.5 transition-colors ${
            code === locale ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"
          }`}
        >
          {localeLabels[code].short}
        </Link>
      ))}
    </div>
  );
}
