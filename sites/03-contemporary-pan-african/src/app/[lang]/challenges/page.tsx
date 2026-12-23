import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Challenges" };

export default async function ChallengesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero p-head">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>10 challenges. One objective: financial sustainability.</h1>
              <p className="sub">You may respond to one challenge or several. Each response is a separate entry.</p>
            </div>
            <div className="hero-img">
              <figure className="p-arch">
                <Image src={PHOTOS.I.src} alt="Victoria Island, Lagos, Nigeria" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" loading="eager" fetchPriority="high" />
                <figcaption>
                  {"Proposed image: Victoria Island, Lagos, Nigeria, Seun Idowu / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        <nav className="p-pills" aria-label="Challenges">
          <div className="wrap">
            <a href="#c1">1</a>
            <a href="#c2">2</a>
            <a href="#c3">3</a>
            <a href="#c4">4</a>
            <a href="#c5">5</a>
            <a href="#c6">6</a>
            <a href="#c7">7</a>
            <a href="#c8">8</a>
            <a href="#c9">9</a>
            <a href="#c10">10</a>
          </div>
        </nav>
        <section className="sec ">
          <div className="wrap">
            <div className="p-chgrid">
              <article className="p-card p-ch" id="c1">
                <Image src="/art/03/c1.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">1</span>{" Revenue Innovation"}</h2>
                  <p className="p-q">How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=1")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
              <article className="p-card p-ch" id="c2">
                <Image src="/art/03/c2.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">2</span>{" Technology & Smart Districts"}</h2>
                  <p className="p-q">How can technology make a sport district smarter, greener, and more profitable?</p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=2")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
              <article className="p-card p-ch" id="c3">
                <Image src="/art/03/c3.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">3</span>{" Entertainment Programming"}</h2>
                  <p className="p-q">What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=3")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
              <article className="p-card p-ch" id="c4">
                <Image src="/art/03/c4.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">4</span>{" Job Creation & Local Economy"}</h2>
                  <p className="p-q">How can a sport district create 5,000 permanent jobs in a city of one million people?</p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=4")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
              <article className="p-card p-ch" id="c5">
                <Image src="/art/03/c5.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">5</span>{" Financial Innovation"}</h2>
                  <p className="p-q">What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=5")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
              <article className="p-card p-ch" id="c6">
                <Image src="/art/03/c6.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">6</span>{" Hospitality & Tourism Integration"}</h2>
                  <p className="p-q">
                    How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
                  </p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=6")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
              <article className="p-card p-ch" id="c7">
                <Image src="/art/03/c7.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">7</span>{" Youth & Talent Development"}</h2>
                  <p className="p-q">
                    What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
                  </p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=7")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
              <article className="p-card p-ch" id="c8">
                <Image src="/art/03/c8.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">8</span>{" Broadcast, Media & Content"}</h2>
                  <p className="p-q">
                    How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
                  </p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=8")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
              <article className="p-card p-ch" id="c9">
                <Image src="/art/03/c9.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">9</span>{" Sustainability & Climate Resilience"}</h2>
                  <p className="p-q">
                    How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
                  </p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=9")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
              <article className="p-card p-ch" id="c10">
                <Image src="/art/03/c10.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h2><span className="p-n">10</span>{" Naming Rights, Sponsorship & Brand Partnerships"}</h2>
                  <p className="p-q">
                    What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
                  </p>
                  {s.isOpen && (
                  <Link className="btn btn-lime" href={L("/submit?c=10")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="p-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="final">
          <Image src="/art/03/oval.svg" alt="" className="art p-oval" width={1600} height={900} unoptimized />
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-lime" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
