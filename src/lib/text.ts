import { categories } from "@/content/categories";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { localeTags, type Locale } from "@/i18n/config";

/** Facts from site.ts and counts from the data, usable as {tokens} anywhere in the dictionaries. */
const facts = (): Record<string, string | number> => ({
  store: site.name,
  phone: site.contact.phoneDisplay,
  street: site.address.street,
  city: site.address.city,
  categories: categories.length,
  projects: projects.length,
});

/**
 * Fills {tokens} in dictionary text: {store}, {phone}, {street}, {city}, {categories} and
 * {projects} from the data (so the copy never disagrees with site.ts), plus any `vars` given.
 * Unknown tokens stay as they are (e.g. {name} in the form, filled later).
 */
export function fill(text: string, vars: Record<string, string | number> = {}) {
  const all: Record<string, string | number> = { ...facts(), ...vars };
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in all ? String(all[k]) : m));
}

/** 4.8 -> "4,8" in Albanian, "4.8" in English. */
export function decimal(value: number, locale: Locale) {
  return new Intl.NumberFormat(localeTags[locale].html, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
}

/** Fills every string of a dictionary once, at load time. */
export function fillAll<T>(value: T): T {
  if (typeof value === "string") return fill(value) as T;
  if (Array.isArray(value)) return value.map((v) => fillAll(v)) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillAll(v)])) as T;
  return value;
}
