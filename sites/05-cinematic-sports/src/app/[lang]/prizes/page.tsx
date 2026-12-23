import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Prizes" };

export default async function PrizesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="c-frame">
          <div className="c-bg" role="img" aria-label="Kigali, Rwanda">
            <Image src={PHOTOS.F.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap c-frame-in"><h1>Recognition that travels across a continent</h1></div>
          <p className="c-credit">
            {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="chapter ">
          <div className="wrap">
            <h2>Winner</h2>
            <p className="amount">{"USD "}<span className="tbc">[amount]</span></p>
            <ul className="rl">
              <li>One year of free press release distribution by APO Group</li>
              <li>Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG</li>
              <li>Continental media coverage</li>
              <li>The opportunity to explore taking the idea forward with ACG</li>
            </ul>
          </div>
        </section>
        <section className="chapter light ">
          <div className="wrap">
            <div className="split c-top">
              <div>
                <h2>3 finalists</h2>
                <p className="tbc" style={{ display: "inline-block", padding: "12px" }}>To be confirmed by ACG</p>
              </div>
              <div>
                <h2>10 finalists</h2>
                <ul className="c-list">
                  <li>Announcement through APO Group</li>
                  <li>The chance to present virtually to the jury</li>
                  <li>Possible invitation to explore collaboration with ACG</li>
                </ul>
              </div>
            </div>
            <div className="c-note">
              <p>
                {"All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner's country are the winner's responsibility. See the Official Rules for details."}
              </p>
              <Link href={L("/rules#r7")}>Official Rules</Link>
            </div>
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
