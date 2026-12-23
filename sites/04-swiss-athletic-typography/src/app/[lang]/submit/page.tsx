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
          <section className="hero w-head">
            <div className="wrap g">
              <h1>Submit your idea</h1>
              <div className="w-sub">
                <p className="w-small"><span className="tbc">Page intro copy TBC</span></p>
              </div>
            </div>
          </section>
          <section className="sec">
            <div className="wrap g">
              <aside className="w-facts">
                <div className="ledger">
                  <div className="r"><span>Time to complete</span><b>About 10 minutes once the entry PDF is ready</b></div>
                  <div className="r"><span>Entry fee</span><b>No</b></div>
                  <div className="r">
                    <span>Format</span>
                    <b>PDF: concept paper ≤ 10 pages or pitch deck ≤ 20 slides, ≤ 20 MB</b>
                  </div>
                  <div className="r"><span>Language</span><b>English or French</b></div>
                  <div className="r">
                    <span>Deadline</span>
                    <b><span className="tbc">15 April 2027</span>, 23:59 GMT</b>
                  </div>
                </div>
                <p className="w-small">
                  {"Fact labels are layout labels — wording "}
                  <span className="tbc">TBC</span>
                  ; values are from Attachments C/D.
                </p>
              </aside>
              <div className="w-form"><div className="x-panel"><EntryForm lang={lang} /></div></div>
            </div>
          </section>
        </div>
        )}
        {!s.isOpen && (
        <div>
          <section className="hero w-head">
            <div className="wrap g">
              <h1>Submissions for 2027 are now closed.</h1>
              <div className="w-sub">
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
