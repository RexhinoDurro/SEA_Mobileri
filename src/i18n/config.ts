export const locales = ["sq", "en"] as const;

export type Locale = (typeof locales)[number];

/** Albanian is the main language; English is the second option. */
export const defaultLocale: Locale = "sq";

export const localeLabels: Record<Locale, { short: string; name: string }> = {
  sq: { short: "SQ", name: "Shqip" },
  en: { short: "EN", name: "English" },
};

/** Used for <html lang>, Open Graph locale and hreflang. */
export const localeTags: Record<Locale, { html: string; og: string }> = {
  sq: { html: "sq", og: "sq_AL" },
  en: { html: "en", og: "en_US" },
};

export const LOCALE_COOKIE = "NEXT_LOCALE";

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
