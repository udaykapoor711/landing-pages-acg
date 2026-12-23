/**
 * Country names for the entry form selects, generated on the server so the
 * list is identical in the HTML and after hydration. Final list (and its
 * wording for disputed territories) is TBC with ACG.
 */
const NOT_COUNTRIES = new Set(["EU", "EZ", "UN", "XA", "XB", "XK", "ZZ", "AQ", "BV", "HM", "UM", "CP", "DG", "EA", "IC", "TA", "AC", "CQ", "QO"]);

export function countryNames(): string[] {
  const names = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" });
  const out = new Set<string>();
  for (let a = 65; a <= 90; a++) {
    for (let b = 65; b <= 90; b++) {
      const code = String.fromCharCode(a, b);
      if (NOT_COUNTRIES.has(code)) continue;
      const name = names.of(code);
      if (name) out.add(name);
    }
  }
  return [...out].sort((x, y) => x.localeCompare(y, "en"));
}
