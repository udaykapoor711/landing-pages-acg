import type { Metadata } from "next";
import Link from "next/link";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Challenges" };

export default async function ChallengesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero w-head">
          <div className="wrap g">
            <h1>10 challenges. One objective: financial sustainability.</h1>
            <div className="w-sub">
              <p className="sub">You may respond to one challenge or several. Each response is a separate entry.</p>
            </div>
            <div className="w-num" aria-hidden="true">10</div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="idx">
              <div className="row w-crow" id="c1">
                <span className="n">1</span>
                <h3>Revenue Innovation</h3>
                <p>How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=1")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
              </div>
              <div className="row w-crow" id="c2">
                <span className="n">2</span>
                <h3>{"Technology & Smart Districts"}</h3>
                <p>How can technology make a sport district smarter, greener, and more profitable?</p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=2")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
              </div>
              <div className="row w-crow" id="c3">
                <span className="n">3</span>
                <h3>Entertainment Programming</h3>
                <p>What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=3")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
              </div>
              <div className="row w-crow" id="c4">
                <span className="n">4</span>
                <h3>{"Job Creation & Local Economy"}</h3>
                <p>How can a sport district create 5,000 permanent jobs in a city of one million people?</p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=4")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
              </div>
              <div className="row w-crow" id="c5">
                <span className="n">5</span>
                <h3>Financial Innovation</h3>
                <p>What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=5")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
              </div>
              <div className="row w-crow" id="c6">
                <span className="n">6</span>
                <h3>{"Hospitality & Tourism Integration"}</h3>
                <p>
                  How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
                </p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=6")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
              </div>
              <div className="row w-crow" id="c7">
                <span className="n">7</span>
                <h3>{"Youth & Talent Development"}</h3>
                <p>
                  What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
                </p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=7")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
              </div>
              <div className="row w-crow" id="c8">
                <span className="n">8</span>
                <h3>{"Broadcast, Media & Content"}</h3>
                <p>
                  How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
                </p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=8")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
              </div>
              <div className="row w-crow" id="c9">
                <span className="n">9</span>
                <h3>{"Sustainability & Climate Resilience"}</h3>
                <p>
                  How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
                </p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=9")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
              </div>
              <div className="row w-crow" id="c10">
                <span className="n">10</span>
                <h3>{"Naming Rights, Sponsorship & Brand Partnerships"}</h3>
                <p>
                  What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
                </p>
                <span className="w-go">
                  {s.isOpen && (
                  <Link className="btn btn-a" href={L("/submit?c=10")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="w-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </span>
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
