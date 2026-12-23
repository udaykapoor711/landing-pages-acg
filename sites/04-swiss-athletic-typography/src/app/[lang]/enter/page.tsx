import type { Metadata } from "next";
import Link from "next/link";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "How to Enter" };

export default async function EnterPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero w-head">
          <div className="wrap g">
            <h1>How to Enter</h1>
            <div className="w-sub">
              <p className="w-small">
                <span className="tbc">Page headline/intro TBC — not supplied in Attachment C</span>
              </p>
            </div>
            <div className="w-num" aria-hidden="true">5</div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <ol className="w-steps">
              <li>
                <span className="k">1</span>
                <h3>Choose your challenge.</h3>
                <p>Read the 10 challenges and pick one or more.</p>
              </li>
              <li>
                <span className="k">2</span>
                <h3>Prepare your entry.</h3>
                <p>A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.</p>
                <p className="w-chips">PDF ≤ 10 pages, PDF ≤ 20 slides, ≤ 20 MB, EN or FR</p>
              </li>
              <li>
                <span className="k">3</span>
                <h3>Create an account.</h3>
                <p>Register on this site as an individual or team lead.</p>
              </li>
              <li>
                <span className="k">4</span>
                <h3>Accept the Official Rules.</h3>
                <p>Read them, including the section on intellectual property and collaboration, and confirm your acceptance.</p>
              </li>
              <li>
                <span className="k">5</span>
                <h3>{"Submit before "}<span className="tbc">15 April 2027</span>, 23:59 GMT.</h3>
                <p>You will receive an email confirmation with a timestamp.</p>
              </li>
            </ol>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h2>Tips for a strong entry</h2>
              <ul className="w-tips">
                <li>answer the challenge question directly;</li>
                <li>show the numbers (revenue, costs, jobs, timelines);</li>
                <li>explain how it works in an African city specifically;</li>
                <li>and say what it would take to pilot.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h2>Judging criteria</h2>
              <div className="ledger">
                <div className="r">
                  <span className="v">30%</span>
                  <span className="w-cbar"><i style={{ width: "100%" }}></i></span>
                  <span>Financial sustainability impact</span>
                </div>
                <div className="r">
                  <span className="v">20%</span>
                  <span className="w-cbar"><i style={{ width: "66%" }}></i></span>
                  <span>Originality</span>
                </div>
                <div className="r">
                  <span className="v">20%</span>
                  <span className="w-cbar"><i style={{ width: "66%" }}></i></span>
                  <span>Feasibility and readiness</span>
                </div>
                <div className="r">
                  <span className="v">15%</span>
                  <span className="w-cbar"><i style={{ width: "50%" }}></i></span>
                  <span>Relevance to African contexts</span>
                </div>
                <div className="r">
                  <span className="v">15%</span>
                  <span className="w-cbar"><i style={{ width: "50%" }}></i></span>
                  <span>Social and economic impact</span>
                </div>
              </div>
              <Link className={"btn btn-a" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
