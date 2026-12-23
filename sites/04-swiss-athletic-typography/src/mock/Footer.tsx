import Link from "next/link";

export function Footer({ lang }: { lang: string }) {
  const L = (p: string) => (p === "/" ? `/${lang}` : `/${lang}${p}`);
  void L;
  return (
    <footer>
      {" "}
      <div className="wrap g">
        {" "}
        <div className="fl"><div className="ph">ACG logo TBC</div><div className="ph">APO Group logo TBC</div></div>
        {" "}
        <div className="fc">
          <div><h4>Legal</h4><Link href={L("/rules")}>Official Rules</Link><Link href={L("/privacy")}>Privacy Policy</Link></div>
          <div><h4>Contact</h4><Link href={L("/contact")}>Contact</Link></div>
          <div><h4>Social</h4><span className="tbc">Links TBC</span></div>
        </div>
        {" "}
      </div>
      {" "}
    </footer>
  );
}
