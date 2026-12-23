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
        <section className="page-head dark">
          <div className="wrap r-headgrid">
            <div>
              <h1>How to Enter</h1>
              <p className="small">
                <span className="tbc">Page headline/intro TBC — not supplied in Attachment C</span>
              </p>
            </div>
            <div className="r-headpic">
              <Image src="/art/06/c5.svg" alt="" className="art" width={620} height={486} unoptimized />
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <ol className="steps">
              <li><h3>Choose your challenge.</h3><p>Read the 10 challenges and pick one or more.</p></li>
              <li>
                <h3>Prepare your entry.</h3>
                <p>A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.</p>
                <div className="chips">
                  <span className="chip">PDF ≤ 10 pages</span>
                  <span className="chip">PDF ≤ 20 slides</span>
                  <span className="chip">≤ 20 MB</span>
                  <span className="chip">EN or FR</span>
                </div>
              </li>
              <li><h3>Create an account.</h3><p>Register on this site as an individual or team lead.</p></li>
              <li>
                <h3>Accept the Official Rules.</h3>
                <p>Read them, including the section on intellectual property and collaboration, and confirm your acceptance.</p>
              </li>
              <li>
                <h3>{"Submit before "}<span className="tbc">15 April 2027</span>, 23:59 GMT.</h3>
                <p>You will receive an email confirmation with a timestamp.</p>
              </li>
            </ol>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap cols">
            <h2>Tips for a strong entry</h2>
            <div>
              <ul className="tips">
                <li>answer the challenge question directly;</li>
                <li>show the numbers (revenue, costs, jobs, timelines);</li>
                <li>explain how it works in an African city specifically;</li>
                <li>and say what it would take to pilot.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap cols">
            <h2>Judging criteria</h2>
            <div>
              <div className="wbar" role="img" aria-label="Weights: 30, 20, 20, 15, 15 percent">
                <span style={{ width: "30%", background: "var(--night)", color: "#fff" } as React.CSSProperties}>30%</span>
                <span style={{ width: "20%", background: "var(--pitch)", color: "#fff" } as React.CSSProperties}>20%</span>
                <span style={{ width: "20%", background: "#4F8F6C", color: "#fff" }}>20%</span>
                <span style={{ width: "15%", background: "#86B39A", color: "#12301F" }}>15%</span>
                <span style={{ width: "15%", background: "#B9D3C4", color: "#12301F" }}>15%</span>
              </div>
              <table className="crit">
                <thead><tr><th>Criterion</th><th>Weight</th></tr></thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="sw" style={{ background: "var(--night)" } as React.CSSProperties}></span>
                      Financial sustainability impact
                    </td>
                    <td>30%</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sw" style={{ background: "var(--pitch)" } as React.CSSProperties}></span>
                      Originality
                    </td>
                    <td>20%</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sw" style={{ background: "#4F8F6C" }}></span>
                      Feasibility and readiness
                    </td>
                    <td>20%</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sw" style={{ background: "#86B39A" }}></span>
                      Relevance to African contexts
                    </td>
                    <td>15%</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sw" style={{ background: "#B9D3C4" }}></span>
                      Social and economic impact
                    </td>
                    <td>15%</td>
                  </tr>
                </tbody>
              </table>
              <div style={{ marginTop: "32px" }}>
                <Link className={"btn btn-flood" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
