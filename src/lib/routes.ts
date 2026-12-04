import type { Locale } from "@/i18n/config";

export const paths = {
  home: "",
  products: "/products",
  product: (slug: string) => `/products/${slug}`,
  projects: "/projects",
  process: "/how-we-work",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
} as const;

/** Prefix a path with the locale: localePath("sq", "/contact") -> "/sq/contact". */
export function localePath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}

/** Swap the locale segment of an existing pathname. */
export function switchLocalePath(pathname: string, locale: Locale) {
  const parts = pathname.split("/");
  parts[1] = locale;
  return parts.join("/") || `/${locale}`;
}
