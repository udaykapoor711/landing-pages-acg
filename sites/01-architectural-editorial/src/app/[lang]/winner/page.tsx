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
        <section className="a-head a-drawn">
          <div className="wrap grid">
            <div className="a-head-copy"><h1>The 2027 winner.</h1></div>
            <div className="a-head-img">
              <figure className="a-plate">
                <Image src="/art/01/c10.svg" alt="" className="art" width={960} height={540} unoptimized />
                <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
              </figure>
            </div>
          </div>
        </section>
        {!s.winnerPublished && (
        <div>
          <section className="block">
            <div className="wrap">
              <p className="a-hold">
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
          <section className="block ">
            <div className="wrap grid">
              <div className="sec-head"><h2><span className="tbc">[Winner name]</span></h2></div>
              <div className="sec-body">
                <blockquote className="x-cite">
                  <span className="tbc">Citation from the jury chair TBC</span>
                </blockquote>
                <p className="a-small">Jury chair</p>
              </div>
            </div>
          </section>
          <section className="block">
            <div className="wrap">
              <h2 className="a-h2">Ceremony replay</h2>
              <figure className="a-plate">
                <div className="ph a-video">
                  Ceremony video — externally hosted, link TBC
                  <br />
                  (click-to-load: nothing loads until played)
                  <button className="x-play" aria-label="Play ceremony replay">▶</button>
                </div>
                <figcaption className="caption">
                  <span>Ceremony replay</span>
                  <span><span className="tbc">Hosting platform TBC</span></span>
                </figcaption>
              </figure>
            </div>
          </section>
        </div>
        )}
      </main>
    </>
  );
}
