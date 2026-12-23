import Link from "next/link";

export function Footer({ lang }: { lang: string }) {
  const L = (p: string) => (p === "/" ? `/${lang}` : `/${lang}${p}`);
  void L;
  return (
    <footer>
      {" "}
      <div className="wrap fgrid">
        {" "}
        <div className="flogos"><div className="ph">ACG logo TBC</div><div className="ph">APO Group logo TBC</div></div>
        {" "}
        <div className="flinks">
          <Link href={L("/rules")}>Official Rules</Link>
          <Link href={L("/privacy")}>Privacy Policy</Link>
          <Link href={L("/contact")}>Contact</Link>
          <span className="tbc">Social links TBC</span>
        </div>
        {" "}
      </div>
      {" "}
    </footer>
  );
}
