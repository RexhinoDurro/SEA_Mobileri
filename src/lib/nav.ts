import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { config, type NavKey } from "@/content/config";
import { categories } from "@/content/categories";
import { localePath, paths } from "@/lib/routes";

/** Header and footer links, from config.nav. With a single category, "Products" opens that category. */
export function navLinks(locale: Locale, dict: Dictionary): { key: NavKey; href: string; label: string }[] {
  const single = categories.length === 1 ? categories[0] : null;
  return config.nav.map((key) => {
    if (key === "products" && single) return { key, href: localePath(locale, paths.product(single.slug)), label: single.title[locale] };
    return { key, href: localePath(locale, paths[key]), label: dict.nav[key] };
  });
}
