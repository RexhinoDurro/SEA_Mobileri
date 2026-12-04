import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/content/media";
import type { Locale } from "@/i18n/config";
import { asPool, capStyle, orient } from "@/components/v3/kit";

type Crumb = { label: string; href?: string };

/**
 * Inner-page opening (design v3). Without a photo (Products, Projects, How we work): the
 * breadcrumb, then a large title with the sentence and actions on its baseline; the page's photos
 * follow right away. With a photo (category, About, Contact): text left, the photo large on the
 * right (edge to edge on phones), two smaller photos under the text on laptops when given. Every
 * frame is capped at the file's size.
 */
export function PageHead({
  locale,
  crumbs,
  title,
  sub,
  photo,
  smalls,
  note,
  children,
}: {
  locale: Locale;
  crumbs: Crumb[];
  title: string;
  /** One sentence, or a few short paragraphs (About). */
  sub: string | string[];
  photo?: Photo;
  /** Two smaller photos beside the text on laptops (design v3); fewer than two are not shown. */
  smalls?: Photo[];
  /** Small caption under the photo (e.g. "illustrative"). */
  note?: string;
  /** Actions under the sentence. */
  children?: ReactNode;
}) {
  const breadcrumb = (
    <nav aria-label="Breadcrumb" className="type-small text-muted">
      <ol className="flex flex-wrap items-center gap-x-1.5">
        {crumbs.map((c, i) => (
          <li key={c.label} className="flex items-center gap-x-1.5">
            {i > 0 ? <span aria-hidden="true" className="text-line">/</span> : null}
            {c.href ? (
              <Link href={c.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">{c.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
  const actions = children ? <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div> : null;
  const paras = (Array.isArray(sub) ? sub : [sub]).map((p, i) => (
    <p key={p} className={`type-lead max-w-[54ch] text-muted ${i ? "mt-3" : ""}`}>{p}</p>
  ));

  if (!photo) {
    // Editorial head: the large title left, the sentence and actions right, on one baseline.
    return (
      <section aria-labelledby="page-title" className="pt-4 pb-12 sm:pt-6 md:pb-16">
        <div className="page-x">
          {breadcrumb}
          <div className="mt-8 grid gap-x-6 gap-y-6 md:mt-14 lg:grid-cols-12 lg:items-end">
            <h1 id="page-title" className="type-h1 v3-enter max-w-[16ch] lg:col-span-7">{title}</h1>
            <div className="v3-enter-2 lg:col-span-5 lg:pb-1.5">
              {paras}
              {actions}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const main = asPool(photo);
  const extra = (smalls ?? []).map(asPool).filter((p): p is NonNullable<typeof p> => !!p && p.src !== photo.src).slice(0, 2);
  const two = extra.length === 2;
  const tall = main ? orient(main) !== "landscape" : true;
  return (
    <section aria-labelledby="page-title" className="pt-4 pb-14 sm:pt-6 md:pb-20">
      <div className="page-x grid gap-x-6 gap-y-8 md:grid-cols-12">
        <div className="flex flex-col md:col-span-6 lg:col-span-5">
          {breadcrumb}
          <div className={two ? "mt-6 md:mt-10" : "mt-6 md:mt-auto md:pt-10"}>
            <h1 id="page-title" className="type-h1 v3-enter max-w-[14ch]">{title}</h1>
            <div className="v3-enter-2 mt-6">
              {paras}
              {actions}
            </div>
          </div>
          {two ? (
            <div className="wall-in mt-auto hidden grid-cols-2 gap-6 pt-12 lg:grid">
              {extra.map((p) => (
                <div key={p.src} className="v3-shot aspect-[4/5]">
                  <Image src={p.src} alt={p.alt[locale]} fill sizes="(min-width: 1280px) 230px, 20vw" className="object-cover" style={{ objectPosition: p.focus ?? "center" }} />
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <figure className="-mx-5 md:col-span-6 md:mx-0 lg:col-span-7">
          <div className={`hero-frame v3-shot v3-cap rounded-none md:h-full md:min-h-[min(480px,var(--ph))] md:rounded-[var(--radius-media)] md:aspect-auto ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`} style={main ? capStyle(main) : undefined}>
            <Image src={photo.src} alt={photo.alt[locale]} fill preload sizes="(min-width: 1280px) 680px, (min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: photo.focus ?? "center" }} />
          </div>
          {note ? <figcaption className="type-caption mt-3 px-5 text-muted md:px-0">{note}</figcaption> : null}
        </figure>
      </div>
    </section>
  );
}
