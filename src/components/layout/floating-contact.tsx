import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { waLabel } from "@/components/v3/wa";

/** Phones: two equal buttons always one tap away (blueprint §1). No chat bubble, no pop-up. */
export function FloatingContact({ dict }: { dict: Dictionary }) {
  return (
    <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 grid grid-cols-2 gap-2 rounded-[calc(var(--radius-btn)+6px)] border border-line bg-bg p-1.5 shadow-float md:hidden">
      <a href={site.contact.phoneHref} className="btn btn-line !min-h-12 text-[0.95rem]">
        <PhoneIcon className="size-5" />
        {dict.cta.callShort}
      </a>
      <a href={whatsappLink(dict.wa.general)} className="btn btn-primary !min-h-12 text-[0.95rem]" aria-label={waLabel(dict.cta.whatsappShort)}>
        <WhatsAppIcon className="size-5" />
        {dict.cta.whatsappShort}
      </a>
    </div>
  );
}
