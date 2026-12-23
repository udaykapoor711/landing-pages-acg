import type { Metadata } from "next";
import Image from "next/image";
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
          <section className="hero p-head p-head-s">
            <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
            <div className="wrap">
              <h1>Submit your idea</h1>
              <p className="p-small"><span className="tbc">Page intro copy TBC</span></p>
            </div>
          </section>
          <div className="motif" aria-hidden="true"></div>
          <section className="sec ">
            <div className="wrap">
              <ul className="p-facts">
                <li><span>Time to complete</span><b>About 10 minutes once the entry PDF is ready</b></li>
                <li><span>Entry fee</span><b>No</b></li>
                <li>
                  <span>Format</span>
                  <b>PDF: concept paper ≤ 10 pages or pitch deck ≤ 20 slides, ≤ 20 MB</b>
                </li>
                <li><span>Language</span><b>English or French</b></li>
                <li>
                  <span>Deadline</span>
                  <b><span className="tbc">15 April 2027</span>, 23:59 GMT</b>
                </li>
              </ul>
              <p className="p-small" style={{ margin: "12px 0 40px" }}>
                {"Fact labels are layout labels — wording "}
                <span className="tbc">TBC</span>
                ; values are from Attachments C/D.
              </p>
              <div className="p-formwrap"><div className="motif" aria-hidden="true"></div><div className="x-panel"><EntryForm lang={lang} /></div></div>
            </div>
          </section>
        </div>
        )}
        {!s.isOpen && (
        <div>
          <section className="hero p-head p-head-s">
            <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
            <div className="wrap">
              <h1>Submissions for 2027 are now closed.</h1>
              <p className="sub">{"Finalists will be announced on "}<span className="tbc">2 June 2027</span>.</p>
            </div>
          </section>
          <div className="motif" aria-hidden="true"></div>
        </div>
        )}
      </main>
    </>
  );
}
