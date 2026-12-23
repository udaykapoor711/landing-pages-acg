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
        <section className="hero w-head">
          <div className="wrap g">
            <h1>{"A global competition for Africa's sport infrastructure"}</h1>
            <div className="w-sub">
              <p className="sub">
                The Africa Sport Infrastructure Innovation Prize is an annual global competition organised by African Collaborations Group (ACG), with strategic partner APO Group.
              </p>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <p className="w-lede">
                Each year, ACG opens 10 challenge categories at the same time. Entrants respond to one or more challenges with a concept paper of up to 10 pages or a pitch deck of up to 20 slides. An independent jury selects 10 finalists, narrows them down to the top 3, then chooses the winner.
              </p>
              <div className="w-stages">
                <div style={{ "--n": "10" } as React.CSSProperties}><b>10</b><span>challenges</span></div>
                <div style={{ "--n": "10" } as React.CSSProperties}><b>10</b><span>finalists</span></div>
                <div style={{ "--n": "3" } as React.CSSProperties}><b>3</b><span>top finalists</span></div>
                <div style={{ "--n": "1" } as React.CSSProperties}><b>1</b><span>winner</span></div>
              </div>
            </div>
          </div>
        </section>
        <section className="sec w-figsec">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <figure className="w-fig">
                <Image src={PHOTOS.F.src} alt="Kigali, Rwanda" style={{ aspectRatio: "21/9" }} sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" loading="eager" fetchPriority="high" />
                <figcaption>
                  {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h2>Who can enter</h2>
              <div className="prose">
                <p>
                  Anyone aged 18 or over, anywhere in the world, as an individual or in a team of up to 5. We especially welcome entries from Africa and the diaspora, from students and early-career professionals, and from companies with technologies or models ready to deploy.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h2>What we are looking for</h2>
              <div className="prose">
                <p>
                  Ideas that are original, commercially realistic, and suited to African cities and climates. We value evidence, numbers and a clear path to implementation over polish.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h2>Before you enter</h2>
              <div className="prose">
                <p>
                  Entering the Prize means stepping into the spotlight. Finalists and winners are showcased by APO Group to more than 450,000 journalists across 54 African markets, and the winner receives a year of free press release distribution. This is a public competition, so entries are not treated as confidential: submit ideas you are proud to see shared and talked about. You keep full ownership of your idea.
                </p>
              </div>
              <Link className="btn btn-i" href={L("/rules")}>Official Rules</Link>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap g">
            <div className="label"></div>
            <div className="content">
              <h2>A gateway to real projects</h2>
              <div className="prose">
                <p>
                  The Prize does not end with an announcement. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects across Africa.
                </p>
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
