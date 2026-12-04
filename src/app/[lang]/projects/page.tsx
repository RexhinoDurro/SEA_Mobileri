import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { gridShape, tileRatio } from "@/lib/photos";
import { projectTiles } from "@/lib/tiles";
import { inNav } from "@/content/config";
import { categories } from "@/content/categories";
import { projects } from "@/content/projects";
import { isStock } from "@/content/media";
import { PageHead } from "@/components/ui/page-head";
import { ProjectBrowser } from "@/components/sections/project-browser";
import { ClosingCta } from "@/components/sections/closing-cta";
import { closingPhoto } from "@/components/v3/kit";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.projects, title: dict.meta.pageTitles.projects, description: dict.heroes.projects.sub });
}

/**
 * Projects (blueprint §5): one tile per project, captions under the photos, the lightbox with all
 * photos of the project, and text filter chips when at least two categories have three projects.
 */
export default async function ProjectsPage() {
  if (!inNav("projects")) notFound();
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.projects;
  const counts = categories.map((c) => ({ slug: c.slug, label: c.title[locale], count: projects.filter((p) => p.category === c.slug).length })).filter((c) => c.count > 0);
  const chips = counts.filter((c) => c.count >= 3).length >= 2 ? counts : [];
  return (
    <>
      <PageHead locale={locale} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.projects }]} title={dict.heroes.projects.title} sub={dict.heroes.projects.sub} />
      <section aria-label={dict.heroes.projects.title} className="pb-16 md:pb-24">
        <div className="page-x">
          <ProjectBrowser
            tiles={projectTiles(projects, locale, dict)}
            chips={chips}
            ratio={tileRatio[gridShape(projects.map((p) => p.photos[0]))]}
            labels={dict.viewer}
            filterLabel={t.filter}
            allLabel={t.all}
          />
          {projects.some((p) => p.photos.some(isStock)) ? <p className="type-caption mt-10 text-center text-muted">{t.stockNote}</p> : null}
        </div>
      </section>
      <ClosingCta locale={locale} dict={dict} message={dict.wa.general} photo={closingPhoto([], 3)} />
    </>
  );
}
