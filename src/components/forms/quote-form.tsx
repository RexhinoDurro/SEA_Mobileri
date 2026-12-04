"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { submitQuote, type QuoteState } from "@/app/actions";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { WaText, waDisplay } from "@/components/v3/wa";

const initial: QuoteState = { status: "idle" };
const PHONE = /^\+?[\d\s().-]{7,20}$/;
const MAX_BYTES = 10 * 1024 * 1024;

const input =
  "mt-2 block w-full rounded-[var(--radius-btn)] border border-[color-mix(in_srgb,var(--c-ink)_55%,var(--c-bg))] bg-bg px-4 py-3 text-base font-normal text-ink transition-colors duration-150 placeholder:text-[color-mix(in_srgb,var(--c-muted)_80%,var(--c-bg))] hover:border-ink focus:border-ink aria-[invalid=true]:border-danger";
const errorText = "mt-2 block text-[0.9375rem] font-normal text-danger";

type Choice = { value: string; label: string; slug?: string };
type Errors = { name?: boolean; phone?: boolean; needs?: boolean; files?: boolean };

/**
 * Quote / measuring request (blueprint §9). Visible labels, optional fields marked "(opsionale)",
 * errors on blur that clear as soon as the field is fixed. `?lloji=<slug>` in the URL pre-selects
 * a category. With a webhook the request is delivered by the server action; without one (the
 * demo) the same request opens in WhatsApp, written out (template W6).
 */
export function QuoteForm({ locale, dict, choices, source }: { locale: Locale; dict: Dictionary; choices: Choice[]; source: string }) {
  const t = dict.form;
  const [state, action, pending] = useActionState(submitQuote, initial);
  const [errors, setErrors] = useState<Errors>({});
  const [needs, setNeeds] = useState<string[]>([]);
  const [showMessage, setShowMessage] = useState(false);
  const [fileNames, setFileNames] = useState<string[]>([]);
  const handedOver = useRef(false);

  // Pre-select the category the visitor came from (?lloji=kuzhina). Read after load, so the page stays static.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("lloji");
    const hit = choices.find((c) => c.slug === slug);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL after hydration
    if (hit) setNeeds((n) => (n.includes(hit.value) ? n : [...n, hit.value]));
  }, [choices]);

  // Server errors (for example with JavaScript validation bypassed) show under the fields too.
  const shown: Errors = { ...errors, ...(state.status === "error" && state.reason === "invalid" ? state.errors : {}), ...(state.status === "error" && state.reason === "files" ? { files: true } : {}) };

  // Demo hand-over: open the chat once, right after the action answers (still inside the click's activation window).
  useEffect(() => {
    if (state.status === "whatsapp" && !handedOver.current) {
      handedOver.current = true;
      window.open(whatsappLink(summary(state, dict)), "_blank", "noopener");
    }
  }, [state, dict]);

  if (state.status === "success" || state.status === "whatsapp") {
    const name = state.values?.name ?? "";
    return (
      <div role="status" className="py-4">
        <p className="type-h3">{(state.status === "whatsapp" ? t.successReady : t.success).replace("{name}", name)}</p>
        <p className="mt-3 max-w-[46ch] text-muted">{state.status === "whatsapp" ? t.successWhatsapp : t.successUrgent}</p>
        <a href={whatsappLink(state.status === "whatsapp" ? summary(state, dict) : dict.wa.general)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
          <WhatsAppIcon className="size-5" />
          <WaText label={state.status === "whatsapp" ? t.openChat : dict.cta.whatsapp} />
        </a>
      </div>
    );
  }

  const v = state.values;
  const check = (name: keyof Errors, ok: boolean) => setErrors((e) => ({ ...e, [name]: !ok }));

  return (
    <form
      action={action}
      noValidate
      onSubmit={(e) => {
        const d = new FormData(e.currentTarget);
        const files = d.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
        const next: Errors = {
          name: String(d.get("name") ?? "").trim().length < 2,
          phone: !PHONE.test(String(d.get("phone") ?? "").trim()) || String(d.get("phone") ?? "").replace(/\D/g, "").length < 7,
          needs: needs.length === 0,
          files: files.length > 3 || files.reduce((n, f) => n + f.size, 0) > MAX_BYTES,
        };
        setErrors(next);
        if (Object.values(next).some(Boolean)) {
          e.preventDefault();
          const first = e.currentTarget.querySelector<HTMLElement>(next.name ? "[name=name]" : next.phone ? "[name=phone]" : next.needs ? "[name=need]" : "[name=files]");
          first?.focus();
        }
      }}
      className="grid gap-6"
    >
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="source" value={source} />
      <div aria-hidden="true" className="hidden">
        <label>
          Website <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block font-medium">
          {t.name}
          <input
            name="name"
            autoComplete="name"
            required
            defaultValue={v?.name}
            aria-invalid={shown.name || undefined}
            aria-describedby={shown.name ? "quote-name-error" : undefined}
            onBlur={(e) => check("name", e.currentTarget.value.trim().length >= 2)}
            onInput={(e) => errors.name && e.currentTarget.value.trim().length >= 2 && check("name", true)}
            className={input}
          />
          {shown.name ? <span id="quote-name-error" className={errorText}>{t.errorName}</span> : null}
        </label>
        <label className="block font-medium">
          {t.phone}
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            defaultValue={v?.phone ?? t.phonePrefix}
            aria-invalid={shown.phone || undefined}
            aria-describedby={shown.phone ? "quote-phone-error" : undefined}
            onBlur={(e) => {
              const val = e.currentTarget.value.trim();
              if (val && val !== t.phonePrefix.trim()) check("phone", PHONE.test(val) && val.replace(/\D/g, "").length >= 7);
            }}
            onInput={(e) => errors.phone && PHONE.test(e.currentTarget.value.trim()) && e.currentTarget.value.replace(/\D/g, "").length >= 7 && check("phone", true)}
            className={`${input} type-num`}
          />
          {shown.phone ? <span id="quote-phone-error" className={errorText}>{t.errorPhone}</span> : null}
        </label>
      </div>

      <fieldset aria-describedby={shown.needs ? "quote-needs-error" : undefined}>
        <legend className="font-medium">{t.need}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {choices.map((c) => {
            const on = needs.includes(c.value);
            return (
              <label key={c.value} className={`inline-flex min-h-11 items-center rounded-[var(--radius-btn)] border px-4 text-[0.9375rem] transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-ink ${on ? "border-accent bg-accent text-on-accent" : "border-[color-mix(in_srgb,var(--c-ink)_40%,var(--c-bg))] hover:border-ink"}`}>
                <input
                  type="checkbox"
                  name="need"
                  value={c.value}
                  checked={on}
                  onChange={(e) => {
                    const next = e.currentTarget.checked ? [...needs, c.value] : needs.filter((x) => x !== c.value);
                    setNeeds(next);
                    if (next.length) setErrors((er) => ({ ...er, needs: false }));
                  }}
                  className="sr-only"
                />
                {c.label}
              </label>
            );
          })}
        </div>
        {shown.needs ? <span id="quote-needs-error" className={errorText}>{t.errorNeed}</span> : null}
      </fieldset>

      <label className="block font-medium">
        {t.size} <span className="font-normal text-muted">({t.optional})</span>
        <textarea name="size" rows={2} defaultValue={v?.size} placeholder={t.sizeHint} className={`${input} resize-y`} />
      </label>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block font-medium">
          {t.city} <span className="font-normal text-muted">({t.optional})</span>
          <input name="city" autoComplete="address-level2" defaultValue={v?.city} placeholder={t.cityHint} className={input} />
        </label>
        <div>
          <label htmlFor="quote-when" className="block font-medium">
            {t.when} <span className="font-normal text-muted">({t.optional})</span>
          </label>
          <select id="quote-when" name="when" defaultValue={v?.when ?? ""} className={input}>
            <option value="">–</option>
            {t.whenOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <p id="quote-files-label" className="font-medium">
          {t.files} <span className="font-normal text-muted">({t.optional})</span>
        </p>
        {/* A styled control in the page's language; the native input stays for the keyboard and the form. */}
        <label className="mt-2 flex min-h-12 cursor-pointer flex-wrap items-center gap-x-4 gap-y-2 rounded-[var(--radius-btn)] border border-dashed border-[color-mix(in_srgb,var(--c-ink)_45%,var(--c-bg))] px-4 py-2.5 transition-colors duration-150 hover:border-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-ink">
          <input
            name="files"
            type="file"
            multiple
            accept="image/jpeg,image/png,image/heic,image/heif,image/webp,application/pdf,.heic,.heif"
            aria-labelledby="quote-files-label"
            aria-invalid={shown.files || undefined}
            aria-describedby={shown.files ? "quote-files-error" : "quote-files-hint"}
            onChange={(e) => {
              const fs = Array.from(e.currentTarget.files ?? []);
              setFileNames(fs.map((f) => f.name));
              check("files", fs.length <= 3 && fs.reduce((n, f) => n + f.size, 0) <= MAX_BYTES);
            }}
            className="sr-only"
          />
          <span className="btn btn-line !min-h-10 !px-4 text-[0.9375rem]">{t.filesButton}</span>
          <span className="type-small min-w-0 text-muted [overflow-wrap:anywhere]">{fileNames.length ? fileNames.join(", ") : t.filesNone}</span>
        </label>
        <span id="quote-files-hint" className="type-small mt-2 block text-muted">{t.filesHint}</span>
        {shown.files ? <span id="quote-files-error" className={errorText}>{t.errorFiles}</span> : null}
      </div>

      <fieldset>
        <legend className="font-medium">{t.contactBy}</legend>
        <div className="mt-2 flex flex-wrap gap-x-6">
          {t.contactOptions.map((o, i) => (
            <label key={o} className="inline-flex min-h-11 items-center gap-2.5">
              <input type="radio" name="contactBy" value={o} defaultChecked={v?.contactBy ? v.contactBy === o : i === 0} className="size-4 accent-[var(--c-accent)]" />
              {o}
            </label>
          ))}
        </div>
      </fieldset>

      {showMessage || v?.message ? (
        <label className="block font-medium">
          {t.message} <span className="font-normal text-muted">({t.optional})</span>
          <textarea name="message" rows={3} defaultValue={v?.message} autoFocus={!v?.message} className={`${input} resize-y`} />
        </label>
      ) : (
        <button type="button" onClick={() => setShowMessage(true)} className="text-link inline-flex min-h-11 items-center self-start">
          {t.addMessage}
        </button>
      )}

      {state.status === "error" && state.reason === "failed" ? (
        <p role="alert" className="font-medium text-danger">
          {t.errorFailed}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
          {pending ? t.sending : t.submit}
        </button>
        <a href={whatsappLink(dict.wa.general)} className="text-link inline-flex min-h-11 items-center gap-2">
          <WhatsAppIcon className="size-4" />
          <span>{t.orWhatsapp} <span className="type-num whitespace-nowrap">{waDisplay()}</span></span>
        </a>
      </div>
      <p className="type-small -mt-2 text-muted">
        {t.privacy}{" "}
        <Link href={`/${locale}/privacy`} className="underline underline-offset-4 hover:text-ink">{t.privacyLink}</Link>
      </p>
    </form>
  );
}

/** The request written out from the server's echo of the fields (used on the success panel). */
function summary(state: QuoteState, dict: Dictionary) {
  const v = state.values;
  const w = dict.wa.form;
  if (!v) return dict.wa.general;
  return [
    w.intro.replace("{name}", v.name),
    v.needs.length ? `${w.categories}: ${v.needs.join(", ")}` : "",
    v.size ? `${w.size}: ${v.size}` : "",
    v.city ? `${w.city}: ${v.city}` : "",
    v.when ? `${w.when}: ${v.when}` : "",
    v.contactBy ? `${w.contact}: ${v.contactBy}` : "",
    v.message ? `${w.message}: ${v.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}
