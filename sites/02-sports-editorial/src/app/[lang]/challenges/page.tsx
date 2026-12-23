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
        <section className="s-head dark has-img">
          <div className="s-bg" role="img" aria-label="Stade Félix Éboué">
            <Image src={PHOTOS.D.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap s-head-in">
            <h1>10 challenges. One objective: financial sustainability.</h1>
            <p className="s-lede">You may respond to one challenge or several. Each response is a separate entry.</p>
          </div>
          <p className="s-credit">
            {"Proposed image: Stade Félix Éboué, Valdhy Mbemba / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <nav className="s-chipnav" aria-label="Challenges">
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
        <section className="sec">
          <div className="wrap s-cards">
            <article className="s-card s-wide-card" id="c1">
              <div className="s-media">
                <Image src={PHOTOS.A.src} alt="" sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" />
                <span className="s-mc">
                  {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </span>
                <em>1</em>
              </div>
              <div className="s-cb">
                <h2>Revenue Innovation</h2>
                <blockquote>How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=1")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
            <article className="s-card" id="c2">
              <div className="s-media">
                <Image src={PHOTOS.I.src} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
                <span className="s-mc">
                  {"Proposed image: Victoria Island, Lagos, Nigeria, Seun Idowu / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </span>
                <em>2</em>
              </div>
              <div className="s-cb">
                <h2>{"Technology & Smart Districts"}</h2>
                <blockquote>How can technology make a sport district smarter, greener, and more profitable?</blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=2")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
            <article className="s-card" id="c3">
              <div className="s-media">
                <Image src={PHOTOS.F.src} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
                <span className="s-mc">
                  {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </span>
                <em>3</em>
              </div>
              <div className="s-cb">
                <h2>Entertainment Programming</h2>
                <blockquote>What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=3")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
            <article className="s-card" id="c4">
              <div className="s-media">
                <Image src={PHOTOS.D.src} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
                <span className="s-mc">
                  {"Proposed image: Stade Félix Éboué, Valdhy Mbemba / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </span>
                <em>4</em>
              </div>
              <div className="s-cb">
                <h2>{"Job Creation & Local Economy"}</h2>
                <blockquote>How can a sport district create 5,000 permanent jobs in a city of one million people?</blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=4")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
            <article className="s-card" id="c5">
              <div className="s-media">
                <Image src={PHOTOS.H.src} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
                <span className="s-mc">{"Proposed image: Lagos, Nigeria, Namnso Ukpanah / Unsplash "}<span className="x-tag">ACG approval TBC</span></span>
                <em>5</em>
              </div>
              <div className="s-cb">
                <h2>Financial Innovation</h2>
                <blockquote>What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=5")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
            <article className="s-card" id="c6">
              <div className="s-media">
                <Image src={PHOTOS.E.src} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
                <span className="s-mc">
                  {"Proposed image: Kigali Arena, Rwanda, Ifeoluwa B. / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </span>
                <em>6</em>
              </div>
              <div className="s-cb">
                <h2>{"Hospitality & Tourism Integration"}</h2>
                <blockquote>
                  How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
                </blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=6")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
            <article className="s-card" id="c7">
              <div className="s-media">
                <Image src={PHOTOS.C.src} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
                <span className="s-mc">
                  {"Proposed image: Teslim Balogun Stadium, Lagos, Nigeria, Vitalis Nwenyi / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </span>
                <em>7</em>
              </div>
              <div className="s-cb">
                <h2>{"Youth & Talent Development"}</h2>
                <blockquote>
                  What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
                </blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=7")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
            <article className="s-card" id="c8">
              <div className="s-media">
                <Image src={PHOTOS.F.src} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
                <span className="s-mc">
                  {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </span>
                <em>8</em>
              </div>
              <div className="s-cb">
                <h2>{"Broadcast, Media & Content"}</h2>
                <blockquote>
                  How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
                </blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=8")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
            <article className="s-card" id="c9">
              <div className="s-media">
                <Image src={PHOTOS.B.src} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
                <span className="s-mc">
                  {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </span>
                <em>9</em>
              </div>
              <div className="s-cb">
                <h2>{"Sustainability & Climate Resilience"}</h2>
                <blockquote>
                  How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
                </blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=9")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
            <article className="s-card s-wide-card" id="c10">
              <div className="s-media">
                <Image src={PHOTOS.E.src} alt="" sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" />
                <span className="s-mc">
                  {"Proposed image: Kigali Arena, Rwanda, Ifeoluwa B. / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </span>
                <em>10</em>
              </div>
              <div className="s-cb">
                <h2>{"Naming Rights, Sponsorship & Brand Partnerships"}</h2>
                <blockquote>
                  What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
                </blockquote>
                {s.isOpen && (
                <Link className="btn btn-lime" href={L("/submit?c=10")}>Enter this challenge</Link>
                )}
                {!s.isOpen && (
                <span className="s-small"><span className="tbc">Closed-state behaviour TBC</span></span>
                )}
              </div>
            </article>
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
