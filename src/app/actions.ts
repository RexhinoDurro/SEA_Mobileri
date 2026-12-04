"use server";

export type QuoteValues = {
  name: string;
  phone: string;
  needs: string[];
  size: string;
  city: string;
  when: string;
  contactBy: string;
  message: string;
};

export type QuoteState = {
  status: "idle" | "success" | "whatsapp" | "error";
  reason?: "invalid" | "files" | "failed";
  errors?: { name?: boolean; phone?: boolean; needs?: boolean };
  values?: QuoteValues;
};

const PHONE = /^\+?[\d\s().-]{7,20}$/;
const MAX_FILES = 3;
const MAX_BYTES = 10 * 1024 * 1024;
const FILE_TYPES = /^(image\/(jpeg|png|heic|heif|webp)|application\/pdf)$/;

function field(formData: FormData, name: string, max: number) {
  return String(formData.get(name) ?? "")
    .trim()
    .slice(0, max);
}

/**
 * Receives quote and measuring requests (blueprint §9). Delivery goes to LEAD_WEBHOOK_URL (Make,
 * Zapier, n8n, a Telegram bot, a CRM...) as multipart/form-data: the fields, plus the attached
 * files. Without a webhook (the demo), it answers "whatsapp": the form then opens WhatsApp with
 * the request written out, so nothing the visitor typed is lost.
 */
export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Honeypot: real people never fill this field.
  if (field(formData, "company_website", 200)) return { status: "success" };

  const values: QuoteValues = {
    name: field(formData, "name", 120),
    phone: field(formData, "phone", 40),
    needs: formData.getAll("need").map((v) => String(v).slice(0, 80)).slice(0, 12),
    size: field(formData, "size", 600),
    city: field(formData, "city", 120),
    when: field(formData, "when", 80),
    contactBy: field(formData, "contactBy", 40),
    message: field(formData, "message", 2000),
  };

  const errors: QuoteState["errors"] = {};
  if (values.name.length < 2) errors.name = true;
  if (!PHONE.test(values.phone) || values.phone.replace(/\D/g, "").length < 7) errors.phone = true;
  if (!values.needs.length) errors.needs = true;
  if (errors.name || errors.phone || errors.needs) return { status: "error", reason: "invalid", errors, values };

  const files = formData.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  const total = files.reduce((n, f) => n + f.size, 0);
  if (files.length > MAX_FILES || total > MAX_BYTES || files.some((f) => f.type && !FILE_TYPES.test(f.type))) {
    return { status: "error", reason: "files", values };
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") console.info("[quote] LEAD_WEBHOOK_URL is not set; the form hands over to WhatsApp.", values);
    return { status: "whatsapp", values };
  }

  const body = new FormData();
  for (const [k, v] of Object.entries(values)) body.append(k, Array.isArray(v) ? v.join(", ") : v);
  body.append("locale", field(formData, "locale", 5));
  body.append("source", field(formData, "source", 60));
  body.append("receivedAt", new Date().toISOString());
  for (const f of files) body.append("files", f, f.name);

  try {
    const response = await fetch(webhook, { method: "POST", body, signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    return { status: "success", values };
  } catch (error) {
    console.error("[quote] delivery failed", error);
    return { status: "error", reason: "failed", values };
  }
}
