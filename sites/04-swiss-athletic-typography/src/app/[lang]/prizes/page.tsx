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
        <section className="hero w-head">
          <div className="wrap g"><h1>Recognition that travels across a continent</h1><div className="w-sub"></div></div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h2>Winner</h2>
              <p className="big">
                <span className="w-fill">{"USD "}<span className="tbc">[amount]</span></span>
              </p>
              <ul className="rl">
                <li>One year of free press release distribution by APO Group</li>
                <li>Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG</li>
                <li>Continental media coverage</li>
                <li>The opportunity to explore taking the idea forward with ACG</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec w-figsec">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <figure className="w-fig">
                <Image src={PHOTOS.E.src} alt="Kigali Arena, Rwanda" style={{ aspectRatio: "21/8" }} sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" loading="eager" fetchPriority="high" />
                <figcaption>
                  {"Proposed image: Kigali Arena, Rwanda, Ifeoluwa B. / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h2>3 finalists</h2>
              <p className="tbc" style={{ display: "inline-block", padding: "12px" }}>To be confirmed by ACG</p>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h2>10 finalists</h2>
              <ul className="rl">
                <li>Announcement through APO Group</li>
                <li>The chance to present virtually to the jury</li>
                <li>Possible invitation to explore collaboration with ACG</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <div className="w-note">
                <p>
                  {"All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner's country are the winner's responsibility. See the Official Rules for details."}
                </p>
                <Link href={L("/rules#r7")}>Official Rules</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-end">
          <div className="wrap g">
            <h2>Build the future of sport in Africa.</h2>
            <div className="a">
              <Link className={"btn btn-i" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
