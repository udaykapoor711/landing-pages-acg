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
        <section className="a-head a-drawn">
          <div className="wrap grid">
            <div className="a-head-copy"><h1>Meet the 10 finalists.</h1></div>
            <div className="a-head-img">
              <figure className="a-plate">
                <Image src="/art/01/c3.svg" alt="" className="art" width={960} height={540} unoptimized />
                <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="block">
          <div className="wrap">
            {!s.finalistsPublished && (
            <div>
              <p className="a-hold">
                <span className="tbc">Pre-publication holding message TBC</span>
                {". Page publishes "}
                <span className="tbc">2 June 2027</span>
              </p>
            </div>
            )}
            {s.finalistsPublished && (
            <div>
              <ol className="a-labels">
                <li className={"a-label a-fin" + (s.top3Published && 0 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"a-label a-fin" + (s.top3Published && 1 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"a-label a-fin" + (s.top3Published && 2 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"a-label a-fin" + (s.top3Published && 3 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"a-label a-fin" + (s.top3Published && 4 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"a-label a-fin" + (s.top3Published && 5 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"a-label a-fin" + (s.top3Published && 6 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"a-label a-fin" + (s.top3Published && 7 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"a-label a-fin" + (s.top3Published && 8 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
                    <span className="tbc">50-word summary approved by the finalist</span>
                  </span>
                </li>
                <li className={"a-label a-fin" + (s.top3Published && 9 < 3 ? " top" : "")}>
                  <span className="x-ribbon">{"3 finalists "}<span className="x-tag">label TBC</span></span>
                  <strong className="tbc">[Name]</strong>
                  <span className="a-small"><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></span>
                  <span className="a-small">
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
