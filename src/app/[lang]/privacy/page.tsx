import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.privacy, title: dict.privacy.title, description: dict.privacy.body[0] });
}

export default async function PrivacyPage() {
  const dict = await getDictionary(await getLocale());
  return (
    <section className="section-y">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="v3-mark col-span-12 lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:col-span-4 lg:self-start">
          <h1 className="type-h1">{dict.privacy.title}</h1>
        </div>
        <div className="col-span-12 border-t border-line lg:col-span-7 lg:col-start-6">
          {dict.privacy.body.map((p) => (
            <p key={p} className="type-lead border-b border-line py-6 text-muted">{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
