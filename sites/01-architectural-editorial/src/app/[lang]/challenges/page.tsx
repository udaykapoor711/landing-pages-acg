import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Challenges" };

export default async function ChallengesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="a-head a-drawn">
          <div className="wrap grid">
            <div className="a-head-copy">
              <h1>10 challenges. One objective: financial sustainability.</h1>
              <p className="sub">You may respond to one challenge or several. Each response is a separate entry.</p>
            </div>
            <div className="a-head-img">
              <figure className="a-plate">
                <Image src="/art/01/district.svg" alt="" className="art" width={1600} height={800} unoptimized />
                <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="a-contents">
          <div className="wrap">
            <div className="index" style={{ marginTop: "0" }}>
              <a className="entry" href="#c1">
                <span className="n">1</span>
                <h3>Revenue Innovation</h3>
                <p>How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</p>
              </a>
              <a className="entry" href="#c2">
                <span className="n">2</span>
                <h3>{"Technology & Smart Districts"}</h3>
                <p>How can technology make a sport district smarter, greener, and more profitable?</p>
              </a>
              <a className="entry" href="#c3">
                <span className="n">3</span>
                <h3>Entertainment Programming</h3>
                <p>What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</p>
              </a>
              <a className="entry" href="#c4">
                <span className="n">4</span>
                <h3>{"Job Creation & Local Economy"}</h3>
                <p>How can a sport district create 5,000 permanent jobs in a city of one million people?</p>
              </a>
              <a className="entry" href="#c5">
                <span className="n">5</span>
                <h3>Financial Innovation</h3>
                <p>What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</p>
              </a>
              <a className="entry" href="#c6">
                <span className="n">6</span>
                <h3>{"Hospitality & Tourism Integration"}</h3>
                <p>
                  How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
                </p>
              </a>
              <a className="entry" href="#c7">
                <span className="n">7</span>
                <h3>{"Youth & Talent Development"}</h3>
                <p>
                  What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
                </p>
              </a>
              <a className="entry" href="#c8">
                <span className="n">8</span>
                <h3>{"Broadcast, Media & Content"}</h3>
                <p>
                  How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
                </p>
              </a>
              <a className="entry" href="#c9">
                <span className="n">9</span>
                <h3>{"Sustainability & Climate Resilience"}</h3>
                <p>
                  How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
                </p>
              </a>
              <a className="entry" href="#c10">
                <span className="n">10</span>
                <h3>{"Naming Rights, Sponsorship & Brand Partnerships"}</h3>
                <p>
                  What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
                </p>
              </a>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c1">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">1.</span>{" Revenue Innovation"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=1")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c1.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c2">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">2.</span>{" Technology & Smart Districts"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">How can technology make a sport district smarter, greener, and more profitable?</p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=2")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c2.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c3">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">3.</span>{" Entertainment Programming"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=3")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c3.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c4">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">4.</span>{" Job Creation & Local Economy"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">How can a sport district create 5,000 permanent jobs in a city of one million people?</p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=4")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c4.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c5">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">5.</span>{" Financial Innovation"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=5")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c5.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c6">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">6.</span>{" Hospitality & Tourism Integration"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">
                How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
              </p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=6")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c6.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c7">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">7.</span>{" Youth & Talent Development"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">
                What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
              </p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=7")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c7.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c8">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">8.</span>{" Broadcast, Media & Content"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">
                How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
              </p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=8")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c8.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c9">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">9.</span>{" Sustainability & Climate Resilience"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">
                How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
              </p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=9")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c9.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="block a-chapter" id="c10">
          <div className="wrap grid">
            <div className="sec-head">
              <h2><span className="a-num">10.</span>{" Naming Rights, Sponsorship & Brand Partnerships"}</h2>
            </div>
            <div className="sec-body">
              <p className="pull">
                What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
              </p>
              {s.isOpen && (
              <Link className="btn btn-primary" href={L("/submit?c=10")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="a-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
              <div className="a-chplate">
                <figure className="a-plate">
                  <Image src="/art/01/c10.svg" alt="" className="art" width={960} height={540} unoptimized />
                  <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <section className="closing">
          <div className="wrap grid">
            <h2>Build the future of sport in Africa.</h2>
            <div className="act">
              <Link className={"btn" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
