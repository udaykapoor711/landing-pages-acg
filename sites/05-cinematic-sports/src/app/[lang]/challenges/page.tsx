import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChallengeRail } from "@/mock/ChallengeRail";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Challenges" };

export default async function ChallengesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="c-frame">
          <div className="c-bg" role="img" aria-label="Victoria Island, Lagos, Nigeria">
            <Image src={PHOTOS.I.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap c-frame-in">
            <h1>10 challenges. One objective: financial sustainability.</h1>
            <p className="c-lede">You may respond to one challenge or several. Each response is a separate entry.</p>
          </div>
          <p className="c-credit">
            {"Proposed image: Victoria Island, Lagos, Nigeria, Seun Idowu / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <ChallengeRail />
        <section className="c-chsec c-shot" id="c1">
          <div className="c-bg" role="img" aria-label="Mbombela Stadium, South Africa">
            <Image src={PHOTOS.A.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">1</span>
            <div className="c-chtext">
              <h2>Revenue Innovation</h2>
              <p className="c-q">How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=1")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">
            {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="c-chsec c-shot" id="c2">
          <div className="c-bg" role="img" aria-label="Victoria Island, Lagos, Nigeria">
            <Image src={PHOTOS.I.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">2</span>
            <div className="c-chtext">
              <h2>{"Technology & Smart Districts"}</h2>
              <p className="c-q">How can technology make a sport district smarter, greener, and more profitable?</p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=2")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">
            {"Proposed image: Victoria Island, Lagos, Nigeria, Seun Idowu / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="c-chsec c-shot" id="c3">
          <div className="c-bg" role="img" aria-label="Kigali, Rwanda">
            <Image src={PHOTOS.F.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">3</span>
            <div className="c-chtext">
              <h2>Entertainment Programming</h2>
              <p className="c-q">What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=3")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">
            {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="c-chsec c-shot" id="c4">
          <div className="c-bg" role="img" aria-label="Stade Félix Éboué">
            <Image src={PHOTOS.D.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">4</span>
            <div className="c-chtext">
              <h2>{"Job Creation & Local Economy"}</h2>
              <p className="c-q">How can a sport district create 5,000 permanent jobs in a city of one million people?</p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=4")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">
            {"Proposed image: Stade Félix Éboué, Valdhy Mbemba / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="c-chsec c-shot" id="c5">
          <div className="c-bg" role="img" aria-label="Lagos, Nigeria">
            <Image src={PHOTOS.H.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">5</span>
            <div className="c-chtext">
              <h2>Financial Innovation</h2>
              <p className="c-q">What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=5")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">{"Proposed image: Lagos, Nigeria, Namnso Ukpanah / Unsplash "}<span className="x-tag">ACG approval TBC</span></p>
        </section>
        <section className="c-chsec c-shot" id="c6">
          <div className="c-bg" role="img" aria-label="Kigali Arena, Rwanda">
            <Image src={PHOTOS.E.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">6</span>
            <div className="c-chtext">
              <h2>{"Hospitality & Tourism Integration"}</h2>
              <p className="c-q">
                How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
              </p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=6")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">
            {"Proposed image: Kigali Arena, Rwanda, Ifeoluwa B. / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="c-chsec c-shot" id="c7">
          <div className="c-bg" role="img" aria-label="Teslim Balogun Stadium, Lagos, Nigeria">
            <Image src={PHOTOS.C.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">7</span>
            <div className="c-chtext">
              <h2>{"Youth & Talent Development"}</h2>
              <p className="c-q">
                What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
              </p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=7")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">
            {"Proposed image: Teslim Balogun Stadium, Lagos, Nigeria, Vitalis Nwenyi / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="c-chsec c-shot" id="c8">
          <div className="c-bg" role="img" aria-label="Kigali, Rwanda">
            <Image src={PHOTOS.F.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">8</span>
            <div className="c-chtext">
              <h2>{"Broadcast, Media & Content"}</h2>
              <p className="c-q">
                How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
              </p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=8")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">
            {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="c-chsec c-shot" id="c9">
          <div className="c-bg" role="img" aria-label="Mbombela Stadium, South Africa">
            <Image src={PHOTOS.B.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">9</span>
            <div className="c-chtext">
              <h2>{"Sustainability & Climate Resilience"}</h2>
              <p className="c-q">
                How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
              </p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=9")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">
            {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="c-chsec c-shot" id="c10">
          <div className="c-bg" role="img" aria-label="Kigali Arena, Rwanda">
            <Image src={PHOTOS.E.src} alt="" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap c-ch">
            <span className="c-outline" aria-hidden="true">10</span>
            <div className="c-chtext">
              <h2>{"Naming Rights, Sponsorship & Brand Partnerships"}</h2>
              <p className="c-q">
                What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
              </p>
              {s.isOpen && (
              <Link className="btn btn-a" href={L("/submit?c=10")}>Enter this challenge</Link>
              )}
              {!s.isOpen && (
              <span className="c-small"><span className="tbc">Closed-state behaviour TBC</span></span>
              )}
            </div>
          </div>
          <p className="c-credit">
            {"Proposed image: Kigali Arena, Rwanda, Ifeoluwa B. / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="closing c-closing">
          <div className="c-back">
            <Image src={PHOTOS.B.src} alt="Mbombela Stadium, South Africa" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-a" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
