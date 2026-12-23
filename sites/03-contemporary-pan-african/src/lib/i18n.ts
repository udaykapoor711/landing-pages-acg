import { lang as rootLang } from "next/root-params";
import { notFound } from "next/navigation";

export const LOCALES = ["en", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/** Current locale from the root `[lang]` segment. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await rootLang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** Prefix an internal path with the locale. Keeps `#hash` and `?query`. */
export function localeHref(locale: Locale, path: string): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  if (path.startsWith("#")) return path;
  return `/${locale}${path === "/" ? "" : path}`;
}
