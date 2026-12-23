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
        <section className="a-head">
          <div className="wrap grid">
            <div className="a-head-copy">
              <h1>{"A global competition for Africa's sport infrastructure"}</h1>
              <p className="sub">
                The Africa Sport Infrastructure Innovation Prize is an annual global competition organised by African Collaborations Group (ACG), with strategic partner APO Group.
              </p>
            </div>
            <div className="a-head-img">
              <figure className="a-plate">
                <Image src={PHOTOS.C.src} alt="Teslim Balogun Stadium, Lagos, Nigeria" style={{ aspectRatio: "7/6" }} sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" loading="eager" fetchPriority="high" />
                <figcaption className="caption">
                  <span>Teslim Balogun Stadium, Lagos, Nigeria, existing venue, not an ACG project</span>
                  <span>{"Vitalis Nwenyi / Unsplash, proposed "}<span className="x-tag">ACG approval TBC</span></span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2><span className="x-tag">section heading TBC</span></h2></div>
            <div className="sec-body">
              <p className="pull">
                Each year, ACG opens 10 challenge categories at the same time. Entrants respond to one or more challenges with a concept paper of up to 10 pages or a pitch deck of up to 20 slides. An independent jury selects 10 finalists, then 3 finalists, then the winner.
              </p>
              <div className="metrics">
                <div className="metric"><b>10</b><span>challenges</span></div>
                <div className="metric"><b>10</b><span>finalists</span></div>
                <div className="metric"><b>3</b><span>finalists</span></div>
                <div className="metric"><b>1</b><span>winner</span></div>
              </div>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>Who can enter</h2></div>
            <div className="sec-body">
              <div className="prose">
                <p className="a-lede">
                  Anyone aged 18 or over, anywhere in the world, as an individual or in a team of up to 5. We especially welcome entries from Africa and the diaspora, from students and early-career professionals, and from companies with technologies or models ready to deploy.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>What we are looking for</h2></div>
            <div className="sec-body">
              <div className="prose">
                <p className="a-lede">
                  Ideas that are original, commercially realistic, and suited to African cities and climates. We value evidence, numbers and a clear path to implementation over polish.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>Before you enter</h2></div>
            <div className="sec-body">
              <div className="prose">
                <p className="a-lede">
                  Entering the Prize means stepping into the spotlight. Finalists and winners are showcased by APO Group to more than 450,000 journalists across 54 African markets, and the winner receives a year of free press release distribution. This is a public competition, so entries are not treated as confidential: submit ideas you are proud to see shared and talked about. You keep full ownership of your idea.
                </p>
              </div>
              <Link className="btn btn-ghost" href={L("/rules")}>Official Rules</Link>
            </div>
          </div>
        </section>
        <section className="block pano">
          <div className="wrap">
            <figure className="a-plate">
              <Image src={PHOTOS.D.src} alt="Stade Félix Éboué" style={{ aspectRatio: "21/8" }} sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" />
              <figcaption className="caption">
                <span>Stade Félix Éboué, existing venue, not an ACG project</span>
                <span>{"Valdhy Mbemba / Unsplash, proposed "}<span className="x-tag">ACG approval TBC</span></span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>A gateway to real projects</h2></div>
            <div className="sec-body">
              <div className="prose">
                <p className="a-lede">
                  The Prize does not end with an announcement. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects across Africa.
                </p>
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
