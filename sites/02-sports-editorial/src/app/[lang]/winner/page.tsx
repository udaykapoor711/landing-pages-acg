import type { Metadata } from "next";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Winner" };

export default async function WinnerPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="s-head dark has-img">
          <div className="s-bg" role="img" aria-label="Victoria Island, Lagos, Nigeria">
            <Image src={PHOTOS.I.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap s-head-in"><h1>The 2027 winner.</h1></div>
          <p className="s-credit">
            {"Proposed image: Victoria Island, Lagos, Nigeria, Seun Idowu / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        {!s.winnerPublished && (
        <div>
          <section className="sec">
            <div className="wrap">
              <div className="s-hold">
                <span className="tbc">Pre-publication holding message TBC</span>
                {". Page publishes "}
                <span className="tbc">12 July 2027</span>
              </div>
            </div>
          </section>
        </div>
        )}
        {s.winnerPublished && (
        <div>
          <section className="sec dark">
            <div className="wrap">
              <p className="prize-amt s-wname"><span className="tbc">[Winner name]</span></p>
              <blockquote className="x-cite">
                <span className="tbc">Citation from the jury chair TBC</span>
              </blockquote>
              <p className="s-muted-d">Jury chair</p>
            </div>
          </section>
          <section className="sec">
            <div className="wrap">
              <h2>Ceremony replay</h2>
              <div className="ph s-video">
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
