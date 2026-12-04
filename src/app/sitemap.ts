import type { MetadataRoute } from "next";
import { locales, localeTags } from "@/i18n/config";
import { paths } from "@/lib/routes";
import { inNav } from "@/content/config";
import { categories } from "@/content/categories";
import { absoluteUrl } from "@/content/site";

/** Every page that exists for this store: pages in config.nav plus one per category. */
const pages: { path: string; priority: number }[] = [
  { path: paths.home, priority: 1 },
  ...(categories.length > 1 ? [{ path: paths.products, priority: 0.9 }] : []),
  ...categories.map((c) => ({ path: paths.product(c.slug), priority: 0.8 })),
  ...(inNav("projects") ? [{ path: paths.projects, priority: 0.7 }] : []),
  ...(inNav("process") ? [{ path: paths.process, priority: 0.6 }] : []),
  ...(inNav("about") ? [{ path: paths.about, priority: 0.6 }] : []),
  { path: paths.contact, priority: 0.8 },
  { path: paths.privacy, priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: absoluteUrl(`/${locale}${path}`),
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((code) => [localeTags[code].html, absoluteUrl(`/${code}${path}`)])),
      },
    })),
  );
}
