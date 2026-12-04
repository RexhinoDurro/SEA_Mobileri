import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getCategory } from "@/content/categories";
import { projectsFor, type Project } from "@/content/projects";
import { whatsappLink } from "@/content/site";
import { sizeOf } from "@/lib/photos";
import { fill } from "@/lib/text";
import type { Slide, Tile } from "@/components/ui/photo-grid";

function slide(src: string, alt: string): Slide {
  const s = sizeOf(src) ?? { w: 1200, h: 1500 };
  return { src, alt, w: s.w, h: s.h };
}

/** "Kuzhinë, Kombinat": the category in the singular and the place, when the post names it. */
export function projectTitle(p: Project, locale: Locale) {
  const item = getCategory(p.category)?.item[locale] ?? p.category;
  return p.area ? `${item}, ${p.area[locale]}` : item;
}

/** One tile per project; the lightbox steps through that project's photos (blueprint §5.3). */
export function projectTiles(list: Project[], locale: Locale, dict: Dictionary): (Tile & { category: string })[] {
  const t = dict.projects;
  return list.map((p) => {
    const title = projectTitle(p, locale);
    const meta = [p.date?.[locale], p.render ? t.render : null].filter(Boolean).join(" · ");
    const links: Tile["links"] = [];
    if (p.href && p.source) links.push({ href: p.href, label: t.post[p.source] });
    links.push({ href: whatsappLink(fill(dict.wa.project, { title })), label: t.similar, whatsapp: true });
    return {
      key: p.photos[0],
      category: p.category,
      cover: p.photos[0],
      focus: p.focus,
      title,
      meta: meta || undefined,
      slides: p.photos.map((src, i) => slide(src, p.alt[i]?.[locale] ?? title)),
      links,
      badge: p.render ? t.render : undefined,
    };
  });
}

/** Every photo of a category (its projects, then its own gallery) as one flat set (blueprint §4.2). */
export function categoryTiles(slug: string, locale: Locale, dict: Dictionary): { tiles: Tile[]; slides: Slide[] } {
  const c = getCategory(slug);
  const items: { src: string; alt: string; focus?: string; project?: Project }[] = [
    // Each project's cover first, then their second photos, and so on: views of one room never sit side by side.
    ...projectsFor(slug)
      .flatMap((p) => p.photos.map((src, i) => ({ i, src, alt: p.alt[i]?.[locale] ?? projectTitle(p, locale), focus: i === 0 ? p.focus : undefined, project: p })))
      .sort((a, b) => a.i - b.i),
    ...(c?.gallery ?? []).map((g) => ({ src: g.src, alt: g.alt[locale], focus: g.focus })),
  ];
  // The same file can sit in a project and in the gallery: show it once.
  const seen = new Set<string>();
  const unique = items.filter((it) => (seen.has(it.src) ? false : (seen.add(it.src), true)));
  const slides = unique.map((it) => slide(it.src, it.alt));
  const tiles = unique.map((it, i) => ({
    key: it.src,
    cover: it.src,
    focus: it.focus,
    meta: it.project?.render ? dict.projects.render : undefined,
    slides: [],
    start: i,
    links: it.project?.href && it.project.source ? [{ href: it.project.href, label: dict.projects.post[it.project.source] }] : undefined,
  }));
  return { tiles, slides };
}
