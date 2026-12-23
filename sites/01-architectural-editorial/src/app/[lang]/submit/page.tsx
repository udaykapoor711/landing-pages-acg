import type { Metadata } from "next";
import { EntryForm } from "@/mock/EntryForm";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Submit" };

export default async function SubmitPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        {s.isOpen && (
        <div>
          <section className="a-head">
            <div className="wrap grid">
              <div className="a-head-wide">
                <h1>Submit your idea</h1>
                <p className="a-small"><span className="tbc">Page intro copy TBC</span></p>
              </div>
            </div>
          </section>
          <section className="block">
            <div className="wrap grid">
              <aside className="a-facts">
                <div className="metrics">
                  <div className="metric">
                    <span>Time to complete</span>
                    <b className="a-fact">About 10 minutes once the entry PDF is ready</b>
                  </div>
                  <div className="metric"><span>Entry fee</span><b className="a-fact">No</b></div>
                  <div className="metric">
                    <span>Format</span>
                    <b className="a-fact">PDF: concept paper ≤ 10 pages or pitch deck ≤ 20 slides, ≤ 20 MB</b>
                  </div>
                  <div className="metric"><span>Language</span><b className="a-fact">English or French</b></div>
                  <div className="metric">
                    <span>Deadline</span>
                    <b className="a-fact"><span className="tbc">15 April 2027</span>, 23:59 GMT</b>
                  </div>
                </div>
                <p className="a-small">
                  {"Fact labels are layout labels — wording "}
                  <span className="tbc">TBC</span>
                  ; values are from Attachments C/D.
                </p>
              </aside>
              <div className="a-form"><div className="x-panel"><EntryForm lang={lang} /></div></div>
            </div>
          </section>
        </div>
        )}
        {!s.isOpen && (
        <div>
          <section className="a-head">
            <div className="wrap grid">
              <div className="a-head-wide">
                <h1>Submissions for 2027 are now closed.</h1>
                <p className="sub">{"Finalists will be announced on "}<span className="tbc">2 June 2027</span>.</p>
              </div>
            </div>
          </section>
        </div>
        )}
      </main>
    </>
  );
}
