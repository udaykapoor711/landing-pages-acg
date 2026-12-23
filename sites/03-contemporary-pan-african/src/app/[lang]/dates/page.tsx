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
        <section className="hero p-head p-head-s">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap">
            <h1>Key Dates</h1>
            <p className="p-small" style={{ marginBottom: "24px" }}>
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
        </section>
        <div className="motif" aria-hidden="true"></div>
        <section className="sec ">
          <div className="wrap">
            <ol className="p-tl">
              <li className={"" + tl(0, s).cls}>
                <span className="p-lane" aria-hidden="true"></span>
                <div>
                  <span className="p-d"><span className="tbc">15 January 2027</span></span>
                  <span className="p-m">Submissions open</span>
                  {tl(0, s).status && (<span className="x-st">{tl(0, s).status}</span>)}
                </div>
              </li>
              <li className={"" + tl(1, s).cls}>
                <span className="p-lane" aria-hidden="true"></span>
                <div>
                  <span className="p-d"><span className="tbc">17 February 2027</span></span>
                  <span className="p-m">Jury announced</span>
                  {tl(1, s).status && (<span className="x-st">{tl(1, s).status}</span>)}
                </div>
              </li>
              <li className={"" + tl(2, s).cls}>
                <span className="p-lane" aria-hidden="true"></span>
                <div>
                  <span className="p-d"><span className="tbc">3 March 2027</span></span>
                  <span className="p-m">Jury chair announced</span>
                  {tl(2, s).status && (<span className="x-st">{tl(2, s).status}</span>)}
                </div>
              </li>
              <li className={"" + tl(3, s).cls}>
                <span className="p-lane" aria-hidden="true"></span>
                <div>
                  <span className="p-d"><span className="tbc">15 April 2027, 23:59 GMT</span></span>
                  <span className="p-m">Submissions close</span>
                  {tl(3, s).status && (<span className="x-st">{tl(3, s).status}</span>)}
                </div>
              </li>
              <li className={"" + tl(4, s).cls}>
                <span className="p-lane" aria-hidden="true"></span>
                <div>
                  <span className="p-d"><span className="tbc">2 June 2027</span></span>
                  <span className="p-m">10 finalists announced; virtual presentations to the jury</span>
                  {tl(4, s).status && (<span className="x-st">{tl(4, s).status}</span>)}
                </div>
              </li>
              <li className={"" + tl(5, s).cls}>
                <span className="p-lane" aria-hidden="true"></span>
                <div>
                  <span className="p-d"><span className="tbc">15 June 2027</span></span>
                  <span className="p-m">3 finalists announced</span>
                  {tl(5, s).status && (<span className="x-st">{tl(5, s).status}</span>)}
                </div>
              </li>
              <li className={"" + tl(6, s).cls}>
                <span className="p-lane" aria-hidden="true"></span>
                <div>
                  <span className="p-d"><span className="tbc">12 July 2027</span></span>
                  <span className="p-m">Winner announced at the prize ceremony</span>
                  {tl(6, s).status && (<span className="x-st">{tl(6, s).status}</span>)}
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section className="final">
          <Image src="/art/03/oval.svg" alt="" className="art p-oval" width={1600} height={900} unoptimized />
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-lime" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
