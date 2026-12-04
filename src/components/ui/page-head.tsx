import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/content/media";
import type { Locale } from "@/i18n/config";
import { shapeOf } from "@/lib/photos";

type Crumb = { label: string; href?: string };

/**
 * Inner-page opening. Without a photo (Products, Projects, How we work, About, Contact): the
 * breadcrumb, the H1 and one sentence on white, then the page content starts right away
 * (blueprint §3-7). With a photo (category pages): two equal halves, the text left and the
 * category's best photo right, 4:3 when it is landscape and 4:5 when portrait, never stretched.
 */
export function PageHead({
  locale,
  crumbs,
  title,
  sub,
  photo,
  note,
  children,
}: {
  locale: Locale;
  crumbs: Crumb[];
  title: string;
  /** One sentence, or a few short paragraphs (About). */
  sub: string | string[];
  photo?: Photo;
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
  const text = (
    <>
      <h1 id="page-title" className="type-h1 max-w-[18ch]">{title}</h1>
      {(Array.isArray(sub) ? sub : [sub]).map((p, i) => (
        <p key={p} className={`type-lead max-w-[56ch] text-muted ${i ? "mt-3" : "mt-5"}`}>{p}</p>
      ))}
      {children ? <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div> : null}
    </>
  );

  if (!photo) {
    return (
      <section aria-labelledby="page-title" className="pt-4 pb-12 sm:pt-6 md:pb-16">
        <div className="page-x">
          {breadcrumb}
          <div className="mt-6 md:mt-10">{text}</div>
        </div>
      </section>
    );
  }

  const wide = shapeOf(photo.src) === "landscape";
  return (
    <section aria-labelledby="page-title" className="pt-4 pb-12 sm:pt-6 md:pb-16">
      <div className="page-x grid gap-x-6 gap-y-8 md:grid-cols-2 md:items-end">
        <div className="flex flex-col self-stretch">
          {breadcrumb}
          <div className="mt-6 md:mt-auto md:pt-10 md:pb-2">{text}</div>
        </div>
        <figure>
          <div className={`hero-frame tile ${wide ? "aspect-[4/3]" : "aspect-[4/5]"}`}>
            <Image src={photo.src} alt={photo.alt[locale]} fill preload sizes="(min-width: 1280px) 592px, (min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: photo.focus ?? "center" }} />
          </div>
          {note ? <figcaption className="type-caption mt-3 text-muted">{note}</figcaption> : null}
        </figure>
      </div>
    </section>
  );
}
