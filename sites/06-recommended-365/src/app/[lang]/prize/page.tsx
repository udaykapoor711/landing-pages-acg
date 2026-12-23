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
        <section className="page-head dark">
          <div className="wrap">
            <div>
              <h1>{"A global competition for Africa's sport infrastructure"}</h1>
              <p className="lede">
                The Africa Sport Infrastructure Innovation Prize is an annual global competition organised by African Collaborations Group (ACG), with strategic partner APO Group.
              </p>
            </div>
          </div>
        </section>
        <section className="sec r-yearsec">
          <div className="wrap">
            <div className="year" role="img" aria-label="365 days of a year. 25 are lit: the days a standalone stadium is used. 340 are empty.">
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
            </div>
            <div className="year-legend">
              <span className="k">
                <span className="sw" style={{ background: "var(--flood)" } as React.CSSProperties}></span>
                <b>25</b>
                <span>days used</span>
              </span>
              <span className="k">
                <span className="sw" style={{ background: "#2C5A40" }}></span>
                <b>340</b>
                <span>days empty</span>
              </span>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap cols">
            <figure className="r-fig ">
              <Image src={PHOTOS.C.src} alt="Teslim Balogun Stadium, Lagos, Nigeria" style={{ aspectRatio: "4/5" }} sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" loading="eager" fetchPriority="high" />
              <figcaption>
                {"Proposed image: Teslim Balogun Stadium, Lagos, Nigeria, Vitalis Nwenyi / Unsplash "}
                <span className="x-tag">ACG approval TBC</span>
              </figcaption>
            </figure>
            <div>
              <p className="lede r-big">
                Each year, ACG opens 10 challenge categories at the same time. Entrants respond to one or more challenges with a concept paper of up to 10 pages or a pitch deck of up to 20 slides. An independent jury selects 10 finalists, then 3 finalists, then the winner.
              </p>
              <div className="year-legend r-score">
                <span className="k"><b>10</b><span>challenges</span></span>
                <span className="k"><b>10</b><span>finalists</span></span>
                <span className="k"><b>3</b><span>finalists</span></span>
                <span className="k"><b>1</b><span>winner</span></span>
              </div>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap cols">
            <h2>Who can enter</h2>
            <div>
              <p className="lede">
                Anyone aged 18 or over, anywhere in the world, as an individual or in a team of up to 5. We especially welcome entries from Africa and the diaspora, from students and early-career professionals, and from companies with technologies or models ready to deploy.
              </p>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap cols">
            <h2>What we are looking for</h2>
            <div>
              <p className="lede">
                Ideas that are original, commercially realistic, and suited to African cities and climates. We value evidence, numbers and a clear path to implementation over polish.
              </p>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap cols">
            <h2>Before you enter</h2>
            <div>
              <div>
                <p className="lede" style={{ marginBottom: "16px" }}>
                  Entering the Prize means stepping into the spotlight. Finalists and winners are showcased by APO Group to more than 450,000 journalists across 54 African markets, and the winner receives a year of free press release distribution. This is a public competition, so entries are not treated as confidential: submit ideas you are proud to see shared and talked about. You keep full ownership of your idea.
                </p>
                <Link className="btn btn-ghost" href={L("/rules")}>Official Rules</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap cols">
            <h2>A gateway to real projects</h2>
            <div>
              <p className="lede" style={{ marginBottom: "28px" }}>
                The Prize does not end with an announcement. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects across Africa.
              </p>
              <figure className="r-fig ">
                <Image src={PHOTOS.D.src} alt="Stade Félix Éboué" style={{ aspectRatio: "21/9" }} sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" />
                <figcaption>
                  {"Proposed image: Stade Félix Éboué, Valdhy Mbemba / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </figcaption>
              </figure>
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
