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
        <section className="page-head dark">
          <div className="wrap r-headgrid">
            <div><h1>Meet the 10 finalists.</h1></div>
            <div className="r-headpic">
              <Image src="/art/06/c3.svg" alt="" className="art" width={620} height={486} unoptimized />
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            {!s.finalistsPublished && (
            <div>
              <p className="hold">
                <span className="tbc">Pre-publication holding message TBC</span>
                {". Page publishes "}
                <span className="tbc">2 June 2027</span>
              </p>
            </div>
            )}
            {s.finalistsPublished && (
            <div>
              <div className="fgrid r-fgrid">
                <article className={"fcard r-fcard" + (s.top3Published && 0 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"fcard r-fcard" + (s.top3Published && 1 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"fcard r-fcard" + (s.top3Published && 2 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"fcard r-fcard" + (s.top3Published && 3 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"fcard r-fcard" + (s.top3Published && 4 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"fcard r-fcard" + (s.top3Published && 5 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"fcard r-fcard" + (s.top3Published && 6 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"fcard r-fcard" + (s.top3Published && 7 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"fcard r-fcard" + (s.top3Published && 8 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
                <article className={"fcard r-fcard" + (s.top3Published && 9 < 3 ? " top" : "")}>
                  <div className="t">
                    <span className="ribbon x-ribbon">{"3 finalists "}<span className="tag">label TBC</span></span>
                    <h3 className="tbc" style={{ display: "inline-block" }}>[Name]</h3>
                    <p className="small muted" style={{ margin: "6px 0" }}><span className="tbc">[Country]</span>{", "}<span className="tbc">[Challenge]</span></p>
                    <p className="small" style={{ margin: "0" }}>
                      <span className="tbc">50-word summary approved by the finalist</span>
                    </p>
                  </div>
                </article>
              </div>
            </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
