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
        <section className="c-frame c-short">
          <div className="c-bg" role="img" aria-label="Mbombela Stadium, South Africa">
            <Image src={PHOTOS.B.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap c-frame-in"><h1>The 2027 winner.</h1></div>
          <p className="c-credit">
            {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        {!s.winnerPublished && (
        <div>
          <section className="chapter ">
            <div className="wrap">
              <p className="c-hold">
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
          <section className="chapter ">
            <div className="wrap">
              <h2 className="c-name"><span className="tbc">[Winner name]</span></h2>
              <blockquote className="x-cite c-cite">
                <span className="tbc">Citation from the jury chair TBC</span>
              </blockquote>
              <p className="c-small">Jury chair</p>
            </div>
          </section>
          <section className="chapter light ">
            <div className="wrap">
              <h2>Ceremony replay</h2>
              <div className="ph c-video">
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
