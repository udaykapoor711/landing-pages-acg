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
        <section className="c-frame c-short">
          <div className="c-bg" role="img" aria-label="Lagos, Nigeria">
            <Image src={PHOTOS.H.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap c-frame-in">
            <h1>Key Dates</h1>
            <p className="c-small" style={{ marginTop: "8px" }}>
              <span className="tbc">Page intro TBC</span>
              <br />
              <span className="tbc">{"All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)"}</span>
            </p>
            {s.isOpen && (
            <div className="c-cd">
              <b>{days}</b>
              <span>{"Submissions close in "}<span>{days}</span>{" days ("}<span className="tbc">15 April 2027</span>)</span>
            </div>
            )}
          </div>
          <p className="c-credit">{"Proposed image: Lagos, Nigeria, Namnso Ukpanah / Unsplash "}<span className="x-tag">ACG approval TBC</span></p>
        </section>
        <section className="chapter ">
          <div className="wrap">
            <ol className="c-tl">
              <li className={"" + tl(0, s).cls}>
                <span className="c-d"><span className="tbc">15 January 2027</span></span>
                <span className="c-m">Submissions open</span>
                {tl(0, s).status && (<span className="x-st">{tl(0, s).status}</span>)}
              </li>
              <li className={"" + tl(1, s).cls}>
                <span className="c-d"><span className="tbc">17 February 2027</span></span>
                <span className="c-m">Jury announced</span>
                {tl(1, s).status && (<span className="x-st">{tl(1, s).status}</span>)}
              </li>
              <li className={"" + tl(2, s).cls}>
                <span className="c-d"><span className="tbc">3 March 2027</span></span>
                <span className="c-m">Jury chair announced</span>
                {tl(2, s).status && (<span className="x-st">{tl(2, s).status}</span>)}
              </li>
              <li className={"" + tl(3, s).cls}>
                <span className="c-d"><span className="tbc">15 April 2027, 23:59 GMT</span></span>
                <span className="c-m">Submissions close</span>
                {tl(3, s).status && (<span className="x-st">{tl(3, s).status}</span>)}
              </li>
              <li className={"" + tl(4, s).cls}>
                <span className="c-d"><span className="tbc">2 June 2027</span></span>
                <span className="c-m">10 finalists announced; virtual presentations to the jury</span>
                {tl(4, s).status && (<span className="x-st">{tl(4, s).status}</span>)}
              </li>
              <li className={"" + tl(5, s).cls}>
                <span className="c-d"><span className="tbc">15 June 2027</span></span>
                <span className="c-m">3 finalists announced</span>
                {tl(5, s).status && (<span className="x-st">{tl(5, s).status}</span>)}
              </li>
              <li className={"" + tl(6, s).cls}>
                <span className="c-d"><span className="tbc">12 July 2027</span></span>
                <span className="c-m">Winner announced at the prize ceremony</span>
                {tl(6, s).status && (<span className="x-st">{tl(6, s).status}</span>)}
              </li>
            </ol>
          </div>
        </section>
        <section className="closing c-closing">
          <div className="c-back">
            <Image src={PHOTOS.B.src} alt="Mbombela Stadium, South Africa" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-a" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
