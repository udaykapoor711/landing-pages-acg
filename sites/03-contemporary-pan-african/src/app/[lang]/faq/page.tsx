import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "FAQ" };

export default async function FaqPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero p-head p-head-s">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap"><h1>FAQ</h1></div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        <section className="sec ">
          <div className="wrap">
            <div className="p-faq">
              <details id="q1">
                <summary>Can I enter more than one challenge?</summary>
                <div className="p-a">Yes. Each response is a separate entry. You may submit one entry per challenge.</div>
              </details>
              <details id="q2">
                <summary>Do I have to be African or based in Africa?</summary>
                <div className="p-a">No. The Prize is open worldwide. Your idea must address sport infrastructure in Africa.</div>
              </details>
              <details id="q3">
                <summary>Can I enter as a team?</summary>
                <div className="p-a">
                  {"Yes, up to 5 people. The team lead submits and confirms that every member agrees to the "}
                  <Link href={L("/rules")}>Official Rules</Link>
                  .
                </div>
              </details>
              <details id="q4">
                <summary>Can companies enter?</summary>
                <div className="p-a">{"Yes, through a named individual who is authorised to accept the rules on the company's behalf."}</div>
              </details>
              <details id="q5"><summary>What language can I use?</summary><div className="p-a">English or French.</div></details>
              <details id="q6"><summary>Is there an entry fee?</summary><div className="p-a">No.</div></details>
              <details id="q7">
                <summary>Who decides the winners?</summary>
                <div className="p-a">
                  {"An independent international jury drawn from ACG's Advisory Board and chaired by Fatma Samoura, using the published criteria."}
                </div>
              </details>
              <details id="q8">
                <summary>What visibility will I get?</summary>
                <div className="p-a">
                  Visibility is one of the most valuable things the Prize offers. The 10 finalists, the 3 finalists and the winner are announced and profiled through APO Group, which reaches more than 450,000 journalists across 54 African markets. The winner also receives one year of free press release distribution by APO Group.
                </div>
              </details>
              <details id="q9">
                <summary>Is my submission confidential?</summary>
                <div className="p-a">
                  No. This is a public competition designed to put ideas and the people behind them in front of the world, so nothing submitted is treated as confidential. Enter ideas you are ready to see shared.
                </div>
              </details>
              <details id="q10">
                <summary>How will my personal data be used?</summary>
                <div className="p-a">{"As described in our "}<Link href={L("/privacy")}>Privacy Policy</Link>.</div>
              </details>
              <details id="q11">
                <summary>What happens after the Prize?</summary>
                <div className="p-a">
                  The Prize is a gateway to real projects. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects.
                </div>
              </details>
              <details id="q12">
                <summary>Who owns my idea after I submit?</summary>
                <div className="p-a">
                  {"You do. You keep full ownership of your submission. ACG receives only a limited licence to review, judge and promote it, as set out in section 9 of the "}
                  <Link href={L("/rules#r9")}>Official Rules</Link>
                  . Ideas and concepts as such belong to no one, so ACG remains free to develop similar ideas; using your actual work would require an agreement with you.
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="final">
          <Image src="/art/03/oval.svg" alt="" className="art p-oval" width={1600} height={900} unoptimized />
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-lime" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
