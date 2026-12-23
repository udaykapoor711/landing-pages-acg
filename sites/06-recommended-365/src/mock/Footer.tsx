import Link from "next/link";
import { CookieLink } from "@/mock/Interactive";

export function Footer({ lang }: { lang: string }) {
  const L = (p: string) => (p === "/" ? `/${lang}` : `/${lang}${p}`);
  void L;
  return (
    <footer>
      {" "}
      <div className="wrap">
        {" "}
        <div className="fg">
          {" "}
          <div className="flogos"><div className="ph">ACG logo<br />TBC</div><div className="ph">APO Group logo<br />TBC</div></div>
          {" "}
          <div className="flinks">
            {" "}
            <div>
              <h4>Official</h4>
              <Link href={L("/rules")}>Official Rules</Link>
              <Link href={L("/privacy")}>Privacy Policy</Link>
              <Link href={L("/contact")}>Contact</Link>
            </div>
            {" "}
            <div><h4>Social</h4><span className="tbc">Channels TBC</span></div>
            {" "}
            <div>
              <h4>Cookies</h4>
              <CookieLink button>{"Cookie settings "}<span className="tag">label TBC</span></CookieLink>
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <p className="fbase">Organised by African Collaborations Group (ACG), with strategic partner APO Group.</p>
        {" "}
      </div>
      {" "}
    </footer>
  );
}
