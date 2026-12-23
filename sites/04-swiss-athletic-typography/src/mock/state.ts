import { ctaFor, getSiteState, type SiteState } from "@/lib/lifecycle";
import { getLocale, type Locale } from "@/lib/i18n";

/** Everything a page needs to render the current phase of the Prize. */
export type PageCtx = {
  lang: Locale;
  s: SiteState;
  cta: { label: string; href: string; tbc?: boolean };
  /** Prefix an internal path with the locale: L("/prize") -> "/en/prize". */
  L: (path: string) => string;
};

export async function pageCtx(): Promise<PageCtx> {
  const lang = await getLocale();
  const s = await getSiteState();
  return { lang, s, cta: ctaFor(s), L: (p) => (p === "/" ? `/${lang}` : `/${lang}${p}`) };
}

/** Timeline row state: milestones reached are "past", the next one is "next". */
export function tl(i: number, s: SiteState) {
  const past = i <= s.step;
  const next = i === s.step + 1;
  return { cls: past ? " past" : next ? " next" : "", status: past ? "Done" : next ? "Next" : null };
}
