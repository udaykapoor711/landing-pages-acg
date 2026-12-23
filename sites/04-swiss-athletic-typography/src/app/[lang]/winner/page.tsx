import type { Metadata } from "next";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Winner" };

export default async function WinnerPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero w-head">
          <div className="wrap g"><h1>The 2027 winner.</h1><div className="w-sub"></div><div className="w-num" aria-hidden="true">1</div></div>
        </section>
        {!s.winnerPublished && (
        <div>
          <section className="sec ">
            <div className="wrap g">
              <div className="label"></div>
              <div className="content">
                <p className="w-hold">
                  <span className="tbc">Pre-publication holding message TBC</span>
                  {". Page publishes "}
                  <span className="tbc">12 July 2027</span>
                </p>
              </div>
            </div>
          </section>
        </div>
        )}
        {s.winnerPublished && (
        <div>
          <section className="sec ">
            <div className="wrap g">
              <div className="label"></div>
              <div className="content">
                <p className="big"><span className="tbc">[Winner name]</span></p>
                <blockquote className="x-cite w-cite">
                  <span className="tbc">Citation from the jury chair TBC</span>
                </blockquote>
                <p className="w-small">Jury chair</p>
              </div>
            </div>
          </section>
          <section className="sec ">
            <div className="wrap g">
              <div className="label"></div>
              <div className="content">
                <h2>Ceremony replay</h2>
                <div className="ph w-video">
                  Ceremony video — externally hosted, link TBC
                  <br />
                  (click-to-load: nothing loads until played)
                  <button className="x-play" aria-label="Play ceremony replay">▶</button>
                </div>
              </div>
            </div>
          </section>
        </div>
        )}
      </main>
    </>
  );
}
