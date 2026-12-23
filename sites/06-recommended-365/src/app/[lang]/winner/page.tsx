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
        <section className="page-head dark">
          <div className="wrap r-headgrid">
            <div><h1>The 2027 winner.</h1></div>
            <div className="r-headpic">
              <Image src="/art/06/c7.svg" alt="" className="art" width={620} height={486} unoptimized />
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            {!s.winnerPublished && (
            <div>
              <p className="hold">
                <span className="tbc">Pre-publication holding message TBC</span>
                {". Page publishes "}
                <span className="tbc">12 July 2027</span>
              </p>
            </div>
            )}
            {s.winnerPublished && (
            <div>
              <div className="cols">
                <div>
                  <h2 className="r-name"><span className="tbc">[Winner name]</span></h2>
                </div>
                <div>
                  <blockquote className="x-cite r-cite">
                    <span className="tbc">Citation from the jury chair TBC</span>
                  </blockquote>
                  <p className="muted">Jury chair</p>
                </div>
              </div>
              <h2 style={{ marginTop: "64px" }}>Ceremony replay</h2>
              <div className="video ph">
                Ceremony video — externally hosted, link TBC
                <br />
                (click-to-load: nothing loads until played)
                <button className="play" aria-label="Play ceremony replay">▶</button>
              </div>
            </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
