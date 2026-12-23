import type { Metadata } from "next";
import Link from "next/link";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "FAQ" };

export default async function FaqPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero w-head">
          <div className="wrap g"><h1>FAQ</h1><div className="w-sub"></div><div className="w-num" aria-hidden="true">12</div></div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q1">Can I enter more than one challenge?</h3>
              <div className="prose w-ans">
                <p>Yes. Each response is a separate entry. You may submit one entry per challenge.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q2">Do I have to be African or based in Africa?</h3>
              <div className="prose w-ans">
                <p>No. The Prize is open worldwide. Your idea must address sport infrastructure in Africa.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q3">Can I enter as a team?</h3>
              <div className="prose w-ans">
                <p>
                  {"Yes, up to 5 people. The team lead submits and confirms that every member agrees to the "}
                  <Link href={L("/rules")}>Official Rules</Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q4">Can companies enter?</h3>
              <div className="prose w-ans">
                <p>{"Yes, through a named individual who is authorised to accept the rules on the company's behalf."}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q5">What language can I use?</h3>
              <div className="prose w-ans"><p>English or French.</p></div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content"><h3 className="w-q" id="q6">Is there an entry fee?</h3><div className="prose w-ans"><p>No.</p></div></div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q7">Who decides the winners?</h3>
              <div className="prose w-ans">
                <p>
                  {"An independent international jury drawn from ACG's Advisory Board and chaired by Fatma Samoura, using the published criteria."}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q8">What visibility will I get?</h3>
              <div className="prose w-ans">
                <p>
                  Visibility is one of the most valuable things the Prize offers. The 10 finalists, the 3 finalists and the winner are announced and profiled through APO Group, which reaches more than 450,000 journalists across 54 African markets. The winner also receives one year of free press release distribution by APO Group.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q9">Is my submission confidential?</h3>
              <div className="prose w-ans">
                <p>
                  No. This is a public competition designed to put ideas and the people behind them in front of the world, so nothing submitted is treated as confidential. Enter ideas you are ready to see shared.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q10">How will my personal data be used?</h3>
              <div className="prose w-ans">
                <p>{"As described in our "}<Link href={L("/privacy")}>Privacy Policy</Link>.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q11">What happens after the Prize?</h3>
              <div className="prose w-ans">
                <p>
                  The Prize is a gateway to real projects. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-clause">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h3 className="w-q" id="q12">Who owns my idea after I submit?</h3>
              <div className="prose w-ans">
                <p>
                  {"You do. You keep full ownership of your submission. ACG receives only a limited licence to review, judge and promote it, as set out in section 9 of the "}
                  <Link href={L("/rules#r9")}>Official Rules</Link>
                  . Ideas and concepts as such belong to no one, so ACG remains free to develop similar ideas; using your actual work would require an agreement with you.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-end">
          <div className="wrap g">
            <h2>Build the future of sport in Africa.</h2>
            <div className="a">
              <Link className={"btn btn-i" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
