import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { config, inNav } from "@/content/config";
import { projects } from "@/content/projects";
import { isStock } from "@/content/media";
import { localePath, paths } from "@/lib/routes";
import { gridShape, tileRatio } from "@/lib/photos";
import { projectTiles } from "@/lib/tiles";
import { SectionHead } from "@/components/ui/section-head";
import { PhotoGrid } from "@/components/ui/photo-grid";

/**
 * Home "Punime të fundit" (blueprint §2.3, design v3): the first 6 projects as a bento (one large
 * tile), caption on the photo, a link to all projects, the lightbox on click.
 */
export function RecentWork({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.projects;
  const list = projects.slice(0, config.homeProjects);
  if (!list.length) return null;
  const tiles = projectTiles(list, locale, dict);
  return (
    <section aria-labelledby="work-title" className="pb-16 md:pb-24 lg:pb-28">
      <div className="page-x">
        <SectionHead id="work-title" title={t.title} sub={t.sub} align="split">
          {inNav("projects") ? <Link href={localePath(locale, paths.projects)} className="v3-link">{t.more}</Link> : null}
        </SectionHead>
        <PhotoGrid tiles={tiles} ratio={tileRatio[gridShape(list.map((p) => p.photos[0]))]} labels={dict.viewer} className="mt-10 md:mt-14" />
        {list.some((p) => isStock(p.photos[0])) ? <p className="type-caption mt-8 text-center text-muted">{t.stockNote}</p> : null}
      </div>
    </section>
  );
}
