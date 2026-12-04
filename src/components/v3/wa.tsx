import { site } from "@/content/site";

const digits = (s: string) => s.replace(/\D/g, "");

/** True when WhatsApp and calls use the same number (the header then shows it once). */
export function waSameAsPhone() {
  return digits(site.contact.whatsapp) === digits(site.contact.phoneHref);
}

/**
 * The WhatsApp number as people read it, built from site.contact.whatsapp and grouped like
 * site.contact.phoneDisplay (e.g. "+355 67 671 7617"). Never hard-coded.
 */
export function waDisplay() {
  const wa = digits(site.contact.whatsapp);
  const shown = site.contact.phoneDisplay;
  const ph = digits(shown);
  if (ph === wa) return shown;
  if (ph.length === wa.length) {
    let i = 0;
    return shown.replace(/\d/g, () => wa[i++]);
  }
  const m = wa.match(/^355(\d{2})(\d{3})(\d+)$/);
  return m ? `+355 ${m[1]} ${m[2]} ${m[3]}` : `+${wa}`;
}

/** "Label +355 …" for aria-labels. */
export function waLabel(label: string) {
  return `${label} ${waDisplay()}`;
}

/**
 * A WhatsApp button's text: the label and the number. When the button is narrow the number drops
 * to its own line inside the button (no overflow, no truncation).
 */
export function WaText({ label }: { label: string }) {
  return (
    <span className="wa-text">
      <span>{label}</span>
      <span className="wa-num">{waDisplay()}</span>
    </span>
  );
}
