import type { Metadata } from "next";
import Image from "next/image";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Winner" };

export default async function WinnerPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero p-head p-head-s">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap"><h1>The 2027 winner.</h1></div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        {!s.winnerPublished && (
        <div>
          <section className="sec ">
            <div className="wrap">
              <p className="p-hold">
                <span className="tbc">Pre-publication holding message TBC</span>
                {". Page publishes "}
                <span className="tbc">12 July 2027</span>
              </p>
            </div>
          </section>
        </div>
        )}
        {s.winnerPublished && (
        <div>
          <section className="sec on-dark">
            <div className="wrap">
              <h2 className="p-name"><span className="tbc">[Winner name]</span></h2>
              <blockquote className="x-cite p-cite">
                <span className="tbc">Citation from the jury chair TBC</span>
              </blockquote>
              <p className="p-small">Jury chair</p>
            </div>
          </section>
          <section className="sec ">
            <div className="wrap">
              <h2>Ceremony replay</h2>
              <div className="ph p-video">
                Ceremony video — externally hosted, link TBC
                <br />
                (click-to-load: nothing loads until played)
                <button className="x-play" aria-label="Play ceremony replay">▶</button>
              </div>
            </div>
          </section>
        </div>
        )}
      </main>
    </>
  );
}
