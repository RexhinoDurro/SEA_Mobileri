import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";
import { fillAll } from "@/lib/text";

/** Loaded once per locale, with the {store}, {phone}, {street}, {city}... tokens filled (src/lib/text.ts). */
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => fillAll(m.default)),
  sq: () => import("./dictionaries/sq").then((m) => fillAll(m.default)),
};

/** The locale of the current request, read from the [lang] root segment. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  return dictionaries[locale ?? (await getLocale())]();
}

export type { Dictionary };
