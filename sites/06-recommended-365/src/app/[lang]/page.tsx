import Link from "next/link";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { pageCtx } from "@/mock/state";

export default async function HomePage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main id="main" className="x-home">
        {" "}
        <section className="hero dark">
          {" "}
          <div className="wrap">
            {" "}
            <h1>Build the future of sport in Africa.</h1>
            {" "}
            <p className="lede">
              {"The Africa Sport Infrastructure Innovation Prize invites the world's boldest thinkers to solve 10 challenges facing sport and entertainment districts across Africa. Grand prize: USD "}
              <span className="tbc">[amount]</span>
            </p>
            {" "}
            <div className="ctas">
              <Link className={"btn btn-flood" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
              <Link className="btn btn-line" href={L("/challenges")}>Explore the challenges</Link>
            </div>
            {" "}
            <div className="year-wrap">
              {" "}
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
              {" "}
              <div className="year-legend">
                {" "}
                <span className="k">
                  <span className="sw" style={{ background: "var(--flood)" } as React.CSSProperties}></span>
                  <b>25</b>
                  <span>days used</span>
                </span>
                {" "}
                <span className="k">
                  <span className="sw" style={{ background: "#2C5A40" }}></span>
                  <b>340</b>
                  <span>days empty</span>
                </span>
                {" "}
                {s.isOpen && (
                <div className="countdown">
                  <b>{days}</b>
                  <span>{"Submissions close in "}<span>{days}</span>{" days ("}<span className="tbc">15 April 2027</span>)</span>
                </div>
                )}
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec">
          {" "}
          <div className="wrap cols">
            {" "}
            <h2>Why this prize</h2>
            {" "}
            <div className="prose">
              {" "}
              <p className="lede">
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
        <section className="sec">
          {" "}
          <div className="wrap cols">
            {" "}
            <h2>A gateway to real projects</h2>
            {" "}
            <div>
              <p className="lede">
                ACG is developing integrated sport and entertainment districts across Africa. The Prize is how we find the ideas, partners and talent to shape them. The winner, the finalists and other standout entrants may be invited to work with ACG on real projects.
              </p>
              <figure className="home-fig">
                <Image src={PHOTOS.C.src} alt="Teslim Balogun Stadium, Lagos, Nigeria" className="home-photo" style={{ aspectRatio: "21/9" }} sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" loading="eager" fetchPriority="high" />
                <figcaption>
                  {"Proposed image: Teslim Balogun Stadium, Lagos, Nigeria, Vitalis Nwenyi / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </figcaption>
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
            <div className="cols">
              <h2>10 challenges, one goal</h2>
              <p className="lede">
                Every challenge points to the same objective: sport and entertainment infrastructure in Africa that is financially sustainable.
              </p>
            </div>
            {" "}
            <div className="tiles">
              <Link className="tile" href={L("/challenges#c1")}>
                <Image src="/art/06/c1.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">1</span>
                <h3>Revenue Innovation</h3>
              </Link>
              <Link className="tile" href={L("/challenges#c2")}>
                <Image src="/art/06/c2.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">2</span>
                <h3>{"Technology & Smart Districts"}</h3>
              </Link>
              <Link className="tile" href={L("/challenges#c3")}>
                <Image src="/art/06/c3.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">3</span>
                <h3>Entertainment Programming</h3>
              </Link>
              <Link className="tile" href={L("/challenges#c4")}>
                <Image src="/art/06/c4.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">4</span>
                <h3>{"Job Creation & Local Economy"}</h3>
              </Link>
              <Link className="tile" href={L("/challenges#c5")}>
                <Image src="/art/06/c5.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">5</span>
                <h3>Financial Innovation</h3>
              </Link>
              <Link className="tile" href={L("/challenges#c6")}>
                <Image src="/art/06/c6.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">6</span>
                <h3>{"Hospitality & Tourism Integration"}</h3>
              </Link>
              <Link className="tile" href={L("/challenges#c7")}>
                <Image src="/art/06/c7.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">7</span>
                <h3>{"Youth & Talent Development"}</h3>
              </Link>
              <Link className="tile" href={L("/challenges#c8")}>
                <Image src="/art/06/c8.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">8</span>
                <h3>{"Broadcast, Media & Content"}</h3>
              </Link>
              <Link className="tile" href={L("/challenges#c9")}>
                <Image src="/art/06/c9.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">9</span>
                <h3>{"Sustainability & Climate Resilience"}</h3>
              </Link>
              <Link className="tile" href={L("/challenges#c10")}>
                <Image src="/art/06/c10.svg" alt="" className="art" width={620} height={486} unoptimized />
                <span className="n">10</span>
                <h3>{"Naming Rights, Sponsorship & Brand Partnerships"}</h3>
              </Link>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec dark">
          {" "}
          <div className="wrap rewards">
            {" "}
            <div>
              <h2>What winners receive</h2>
              <p className="amt">{"USD "}<span className="tbc">[amount]</span></p>
            </div>
            {" "}
            <ul className="rlist">
              <li>{"Grand prize of USD "}<span className="tbc">[amount]</span></li>
              <li>One year of free press release distribution by APO Group for the winner</li>
              <li>A speaking invitation to World Football Summit Africa, all expenses paid</li>
              <li>
                {"Continental visibility through APO Group's network of more than 450,000 journalists across 54 African markets"}
              </li>
              <li>The opportunity to explore taking the idea forward with ACG on its projects</li>
            </ul>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec">
          {" "}
          <div className="wrap">
            {" "}
            <h2>Judged by an independent international jury</h2>
            {" "}
            <div className="chair">
              {" "}
              <div className="prose">
                {" "}
                {s.chairPublished && (
                <p className="lede">
                  {"Entries are assessed by an independent international jury chaired by Fatma Samoura, Former Secretary General of FIFA (2016 to 2023) and Senate Member of the Fédération Internationale de l'Automobile (FIA). Jurors are drawn exclusively from ACG's Advisory Board and bring expertise from sport, government, finance, infrastructure, academia and business, in Africa and beyond."}
                </p>
                )}
                {" "}
                {!s.chairPublished && (
                <p className="lede">
                  <span className="tbc">Pre-chair version of this paragraph TBC</span>
                  {" — the chair's name appears from "}
                  <span className="tbc">3 March 2027</span>
                  .
                </p>
                )}
                {" "}
                <Link className="btn btn-line" href={L("/jury")}>Meet the jury</Link>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
      </main>
      <section className="closing" id="closing">
        {" "}
        <div className="wrap">
          {" "}
          <h2>Build the future of sport in Africa.</h2>
          {" "}
          <Link className={"btn btn-flood" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          {" "}
        </div>
        {" "}
      </section>
    </>
  );
}
