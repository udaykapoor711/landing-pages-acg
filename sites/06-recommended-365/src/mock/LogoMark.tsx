const ROWS = [".aaa.", ".w.w.", ".www.", "w...w", "w...w"];
const FILL: Record<string, string> = { a: "#FFC83D", w: "#FFFFFF", ".": "#1C4A31" };

/** Prize mark: an "A" that is also a lit floodlight mast, on 5 x 5 seats. Files for other uses: public/brand. */
export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 160 160" aria-hidden="true">
      <rect width="160" height="160" rx="12" fill="#12301F" />
      {ROWS.flatMap((row, r) =>
        [...row].map((k, c) => (
          <rect key={`${r}-${c}`} x={22 + c * 24} y={12 + r * 28} width="20" height="24" rx="2" fill={FILL[k]} />
        )),
      )}
    </svg>
  );
}
