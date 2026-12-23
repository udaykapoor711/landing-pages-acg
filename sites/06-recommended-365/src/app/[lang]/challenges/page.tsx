import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { JumpSelect } from "@/mock/Interactive";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Challenges" };

export default async function ChallengesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="page-head dark">
          <div className="wrap r-headgrid">
            <div>
              <h1>10 challenges. One objective: financial sustainability.</h1>
              <p className="lede">You may respond to one challenge or several. Each response is a separate entry.</p>
            </div>
            <div className="r-headpic">
              <Image src="/art/06/c1.svg" alt="" className="art" width={620} height={486} unoptimized />
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div>
              <div className="jump">
                <label className="small muted" htmlFor="jump">Jump to a challenge</label>
                <JumpSelect id="jump">
                  <option value="1">1. Revenue Innovation</option>
                  <option value="2">{"2. Technology & Smart Districts"}</option>
                  <option value="3">3. Entertainment Programming</option>
                  <option value="4">{"4. Job Creation & Local Economy"}</option>
                  <option value="5">5. Financial Innovation</option>
                  <option value="6">{"6. Hospitality & Tourism Integration"}</option>
                  <option value="7">{"7. Youth & Talent Development"}</option>
                  <option value="8">{"8. Broadcast, Media & Content"}</option>
                  <option value="9">{"9. Sustainability & Climate Resilience"}</option>
                  <option value="10">{"10. Naming Rights, Sponsorship & Brand Partnerships"}</option>
                </JumpSelect>
              </div>
              <article className="ch-block" id="c1">
                <span className="n">1</span>
                <div>
                  <h2>Revenue Innovation</h2>
                  <blockquote>How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=1")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c1.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
              <article className="ch-block" id="c2">
                <span className="n">2</span>
                <div>
                  <h2>{"Technology & Smart Districts"}</h2>
                  <blockquote>How can technology make a sport district smarter, greener, and more profitable?</blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=2")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c2.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
              <article className="ch-block" id="c3">
                <span className="n">3</span>
                <div>
                  <h2>Entertainment Programming</h2>
                  <blockquote>What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=3")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c3.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
              <article className="ch-block" id="c4">
                <span className="n">4</span>
                <div>
                  <h2>{"Job Creation & Local Economy"}</h2>
                  <blockquote>How can a sport district create 5,000 permanent jobs in a city of one million people?</blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=4")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c4.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
              <article className="ch-block" id="c5">
                <span className="n">5</span>
                <div>
                  <h2>Financial Innovation</h2>
                  <blockquote>What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=5")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c5.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
              <article className="ch-block" id="c6">
                <span className="n">6</span>
                <div>
                  <h2>{"Hospitality & Tourism Integration"}</h2>
                  <blockquote>
                    How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
                  </blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=6")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c6.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
              <article className="ch-block" id="c7">
                <span className="n">7</span>
                <div>
                  <h2>{"Youth & Talent Development"}</h2>
                  <blockquote>
                    What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
                  </blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=7")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c7.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
              <article className="ch-block" id="c8">
                <span className="n">8</span>
                <div>
                  <h2>{"Broadcast, Media & Content"}</h2>
                  <blockquote>
                    How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
                  </blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=8")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c8.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
              <article className="ch-block" id="c9">
                <span className="n">9</span>
                <div>
                  <h2>{"Sustainability & Climate Resilience"}</h2>
                  <blockquote>
                    How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
                  </blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=9")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c9.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
              <article className="ch-block" id="c10">
                <span className="n">10</span>
                <div>
                  <h2>{"Naming Rights, Sponsorship & Brand Partnerships"}</h2>
                  <blockquote>
                    What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
                  </blockquote>
                  {s.isOpen && (
                  <Link className="btn btn-flood" href={L("/submit?c=10")}>Enter this challenge</Link>
                  )}
                  {!s.isOpen && (
                  <span className="small muted"><span className="tbc">Closed-state behaviour TBC</span></span>
                  )}
                  <Image src="/art/06/c10.svg" alt="" className="art r-chimg" width={620} height={486} unoptimized />
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="closing">
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-flood" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
