import type { Metadata } from "next";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Finalists" };

export default async function FinalistsPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="c-frame c-short">
          <div className="c-bg" role="img" aria-label="Kigali, Rwanda">
            <Image src={PHOTOS.F.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap c-frame-in"><h1>Meet the 10 finalists.</h1></div>
          <p className="c-credit">
            {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        {!s.finalistsPublished && (
        <div>
          <section className="chapter ">
            <div className="wrap">
              <p className="c-hold">
                <span className="tbc">Pre-publication holding message TBC</span>
                {". Page publishes "}
                <span className="tbc">2 June 2027</span>
              </p>
            </div>
          </section>
        </div>
        )}
        {s.finalistsPublished && (
        <div>
          <section className="chapter ">
            <div className="wrap">
              <div className="c-fins">
                <article className={"c-fin" + (s.top3Published && 0 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
                <article className={"c-fin" + (s.top3Published && 1 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
                <article className={"c-fin" + (s.top3Published && 2 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
                <article className={"c-fin" + (s.top3Published && 3 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
                <article className={"c-fin" + (s.top3Published && 4 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
                <article className={"c-fin" + (s.top3Published && 5 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
                <article className={"c-fin" + (s.top3Published && 6 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
                <article className={"c-fin" + (s.top3Published && 7 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
                <article className={"c-fin" + (s.top3Published && 8 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
                <article className={"c-fin" + (s.top3Published && 9 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <h3 className="tbc">[Name]</h3>
                  <p className="c-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                  <p className="c-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
        )}
      </main>
    </>
  );
}
