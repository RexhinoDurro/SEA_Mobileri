import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/routes";

export default async function NotFound() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return (
    <section className="section-y">
      <div className="page-x">
        <h1 className="type-h1 max-w-[14ch]">{dict.notFound.title}</h1>
        <p className="type-lead mt-6 text-muted">{dict.notFound.text}</p>
        <Link href={localePath(locale)} className="btn btn-dark mt-8">{dict.notFound.back}</Link>
      </div>
    </section>
  );
}
