import Link from "next/link";

export function Footer({ lang }: { lang: string }) {
  const L = (p: string) => (p === "/" ? `/${lang}` : `/${lang}${p}`);
  void L;
  return (
    <footer>
      {" "}
      <div className="wrap grid">
        {" "}
        <div className="f-logos"><div className="ph">ACG logo<br />TBC</div><div className="ph">APO Group logo<br />TBC</div></div>
        {" "}
        <div className="f-links">
          {" "}
          <div>
            <h4>The Prize</h4>
            <Link href={L("/rules")}>Official Rules</Link>
            <Link href={L("/privacy")}>Privacy Policy</Link>
            <Link href={L("/contact")}>Contact</Link>
          </div>
          {" "}
          <div><h4>Follow</h4><a href="#" className="tbc">Social links TBC</a></div>
          {" "}
          <div><h4>Language</h4><a href="#">English</a><a href="#" lang="fr">Français</a></div>
          {" "}
        </div>
        {" "}
        <p className="legal" style={{ gridColumn: "1/-1" }}>
          Africa Sport Infrastructure Innovation Prize, organised by African Collaborations Group (ACG), with strategic partner APO Group
        </p>
        {" "}
      </div>
      {" "}
    </footer>
  );
}
