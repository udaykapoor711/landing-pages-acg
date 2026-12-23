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
        <section className="a-head">
          <div className="wrap grid">
            <div className="a-head-copy"><h1>Recognition that travels across a continent</h1></div>
            <div className="a-head-img">
              <figure className="a-plate">
                <Image src={PHOTOS.E.src} alt="Kigali Arena, Rwanda" style={{ aspectRatio: "7/6" }} sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" loading="eager" fetchPriority="high" />
                <figcaption className="caption">
                  <span>Kigali Arena, Rwanda, existing venue, not an ACG project</span>
                  <span>{"Ifeoluwa B. / Unsplash, proposed "}<span className="x-tag">ACG approval TBC</span></span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>Winner</h2></div>
            <div className="sec-body">
              <p className="grand">{"USD "}<span className="tbc">[amount]</span></p>
              <div className="a-rule">
                <div className="reward">
                  <span>One year of free press release distribution by APO Group</span>
                </div>
                <div className="reward">
                  <span>Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG</span>
                </div>
                <div className="reward"><span>Continental media coverage</span></div>
                <div className="reward">
                  <span>The opportunity to explore taking the idea forward with ACG</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>3 finalists</h2></div>
            <div className="sec-body">
              <p className="tbc" style={{ display: "inline-block", padding: "12px" }}>To be confirmed by ACG</p>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>10 finalists</h2></div>
            <div className="sec-body">
              <div className="a-rule">
                <div className="reward"><span>Announcement through APO Group</span></div>
                <div className="reward"><span>The chance to present virtually to the jury</span></div>
                <div className="reward">
                  <span>Possible invitation to explore collaboration with ACG</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-notrule">
          <div className="wrap grid">
            <div className="sec-head"></div>
            <div className="sec-body">
              <div className="a-note">
                <p>
                  {"All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner's country are the winner's responsibility. See the Official Rules for details."}
                </p>
                <Link href={L("/rules#r7")}>Official Rules</Link>
              </div>
            </div>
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
