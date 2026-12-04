import { MotionRoot } from "@/components/motion/motion-root";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import "../v3.css";
import { hasLocale, locales, localeTags } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingContact } from "@/components/layout/floating-contact";
import { navLinks } from "@/lib/nav";

/**
 * Archivo variable (weight 100–900, width 62–125), self-hosted. The Latin file covers ë and ç.
 * SIL OFL 1.1. Headings can use a wider cut through --heading-stretch in globals.css.
 */
const archivo = localFont({
  src: "../fonts/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.siteTitle, template: dict.meta.titleTemplate },
    description: dict.meta.description,
    applicationName: site.name,
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  // The ink colour from globals.css (--c-ink): the near-black of the logo wordmark.
  themeColor: "#1c1719",
  colorScheme: "light",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const links = navLinks(lang, dict);

  return (
    <html lang={localeTags[lang].html} className={archivo.variable}>
      <body className="min-h-dvh">
        <SiteHeader locale={lang} dict={dict} links={links} />
        <MotionRoot />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter locale={lang} dict={dict} links={links} />
        <FloatingContact dict={dict} />
      </body>
    </html>
  );
}
