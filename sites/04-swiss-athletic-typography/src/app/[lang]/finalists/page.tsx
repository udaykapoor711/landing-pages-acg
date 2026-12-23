import type { Metadata } from "next";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Finalists" };

export default async function FinalistsPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero w-head">
          <div className="wrap g">
            <h1>Meet the 10 finalists.</h1>
            <div className="w-sub"></div>
            <div className="w-num" aria-hidden="true">10</div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            {!s.finalistsPublished && (
            <div>
              <p className="w-hold">
                <span className="tbc">Pre-publication holding message TBC</span>
                {". Page publishes "}
                <span className="tbc">2 June 2027</span>
              </p>
            </div>
            )}
            {s.finalistsPublished && (
            <div>
              <ol className="w-list w-flist">
                <li className={"w-fin" + (s.top3Published && 0 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"w-fin" + (s.top3Published && 1 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"w-fin" + (s.top3Published && 2 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"w-fin" + (s.top3Published && 3 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"w-fin" + (s.top3Published && 4 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"w-fin" + (s.top3Published && 5 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"w-fin" + (s.top3Published && 6 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"w-fin" + (s.top3Published && 7 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"w-fin" + (s.top3Published && 8 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"w-fin" + (s.top3Published && 9 < 3 ? " top" : "")}>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Country]</span></span>
                  <span><span className="tbc">[Challenge]</span></span>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <span className="w-sum">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
              </ol>
            </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
