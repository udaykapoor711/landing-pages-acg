import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx, tl } from "@/mock/state";

export const metadata: Metadata = { title: "Key Dates" };

export default async function DatesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="s-head dark has-img">
          <div className="s-bg" role="img" aria-label="Mbombela Stadium, South Africa">
            <Image src={PHOTOS.B.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap s-head-in">
            <h1>Key Dates</h1>
            <p className="s-small" style={{ marginTop: "8px" }}>
              <span className="tbc">Page intro TBC</span>
              <br />
              <span className="tbc">{"All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)"}</span>
            </p>
            {s.isOpen && (
            <div className="s-count">
              <b>{days}</b>
              <span>{"Submissions close in "}<span>{days}</span>{" days ("}<span className="tbc">15 April 2027</span>)</span>
            </div>
            )}
          </div>
          <p className="s-credit">
            {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="sec">
          <div className="wrap">
            <ol className="s-fix">
              <li className={"" + tl(0, s).cls}>
                <span className="s-fd"><span className="tbc">15 January 2027</span></span>
                <span className="s-fe">Submissions open</span>
                {tl(0, s).status && (<span className="x-st">{tl(0, s).status}</span>)}
              </li>
              <li className={"" + tl(1, s).cls}>
                <span className="s-fd"><span className="tbc">17 February 2027</span></span>
                <span className="s-fe">Jury announced</span>
                {tl(1, s).status && (<span className="x-st">{tl(1, s).status}</span>)}
              </li>
              <li className={"" + tl(2, s).cls}>
                <span className="s-fd"><span className="tbc">3 March 2027</span></span>
                <span className="s-fe">Jury chair announced</span>
                {tl(2, s).status && (<span className="x-st">{tl(2, s).status}</span>)}
              </li>
              <li className={"" + tl(3, s).cls}>
                <span className="s-fd"><span className="tbc">15 April 2027, 23:59 GMT</span></span>
                <span className="s-fe">Submissions close</span>
                {tl(3, s).status && (<span className="x-st">{tl(3, s).status}</span>)}
              </li>
              <li className={"" + tl(4, s).cls}>
                <span className="s-fd"><span className="tbc">2 June 2027</span></span>
                <span className="s-fe">10 finalists announced; virtual presentations to the jury</span>
                {tl(4, s).status && (<span className="x-st">{tl(4, s).status}</span>)}
              </li>
              <li className={"" + tl(5, s).cls}>
                <span className="s-fd"><span className="tbc">15 June 2027</span></span>
                <span className="s-fe">3 finalists announced</span>
                {tl(5, s).status && (<span className="x-st">{tl(5, s).status}</span>)}
              </li>
              <li className={"" + tl(6, s).cls}>
                <span className="s-fd"><span className="tbc">12 July 2027</span></span>
                <span className="s-fe">Winner announced at the prize ceremony</span>
                {tl(6, s).status && (<span className="x-st">{tl(6, s).status}</span>)}
              </li>
            </ol>
          </div>
        </section>
        <section className="final">
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
