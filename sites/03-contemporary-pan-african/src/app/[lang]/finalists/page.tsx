import type { Metadata } from "next";
import Image from "next/image";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Finalists" };

export default async function FinalistsPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero p-head p-head-s">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap"><h1>Meet the 10 finalists.</h1></div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        {!s.finalistsPublished && (
        <div>
          <section className="sec ">
            <div className="wrap">
              <p className="p-hold">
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
          <section className="sec ">
            <div className="wrap">
              <div className="p-fgrid">
                <article className={"p-card p-fin" + (s.top3Published && 0 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"p-card p-fin" + (s.top3Published && 1 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"p-card p-fin" + (s.top3Published && 2 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"p-card p-fin" + (s.top3Published && 3 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"p-card p-fin" + (s.top3Published && 4 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"p-card p-fin" + (s.top3Published && 5 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"p-card p-fin" + (s.top3Published && 6 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"p-card p-fin" + (s.top3Published && 7 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"p-card p-fin" + (s.top3Published && 8 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"p-card p-fin" + (s.top3Published && 9 < 3 ? " top" : "")}>
                  <div className="in">
                    <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                    <h3 className="tbc">[Name]</h3>
                    <p className="p-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="p-small">
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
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
