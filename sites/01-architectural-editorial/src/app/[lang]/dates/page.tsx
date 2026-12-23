import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageCtx, tl } from "@/mock/state";

export const metadata: Metadata = { title: "Key Dates" };

export default async function DatesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="a-head a-drawn">
          <div className="wrap grid">
            <div className="a-head-copy">
              <h1>Key Dates</h1>
              <p className="a-small">
                <span className="tbc">Page intro TBC</span>
                <br />
                <span className="tbc">{"All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)"}</span>
              </p>
              {s.isOpen && (
              <div className="count">
                <b>{days}</b>
                <span>{"Submissions close in "}<span>{days}</span>{" days ("}<span className="tbc">15 April 2027</span>)</span>
              </div>
              )}
            </div>
            <div className="a-head-img">
              <figure className="a-plate">
                <Image src="/art/01/c1.svg" alt="" className="art" width={960} height={540} unoptimized />
                <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="block">
          <div className="wrap">
            <ol className="a-dates">
              <li className={"" + tl(0, s).cls}>
                <span className="a-d"><span className="tbc">15 January 2027</span></span>
                <span className="a-m">Submissions open</span>
                {tl(0, s).status && (<span className="x-st">{tl(0, s).status}</span>)}
              </li>
              <li className={"" + tl(1, s).cls}>
                <span className="a-d"><span className="tbc">17 February 2027</span></span>
                <span className="a-m">Jury announced</span>
                {tl(1, s).status && (<span className="x-st">{tl(1, s).status}</span>)}
              </li>
              <li className={"" + tl(2, s).cls}>
                <span className="a-d"><span className="tbc">3 March 2027</span></span>
                <span className="a-m">Jury chair announced</span>
                {tl(2, s).status && (<span className="x-st">{tl(2, s).status}</span>)}
              </li>
              <li className={"" + tl(3, s).cls}>
                <span className="a-d"><span className="tbc">15 April 2027, 23:59 GMT</span></span>
                <span className="a-m">Submissions close</span>
                {tl(3, s).status && (<span className="x-st">{tl(3, s).status}</span>)}
              </li>
              <li className={"" + tl(4, s).cls}>
                <span className="a-d"><span className="tbc">2 June 2027</span></span>
                <span className="a-m">10 finalists announced; virtual presentations to the jury</span>
                {tl(4, s).status && (<span className="x-st">{tl(4, s).status}</span>)}
              </li>
              <li className={"" + tl(5, s).cls}>
                <span className="a-d"><span className="tbc">15 June 2027</span></span>
                <span className="a-m">3 finalists announced</span>
                {tl(5, s).status && (<span className="x-st">{tl(5, s).status}</span>)}
              </li>
              <li className={"" + tl(6, s).cls}>
                <span className="a-d"><span className="tbc">12 July 2027</span></span>
                <span className="a-m">Winner announced at the prize ceremony</span>
                {tl(6, s).status && (<span className="x-st">{tl(6, s).status}</span>)}
              </li>
            </ol>
          </div>
        </section>
        <section className="closing">
          <div className="wrap grid">
            <h2>Build the future of sport in Africa.</h2>
            <div className="act">
              <Link className={"btn" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
