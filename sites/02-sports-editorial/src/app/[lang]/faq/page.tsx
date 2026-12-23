import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "FAQ" };

export default async function FaqPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="s-head dark has-img">
          <div className="s-bg" role="img" aria-label="Mbombela Stadium, South Africa">
            <Image src={PHOTOS.A.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap s-head-in"><h1>FAQ</h1></div>
          <p className="s-credit">
            {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="sec">
          <div className="wrap s-faq">
            <details id="q1">
              <summary>
                <span className="s-q">Can I enter more than one challenge?</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="s-a">Yes. Each response is a separate entry. You may submit one entry per challenge.</div>
            </details>
            <details id="q2">
              <summary>
                <span className="s-q">Do I have to be African or based in Africa?</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="s-a">No. The Prize is open worldwide. Your idea must address sport infrastructure in Africa.</div>
            </details>
            <details id="q3">
              <summary><span className="s-q">Can I enter as a team?</span><i aria-hidden="true"></i></summary>
              <div className="s-a">
                {"Yes, up to 5 people. The team lead submits and confirms that every member agrees to the "}
                <Link href={L("/rules")}>Official Rules</Link>
                .
              </div>
            </details>
            <details id="q4">
              <summary><span className="s-q">Can companies enter?</span><i aria-hidden="true"></i></summary>
              <div className="s-a">{"Yes, through a named individual who is authorised to accept the rules on the company's behalf."}</div>
            </details>
            <details id="q5">
              <summary><span className="s-q">What language can I use?</span><i aria-hidden="true"></i></summary>
              <div className="s-a">English or French.</div>
            </details>
            <details id="q6">
              <summary><span className="s-q">Is there an entry fee?</span><i aria-hidden="true"></i></summary>
              <div className="s-a">No.</div>
            </details>
            <details id="q7">
              <summary><span className="s-q">Who decides the winners?</span><i aria-hidden="true"></i></summary>
              <div className="s-a">
                {"An independent international jury drawn from ACG's Advisory Board and chaired by Fatma Samoura, using the published criteria."}
              </div>
            </details>
            <details id="q8">
              <summary><span className="s-q">What visibility will I get?</span><i aria-hidden="true"></i></summary>
              <div className="s-a">
                Visibility is one of the most valuable things the Prize offers. The 10 finalists, the 3 finalists and the winner are announced and profiled through APO Group, which reaches more than 450,000 journalists across 54 African markets. The winner also receives one year of free press release distribution by APO Group.
              </div>
            </details>
            <details id="q9">
              <summary><span className="s-q">Is my submission confidential?</span><i aria-hidden="true"></i></summary>
              <div className="s-a">
                No. This is a public competition designed to put ideas and the people behind them in front of the world, so nothing submitted is treated as confidential. Enter ideas you are ready to see shared.
              </div>
            </details>
            <details id="q10">
              <summary>
                <span className="s-q">How will my personal data be used?</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="s-a">{"As described in our "}<Link href={L("/privacy")}>Privacy Policy</Link>.</div>
            </details>
            <details id="q11">
              <summary><span className="s-q">What happens after the Prize?</span><i aria-hidden="true"></i></summary>
              <div className="s-a">
                The Prize is a gateway to real projects. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects.
              </div>
            </details>
            <details id="q12">
              <summary>
                <span className="s-q">Who owns my idea after I submit?</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="s-a">
                {"You do. You keep full ownership of your submission. ACG receives only a limited licence to review, judge and promote it, as set out in section 9 of the "}
                <Link href={L("/rules#r9")}>Official Rules</Link>
                . Ideas and concepts as such belong to no one, so ACG remains free to develop similar ideas; using your actual work would require an agreement with you.
              </div>
            </details>
          </div>
        </section>
        <section className="final">
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
