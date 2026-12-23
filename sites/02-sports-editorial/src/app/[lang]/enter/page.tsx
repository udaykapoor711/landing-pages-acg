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
        <section className="s-head dark has-img">
          <div className="s-bg" role="img" aria-label="Teslim Balogun Stadium, Lagos, Nigeria">
            <Image src={PHOTOS.C.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap s-head-in">
            <h1>How to Enter</h1>
            <p className="s-small" style={{ marginTop: "8px" }}>
              <span className="tbc">Page headline/intro TBC — not supplied in Attachment C</span>
            </p>
          </div>
          <p className="s-credit">
            {"Proposed image: Teslim Balogun Stadium, Lagos, Nigeria, Vitalis Nwenyi / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="sec">
          <div className="wrap">
            <ol className="s-plays">
              <li className="s-play"><b>1</b><h3>Choose your challenge.</h3><p>Read the 10 challenges and pick one or more.</p></li>
              <li className="s-play">
                <b>2</b>
                <h3>Prepare your entry.</h3>
                <p>A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.</p>
                <div className="s-chips"><span>PDF ≤ 10 pages</span><span>PDF ≤ 20 slides</span><span>≤ 20 MB</span><span>EN or FR</span></div>
              </li>
              <li className="s-play"><b>3</b><h3>Create an account.</h3><p>Register on this site as an individual or team lead.</p></li>
              <li className="s-play">
                <b>4</b>
                <h3>Accept the Official Rules.</h3>
                <p>Read them, including the section on intellectual property and collaboration, and confirm your acceptance.</p>
              </li>
              <li className="s-play s-last">
                <b>5</b>
                <h3>{"Submit before "}<span className="tbc">15 April 2027</span>, 23:59 GMT.</h3>
                <p>You will receive an email confirmation with a timestamp.</p>
              </li>
            </ol>
          </div>
        </section>
        <section className="s-tips">
          <div className="wrap s-split">
            <h2>Tips for a strong entry</h2>
            <ul>
              <li>answer the challenge question directly;</li>
              <li>show the numbers (revenue, costs, jobs, timelines);</li>
              <li>explain how it works in an African city specifically;</li>
              <li>and say what it would take to pilot.</li>
            </ul>
          </div>
        </section>
        <section className="sec dark">
          <div className="wrap">
            <h2>Judging criteria</h2>
            <table className="s-crit">
              <thead>
                <tr>
                  <th scope="col">Criterion</th>
                  <th scope="col"><span className="sr">Weight bar</span></th>
                  <th scope="col">Weight</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Financial sustainability impact</th>
                  <td className="s-bar" aria-hidden="true"><span style={{ width: "100%" }}></span></td>
                  <td className="s-pc">30%</td>
                </tr>
                <tr>
                  <th scope="row">Originality</th>
                  <td className="s-bar" aria-hidden="true"><span style={{ width: "66%" }}></span></td>
                  <td className="s-pc">20%</td>
                </tr>
                <tr>
                  <th scope="row">Feasibility and readiness</th>
                  <td className="s-bar" aria-hidden="true"><span style={{ width: "66%" }}></span></td>
                  <td className="s-pc">20%</td>
                </tr>
                <tr>
                  <th scope="row">Relevance to African contexts</th>
                  <td className="s-bar" aria-hidden="true"><span style={{ width: "50%" }}></span></td>
                  <td className="s-pc">15%</td>
                </tr>
                <tr>
                  <th scope="row">Social and economic impact</th>
                  <td className="s-bar" aria-hidden="true"><span style={{ width: "50%" }}></span></td>
                  <td className="s-pc">15%</td>
                </tr>
              </tbody>
            </table>
            <div style={{ marginTop: "40px" }}>
              <Link className={"btn btn-lime" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
