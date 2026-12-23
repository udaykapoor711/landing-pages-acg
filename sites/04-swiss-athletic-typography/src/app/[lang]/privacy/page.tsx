import type { Metadata } from "next";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Privacy Policy" };

export default async function PrivacyPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero w-head">
          <div className="wrap g">
            <h1>Privacy Policy</h1>
            <div className="w-sub">
              <p className="w-small">
                <span className="tbc">Full text to be provided by ACG; section anchors TBC</span>
              </p>
            </div>
          </div>
        </section>
        <nav className="w-index" aria-label="Sections"><div className="wrap"><a href="#p1">1</a></div></nav>
        <section className="sec w-clause" id="p1">
          <div className="wrap g">
            <div className="label"><span className="k">1</span></div>
            <div className="content">
              <h3 className="w-q"><span className="tbc">Section TBC</span></h3>
              <p className="w-muted">Long-form text supplied by ACG.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
