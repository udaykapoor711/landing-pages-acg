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
        <section className="hero p-head">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap hero-grid">
            <div className="hero-copy"><h1>Recognition that travels across a continent</h1></div>
            <div className="hero-img">
              <figure className="p-arch">
                <Image src={PHOTOS.E.src} alt="Kigali Arena, Rwanda" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" loading="eager" fetchPriority="high" />
                <figcaption>
                  {"Proposed image: Kigali Arena, Rwanda, Ifeoluwa B. / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        <section className="sec on-dark">
          <div className="wrap">
            <div className="rw" style={{ marginTop: "0" }}>
              <div className="hero-r">
                <h2>Winner</h2>
                <span className="amt">{"USD "}<span className="tbc">[amount]</span></span>
              </div>
              <div>One year of free press release distribution by APO Group</div>
              <div>Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG</div>
              <div>Continental media coverage</div>
              <div>The opportunity to explore taking the idea forward with ACG</div>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap">
            <div className="p-pair">
              <article className="p-card">
                <div className="in">
                  <h2>3 finalists</h2>
                  <p className="tbc" style={{ display: "inline-block", padding: "12px" }}>To be confirmed by ACG</p>
                </div>
              </article>
              <article className="p-card">
                <div className="in">
                  <h2>10 finalists</h2>
                  <ul className="p-list">
                    <li>Announcement through APO Group</li>
                    <li>The chance to present virtually to the jury</li>
                    <li>Possible invitation to explore collaboration with ACG</li>
                  </ul>
                </div>
              </article>
            </div>
            <div className="p-note">
              <p>
                {"All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner's country are the winner's responsibility. See the Official Rules for details."}
              </p>
              <Link href={L("/rules#r7")}>Official Rules</Link>
            </div>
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
