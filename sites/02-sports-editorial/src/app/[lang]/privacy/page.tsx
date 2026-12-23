import type { Metadata } from "next";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Privacy Policy" };

export default async function PrivacyPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="s-head dark">
          <div className="wrap s-head-in">
            <h1>Privacy Policy</h1>
            <p className="s-small" style={{ marginTop: "8px" }}>
              <span className="tbc">Full text to be provided by ACG; section anchors TBC</span>
            </p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap s-legal">
            <nav aria-label="Sections">
              <ol><li>  <a href="#p1"><span className="tbc">Section titles TBC</span></a></li></ol>
            </nav>
            <div>
              <section id="p1"><h2><span className="tbc">Section TBC</span></h2><p className="s-muted">Long-form text supplied by ACG.</p></section>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
