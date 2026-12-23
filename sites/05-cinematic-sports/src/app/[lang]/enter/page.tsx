import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "How to Enter" };

export default async function EnterPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="c-frame c-short">
          <div className="c-bg" role="img" aria-label="Mbombela Stadium, South Africa">
            <Image src={PHOTOS.A.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap c-frame-in">
            <h1>How to Enter</h1>
            <p className="c-small" style={{ marginTop: "8px" }}>
              <span className="tbc">Page headline/intro TBC — not supplied in Attachment C</span>
            </p>
          </div>
          <p className="c-credit">
            {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="chapter ">
          <div className="wrap">
            <ol className="c-steps">
              <li>
                <span className="c-outline" aria-hidden="true">1</span>
                <div><h3>Choose your challenge.</h3><p>Read the 10 challenges and pick one or more.</p></div>
              </li>
              <li>
                <span className="c-outline" aria-hidden="true">2</span>
                <div>
                  <h3>Prepare your entry.</h3>
                  <p>A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.</p>
                  <div className="c-chips"><span>PDF ≤ 10 pages</span><span>PDF ≤ 20 slides</span><span>≤ 20 MB</span><span>EN or FR</span></div>
                </div>
              </li>
              <li>
                <span className="c-outline" aria-hidden="true">3</span>
                <div><h3>Create an account.</h3><p>Register on this site as an individual or team lead.</p></div>
              </li>
              <li>
                <span className="c-outline" aria-hidden="true">4</span>
                <div>
                  <h3>Accept the Official Rules.</h3>
                  <p>Read them, including the section on intellectual property and collaboration, and confirm your acceptance.</p>
                </div>
              </li>
              <li>
                <span className="c-outline" aria-hidden="true">5</span>
                <div>
                  <h3>{"Submit before "}<span className="tbc">15 April 2027</span>, 23:59 GMT.</h3>
                  <p>You will receive an email confirmation with a timestamp.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section className="chapter light ">
          <div className="wrap">
            <div className="split c-top">
              <h2>Tips for a strong entry</h2>
              <ul className="c-list c-list-l">
                <li>answer the challenge question directly;</li>
                <li>show the numbers (revenue, costs, jobs, timelines);</li>
                <li>explain how it works in an African city specifically;</li>
                <li>and say what it would take to pilot.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="chapter ">
          <div className="wrap">
            <h2>Judging criteria</h2>
            <div className="c-crit">
              <div><b>30%</b><span>Financial sustainability impact</span><i style={{ width: "100%" }} aria-hidden="true"></i></div>
              <div><b>20%</b><span>Originality</span><i style={{ width: "66%" }} aria-hidden="true"></i></div>
              <div><b>20%</b><span>Feasibility and readiness</span><i style={{ width: "66%" }} aria-hidden="true"></i></div>
              <div><b>15%</b><span>Relevance to African contexts</span><i style={{ width: "50%" }} aria-hidden="true"></i></div>
              <div><b>15%</b><span>Social and economic impact</span><i style={{ width: "50%" }} aria-hidden="true"></i></div>
            </div>
            <div style={{ marginTop: "48px" }}>
              <Link className={"btn btn-a" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
