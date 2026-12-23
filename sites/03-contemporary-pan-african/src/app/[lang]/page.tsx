import Link from "next/link";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export default async function HomePage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-home">
        {" "}
        <section className="hero on-dark">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          {" "}
          <div className="wrap hero-grid">
            {" "}
            <div className="hero-copy">
              {" "}
              <h1>Build the future of sport in Africa.</h1>
              {" "}
              <p className="sub">
                {"The Africa Sport Infrastructure Innovation Prize invites the world's boldest thinkers to solve 10 challenges facing sport and entertainment districts across Africa. Grand prize: USD "}
                <span className="tbc">[amount]</span>
              </p>
              {" "}
              <div className="ctas">
                <Link className={"btn btn-lime" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
                <Link className="btn btn-line" href={L("/challenges")}>Explore the challenges</Link>
              </div>
              {" "}
              <div className="count">
                <b>{days}</b>
                <span>{"Submissions close in "}<span>{days}</span>{" days ("}<span className="tbc">15 April 2027</span>)</span>
              </div>
              {" "}
            </div>
            {" "}
            <div className="hero-img">
              <figure className="hero-arch">
                <Image src={PHOTOS.H.src} alt="Lagos, Nigeria" className="home-photo" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" loading="eager" fetchPriority="high" />
                <figcaption>{"Proposed image: Lagos, Nigeria, Namnso Ukpanah / Unsplash "}<span className="x-tag">ACG approval TBC</span></figcaption>
              </figure>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec">
          {" "}
          <div className="wrap">
            {" "}
            <div className="year" data-year="" aria-label="365 days in a year; 25 highlighted as days a standalone stadium is used" role="img">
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
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
              <i className=""></i>
            </div>
            {" "}
            <div className="yl"><span><b>25</b>{" days used"}</span><span><b>340</b>{" days empty"}</span></div>
            {" "}
          </div>
          {" "}
          <div className="wrap two">
            {" "}
            <h2>Why this prize</h2>
            {" "}
            <div className="prose">
              {" "}
              <p>
                {"Africa's sports economy is projected to reach USD 20 billion by 2035. Yet the continent continues to build standalone stadiums used 25 days a year and empty for the remaining 340."}
              </p>
              {" "}
              <p className="failed">The model has failed.</p>
              {" "}
              <p>
                What Africa needs is integrated sport and entertainment districts designed to operate 365 days a year, financially self-sustaining, and capable of generating revenue, jobs, and lasting economic impact. The Africa Sport Infrastructure Innovation Prize exists to accelerate that transition.
              </p>
              {" "}
              <p>
                The Africa Sport Infrastructure Innovation Prize invites entrepreneurs, architects, planners, technologists, academics and students anywhere in the world to bring the ideas that will make that happen.
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="p-gate">
          <Image src="/art/03/finish.svg" alt="" className="art p-fill" width={1600} height={520} unoptimized />
          {" "}
          <div className="wrap">
            <div className="terra-band">
              <h2 style={{ margin: "0" }}>A gateway to real projects</h2>
              <p>
                ACG is developing integrated sport and entertainment districts across Africa. The Prize is how we find the ideas, partners and talent to shape them. The winner, the finalists and other standout entrants may be invited to work with ACG on real projects.
              </p>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec" id="challenges">
          {" "}
          <div className="wrap">
            {" "}
            <h2>10 challenges, one goal</h2>
            {" "}
            <p style={{ fontSize: "20px", maxWidth: "56ch" }}>
              Every challenge points to the same objective: sport and entertainment infrastructure in Africa that is financially sustainable.
            </p>
            {" "}
            <div className="cards" data-challenges="">
              <Link className="card" href={L("/challenges#c1")}>
                <Image src="/art/03/c1.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">1</span>{" Revenue Innovation"}</h3>
                  <p>How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c2")}>
                <Image src="/art/03/c2.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">2</span>{" Technology & Smart Districts"}</h3>
                  <p>How can technology make a sport district smarter, greener, and more profitable?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c3")}>
                <Image src="/art/03/c3.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">3</span>{" Entertainment Programming"}</h3>
                  <p>What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c4")}>
                <Image src="/art/03/c4.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">4</span>{" Job Creation & Local Economy"}</h3>
                  <p>How can a sport district create 5,000 permanent jobs in a city of one million people?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c5")}>
                <Image src="/art/03/c5.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">5</span>{" Financial Innovation"}</h3>
                  <p>What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c6")}>
                <Image src="/art/03/c6.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">6</span>{" Hospitality & Tourism Integration"}</h3>
                  <p>
                    How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c7")}>
                <Image src="/art/03/c7.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">7</span>{" Youth & Talent Development"}</h3>
                  <p>
                    What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c8")}>
                <Image src="/art/03/c8.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">8</span>{" Broadcast, Media & Content"}</h3>
                  <p>
                    How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c9")}>
                <Image src="/art/03/c9.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">9</span>{" Sustainability & Climate Resilience"}</h3>
                  <p>
                    How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c10")}>
                <Image src="/art/03/c10.svg" alt="" className="art" width={600} height={400} unoptimized />
                <div className="in">
                  <h3><span className="n">10</span>{" Naming Rights, Sponsorship & Brand Partnerships"}</h3>
                  <p>
                    What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <div className="motif lime" aria-hidden="true" style={{ backgroundColor: "var(--green)" } as React.CSSProperties}></div>
        {" "}
        <section className="sec on-dark" id="prizes">
          {" "}
          <div className="wrap">
            {" "}
            <h2>What winners receive</h2>
            {" "}
            <div className="rw">
              {" "}
              <div className="hero-r">
                <span>Grand prize of</span>
                <span className="amt">{"USD "}<span className="tbc">[amount]</span></span>
              </div>
              {" "}
              <div>
                {"Continental visibility through APO Group's network of more than 450,000 journalists across 54 African markets"}
              </div>
              {" "}
              <div>One year of free press release distribution by APO Group for the winner</div>
              {" "}
              <div>A speaking invitation to World Football Summit Africa, all expenses paid</div>
              {" "}
              <div>The opportunity to explore taking the idea forward with ACG on its projects</div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec" id="jury">
          {" "}
          <div className="wrap jury">
            {" "}
            <div className="prose">
              {" "}
              <h2>Judged by an independent international jury</h2>
              {" "}
              <p style={{ fontSize: "19px" }}>
                {"Entries are assessed by an independent international jury chaired by Fatma Samoura, Former Secretary General of FIFA (2016 to 2023) and Senate Member of the Fédération Internationale de l'Automobile (FIA). Jurors are drawn exclusively from ACG's Advisory Board and bring expertise from sport, government, finance, infrastructure, academia and business, in Africa and beyond."}
              </p>
              {" "}
              <p style={{ fontSize: "14px", color: "var(--muted)" } as React.CSSProperties}>{"The chair's name appears from "}<span className="tbc">3 March 2027</span>.</p>
              {" "}
              <Link className="btn btn-terra" href={L("/jury")}>Meet the jury</Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="final on-dark">
          <Image src="/art/03/oval.svg" alt="" className="art p-oval" width={1600} height={900} unoptimized />
          {" "}
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-lime" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
          {" "}
        </section>
        {" "}
        <div className="motif" aria-hidden="true" style={{ backgroundColor: "var(--green)" } as React.CSSProperties}></div>
        {" "}
      </main>
    </>
  );
}
