import { localeTags, type Locale } from "@/i18n/config";
import { whatsappLink } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { FaqList } from "@/components/ui/faq-list";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Questions with known answers only (blueprint §4.5, §6.5): the title and a way to ask anything
 * else held on the left, the questions as a hairline list on the right. Fewer than three: hidden.
 */
export function Faq({ locale, id = "faq-title", title, items, whatsapp }: { locale: Locale; id?: string; title: string; items: { q: string; a: string }[]; whatsapp?: { label: string; text: string } }) {
  if (items.length < 3) return null;
  return (
    <section aria-labelledby={id} className="section-y border-t border-line">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: localeTags[locale].html,
          mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
        }}
      />
      <div className="page-x grid gap-x-6 gap-y-8 md:grid-cols-2">
        <div className="md:sticky md:top-[calc(var(--header-h)+40px)] md:self-start">
          <h2 id={id} className="type-h2 max-w-[16ch]">{title}</h2>
          {whatsapp ? (
            <a href={whatsappLink(whatsapp.text)} className="btn btn-line mt-8">
              <WhatsAppIcon className="size-5" />
              {whatsapp.label}
            </a>
          ) : null}
        </div>
        <FaqList items={items} />
      </div>
    </section>
  );
}
