import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { businessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { CategoryGrid } from "@/components/sections/category-grid";
import { RecentWork } from "@/components/sections/recent-work";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Why } from "@/components/sections/why";
import { Reviews } from "@/components/sections/reviews";
import { Visit } from "@/components/sections/visit";
import { ClosingCta } from "@/components/sections/closing-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, title: dict.meta.siteTitle, description: dict.meta.description, absoluteTitle: true });
}

/**
 * Home (blueprint §2): say what and where, show the categories and real work, how it works,
 * why, reviews, the showroom, then one closing action. Optional sections hide themselves
 * (config.sections, or empty data).
 */
export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <Hero locale={locale} dict={dict} />
      <Marquee locale={locale} dict={dict} />
      <CategoryGrid locale={locale} dict={dict} />
      <RecentWork locale={locale} dict={dict} />
      <ProcessSteps locale={locale} dict={dict} />
      <Why dict={dict} />
      <Reviews locale={locale} dict={dict} />
      <Visit locale={locale} dict={dict} />
      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}
