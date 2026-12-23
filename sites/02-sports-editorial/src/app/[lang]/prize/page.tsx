import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "The Prize" };

export default async function PrizePage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="s-head dark has-img">
          <div className="s-bg" role="img" aria-label="Mbombela Stadium, South Africa">
            <Image src={PHOTOS.A.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap s-head-in">
            <h1>{"A global competition for Africa's sport infrastructure"}</h1>
            <p className="s-lede">
              The Africa Sport Infrastructure Innovation Prize is an annual global competition organised by African Collaborations Group (ACG), with strategic partner APO Group.
            </p>
          </div>
          <p className="s-credit">
            {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        <section className="s-score">
          <div className="wrap s-score-in">
            <div><b>10</b><span>challenges</span></div>
            <div><b>10</b><span>finalists</span></div>
            <div><b>3</b><span>finalists</span></div>
            <div><b>1</b><span>winner</span></div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap s-feature">
            <figure className="s-fig ">
              <Image src={PHOTOS.C.src} alt="Teslim Balogun Stadium, Lagos, Nigeria" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
              <figcaption>
                {"Proposed image: Teslim Balogun Stadium, Lagos, Nigeria, Vitalis Nwenyi / Unsplash "}
                <span className="x-tag">ACG approval TBC</span>
              </figcaption>
            </figure>
            <p className="s-big">
              Each year, ACG opens 10 challenge categories at the same time. Entrants respond to one or more challenges with a concept paper of up to 10 pages or a pitch deck of up to 20 slides. An independent jury selects 10 finalists, then 3 finalists, then the winner.
            </p>
          </div>
        </section>
        <section className="sec s-tight">
          <div className="wrap">
            <div className="s-row">
              <h2>Who can enter</h2>
              <div className="s-rb">
                <p className="lede">
                  Anyone aged 18 or over, anywhere in the world, as an individual or in a team of up to 5. We especially welcome entries from Africa and the diaspora, from students and early-career professionals, and from companies with technologies or models ready to deploy.
                </p>
              </div>
            </div>
            <div className="s-row">
              <h2>What we are looking for</h2>
              <div className="s-rb">
                <p className="lede">
                  Ideas that are original, commercially realistic, and suited to African cities and climates. We value evidence, numbers and a clear path to implementation over polish.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec dark">
          <div className="wrap s-split">
            <div><h2>Before you enter</h2></div>
            <div>
              <p className="lede" style={{ marginBottom: "28px" }}>
                Entering the Prize means stepping into the spotlight. Finalists and winners are showcased by APO Group to more than 450,000 journalists across 54 African markets, and the winner receives a year of free press release distribution. This is a public competition, so entries are not treated as confidential: submit ideas you are proud to see shared and talked about. You keep full ownership of your idea.
              </p>
              <Link className="btn btn-out" href={L("/rules")}>Official Rules</Link>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="band">
              <div><h2>A gateway to real projects</h2></div>
              <p>
                The Prize does not end with an announcement. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects across Africa.
              </p>
            </div>
            <figure className="s-fig s-wide">
              <Image src={PHOTOS.D.src} alt="Stade Félix Éboué" sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" />
              <figcaption>
                {"Proposed image: Stade Félix Éboué, Valdhy Mbemba / Unsplash "}
                <span className="x-tag">ACG approval TBC</span>
              </figcaption>
            </figure>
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
