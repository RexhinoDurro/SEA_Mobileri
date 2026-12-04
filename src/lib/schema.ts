import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { absoluteUrl, site } from "@/content/site";

/** FurnitureStore facts for search engines. Only facts that appear on the page. */
export function businessSchema(locale: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    "@id": absoluteUrl("/#business"),
    name: site.name,
    ...(site.legalName !== site.name ? { alternateName: site.legalName } : {}),
    url: absoluteUrl(`/${locale}`),
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/og.jpg"),
    description: dict.meta.description,
    telephone: site.contact.phoneDisplay,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: [site.address.street, site.address.area].filter(Boolean).join(", "),
      addressLocality: site.address.city,
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.address.lat, longitude: site.address.lng },
    hasMap: site.google.mapsUrl,
    openingHoursSpecification: site.hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    sameAs: site.socials.map((s) => s.href),
    availableLanguage: ["sq", "en"],
  };
}
