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
        <section className="hero p-head p-head-s">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap">
            <h1>How to Enter</h1>
            <p className="p-small">
              <span className="tbc">Page headline/intro TBC — not supplied in Attachment C</span>
            </p>
          </div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        <section className="sec ">
          <div className="wrap">
            <ol className="p-track">
              <li>
                <span className="p-dot">1</span>
                <div><h3>Choose your challenge.</h3><p>Read the 10 challenges and pick one or more.</p></div>
              </li>
              <li>
                <span className="p-dot">2</span>
                <div>
                  <h3>Prepare your entry.</h3>
                  <p>A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.</p>
                  <div className="p-chips"><span>PDF ≤ 10 pages</span><span>PDF ≤ 20 slides</span><span>≤ 20 MB</span><span>EN or FR</span></div>
                </div>
              </li>
              <li>
                <span className="p-dot">3</span>
                <div><h3>Create an account.</h3><p>Register on this site as an individual or team lead.</p></div>
              </li>
              <li>
                <span className="p-dot">4</span>
                <div>
                  <h3>Accept the Official Rules.</h3>
                  <p>Read them, including the section on intellectual property and collaboration, and confirm your acceptance.</p>
                </div>
              </li>
              <li>
                <span className="p-dot">5</span>
                <div>
                  <h3>{"Submit before "}<span className="tbc">15 April 2027</span>, 23:59 GMT.</h3>
                  <p>You will receive an email confirmation with a timestamp.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section className="sec p-tight">
          <div className="wrap">
            <div className="terra-band">
              <h2>Tips for a strong entry</h2>
              <ul className="p-tips">
                <li>answer the challenge question directly;</li>
                <li>show the numbers (revenue, costs, jobs, timelines);</li>
                <li>explain how it works in an African city specifically;</li>
                <li>and say what it would take to pilot.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec on-dark">
          <div className="wrap">
            <h2>Judging criteria</h2>
            <div className="p-seg" role="img" aria-label="Weights: 30, 20, 20, 15, 15 percent">
              <span style={{ flex: "30", background: "#FFFFFF", color: "#131513" }}>30%</span>
              <span style={{ flex: "20", background: "#E96B35", color: "#131513" }}>20%</span>
              <span style={{ flex: "20", background: "#E7FF43", color: "#131513" }}>20%</span>
              <span style={{ flex: "15", background: "#9BC2B0", color: "#131513" }}>15%</span>
              <span style={{ flex: "15", background: "#F2A47E", color: "#131513" }}>15%</span>
            </div>
            <ul className="p-crit">
              <li><i style={{ background: "#FFFFFF" }}></i><span>Financial sustainability impact</span><b>30%</b></li>
              <li><i style={{ background: "#E96B35" }}></i><span>Originality</span><b>20%</b></li>
              <li><i style={{ background: "#E7FF43" }}></i><span>Feasibility and readiness</span><b>20%</b></li>
              <li><i style={{ background: "#9BC2B0" }}></i><span>Relevance to African contexts</span><b>15%</b></li>
              <li><i style={{ background: "#F2A47E" }}></i><span>Social and economic impact</span><b>15%</b></li>
            </ul>
            <div style={{ marginTop: "36px" }}>
              <Link className={"btn btn-lime" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
