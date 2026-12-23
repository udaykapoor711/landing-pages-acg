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
        <section className="page-head dark">
          <div className="wrap r-headgrid">
            <div><h1>Recognition that travels across a continent</h1></div>
            <div className="r-headpic">
              <Image src="/art/06/c7.svg" alt="" className="art" width={620} height={486} unoptimized />
            </div>
          </div>
        </section>
        <section className="sec r-pzimg">
          <div className="wrap">
            <figure className="r-fig ">
              <Image src={PHOTOS.F.src} alt="Kigali, Rwanda" style={{ aspectRatio: "21/8" }} sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" loading="eager" fetchPriority="high" />
              <figcaption>
                {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
                <span className="x-tag">ACG approval TBC</span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="sec dark">
          <div className="wrap rewards">
            <div>
              <h2>Winner</h2>
              <p className="amt">{"USD "}<span className="tbc">[amount]</span></p>
            </div>
            <ul className="rlist">
              <li>One year of free press release distribution by APO Group</li>
              <li>Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG</li>
              <li>Continental media coverage</li>
              <li>The opportunity to explore taking the idea forward with ACG</li>
            </ul>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="tiers">
              <div className="tier">
                <h3>3 finalists</h3>
                <p className="tbc" style={{ display: "inline-block", padding: "12px" }}>To be confirmed by ACG</p>
              </div>
              <div className="tier">
                <h3>10 finalists</h3>
                <ul>
                  <li>Announcement through APO Group</li>
                  <li>The chance to present virtually to the jury</li>
                  <li>Possible invitation to explore collaboration with ACG</li>
                </ul>
              </div>
            </div>
            <div className="note" style={{ marginTop: "32px" }}>
              <p style={{ marginBottom: "8px" }}>
                {"All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner's country are the winner's responsibility. See the Official Rules for details."}
              </p>
              <Link href={L("/rules#r7")} style={{ fontWeight: "700" }}>Official Rules</Link>
            </div>
          </div>
        </section>
        <section className="closing">
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-flood" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
