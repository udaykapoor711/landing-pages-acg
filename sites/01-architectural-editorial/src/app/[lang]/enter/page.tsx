import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "How to Enter" };

export default async function EnterPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="a-head a-drawn">
          <div className="wrap grid">
            <div className="a-head-copy">
              <h1>How to Enter</h1>
              <p className="a-small">
                <span className="tbc">Page headline/intro TBC — not supplied in Attachment C</span>
              </p>
            </div>
            <div className="a-head-img">
              <figure className="a-plate">
                <Image src="/art/01/c7.svg" alt="" className="art" width={960} height={540} unoptimized />
                <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="block">
          <div className="wrap">
            <div className="index" style={{ marginTop: "0" }}>
              <div className="entry a-step">
                <span className="n">1</span>
                <h3>Choose your challenge.</h3>
                <p>Read the 10 challenges and pick one or more.</p>
              </div>
              <div className="entry a-step">
                <span className="n">2</span>
                <h3>Prepare your entry.</h3>
                <p>
                  A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.
                  <span className="a-chips">PDF ≤ 10 pages, PDF ≤ 20 slides, ≤ 20 MB, EN or FR</span>
                </p>
              </div>
              <div className="entry a-step">
                <span className="n">3</span>
                <h3>Create an account.</h3>
                <p>Register on this site as an individual or team lead.</p>
              </div>
              <div className="entry a-step">
                <span className="n">4</span>
                <h3>Accept the Official Rules.</h3>
                <p>Read them, including the section on intellectual property and collaboration, and confirm your acceptance.</p>
              </div>
              <div className="entry a-step">
                <span className="n">5</span>
                <h3>{"Submit before "}<span className="tbc">15 April 2027</span>, 23:59 GMT.</h3>
                <p>You will receive an email confirmation with a timestamp.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>Tips for a strong entry</h2></div>
            <div className="sec-body">
              <ul className="a-tips">
                <li>answer the challenge question directly;</li>
                <li>show the numbers (revenue, costs, jobs, timelines);</li>
                <li>explain how it works in an African city specifically;</li>
                <li>and say what it would take to pilot.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>Judging criteria</h2></div>
            <div className="sec-body">
              <div className="metrics">
                <div className="metric a-crit">
                  <b>30%</b>
                  <span>Financial sustainability impact<i style={{ width: "100%" }} aria-hidden="true"></i></span>
                </div>
                <div className="metric a-crit">
                  <b>20%</b>
                  <span>Originality<i style={{ width: "66%" }} aria-hidden="true"></i></span>
                </div>
                <div className="metric a-crit">
                  <b>20%</b>
                  <span>Feasibility and readiness<i style={{ width: "66%" }} aria-hidden="true"></i></span>
                </div>
                <div className="metric a-crit">
                  <b>15%</b>
                  <span>Relevance to African contexts<i style={{ width: "50%" }} aria-hidden="true"></i></span>
                </div>
                <div className="metric a-crit">
                  <b>15%</b>
                  <span>Social and economic impact<i style={{ width: "50%" }} aria-hidden="true"></i></span>
                </div>
              </div>
              <Link className={"btn btn-primary" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
