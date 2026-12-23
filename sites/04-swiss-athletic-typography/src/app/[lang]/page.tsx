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
        <section className="hero">
          {" "}
          <div className="wrap g">
            {" "}
            <h1>Build the future of sport in Africa.</h1>
            {" "}
            <p className="sub">
              {"The Africa Sport Infrastructure Innovation Prize invites the world's boldest thinkers to solve 10 challenges facing sport and entertainment districts across Africa. Grand prize: USD "}
              <span className="tbc">[amount]</span>
            </p>
            {" "}
            <div className="ctas">
              <Link className={"btn btn-i" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
              <Link className="btn" href={L("/challenges")}>Explore the challenges</Link>
            </div>
            {" "}
            <div className="hero-num">
              {" "}
              <div>
                <div className="ten" aria-hidden="true">10</div>
                <p className="lab">challenges facing sport and entertainment districts across Africa</p>
              </div>
              {" "}
              <div className="cd">
                <b>{days}</b>
                <p>{"Submissions close in "}<span>{days}</span>{" days ("}<span className="tbc">15 April 2027</span>), 23:59 GMT</p>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="w-year" role="img" aria-label="Of 365 days, 25 used and 340 empty">
          <div className="u"><b>25</b><span>days used</span></div>
          <div className="e"><b>340</b><span>days empty</span></div>
        </section>
        {" "}
        <section className="sec">
          {" "}
          <div className="wrap g">
            {" "}
            <div className="label"></div>
            {" "}
            <div className="content">
              {" "}
              <h2>Why this prize</h2>
              {" "}
              <div className="ledger" role="table" aria-label="Key figures">
                {" "}
                <div className="r h" role="row"><span>Figure</span><span>Unit</span><span>Context</span></div>
                {" "}
                <div className="r" role="row">
                  <span className="v">20 billion</span>
                  <span>USD, by 2035</span>
                  <span>{"Africa's sports economy, projected"}</span>
                </div>
                {" "}
                <div className="r" role="row"><span className="v">25</span><span>days a year</span><span>Standalone stadiums used 25 days a year</span></div>
                {" "}
                <div className="r" role="row"><span className="v">340</span><span>days a year</span><span>Empty for the remaining 340</span></div>
                {" "}
              </div>
              {" "}
              <div className="prose">
                {" "}
                <p>
                  {"Africa's sports economy is projected to reach USD 20 billion by 2035. Yet the continent continues to build standalone stadiums used 25 days a year and empty for the remaining 340. "}
                  <strong>The model has failed.</strong>
                </p>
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
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec">
          {" "}
          <div className="wrap g">
            {" "}
            <div className="label"></div>
            {" "}
            <div className="content">
              {" "}
              <h2>A gateway to real projects</h2>
              {" "}
              <div className="prose">
                <p style={{ fontSize: "20px" }}>
                  ACG is developing integrated sport and entertainment districts across Africa. The Prize is how we find the ideas, partners and talent to shape them. The winner, the finalists and other standout entrants may be invited to work with ACG on real projects.
                </p>
              </div>
              <figure className="home-fig">
                <Image src={PHOTOS.F.src} alt="Kigali, Rwanda" className="home-photo" style={{ aspectRatio: "21/9" }} sizes="(max-width: 900px) 100vw, 1200px" placeholder="blur" loading="eager" fetchPriority="high" />
                <figcaption>
                  {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
                  <span className="x-tag">ACG approval TBC</span>
                </figcaption>
              </figure>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec" id="challenges">
          {" "}
          <div className="wrap g">
            {" "}
            <div className="label"></div>
            {" "}
            <div className="content">
              {" "}
              <h2>10 challenges, one goal</h2>
              {" "}
              <div className="prose">
                <p style={{ fontSize: "20px", marginBottom: "40px" }}>
                  Every challenge points to the same objective: sport and entertainment infrastructure in Africa that is financially sustainable.
                </p>
              </div>
              {" "}
              <div className="idx" data-challenges="">
                <div className="row h"><span>No.</span><span>Challenge</span><span>Question</span><span></span></div>
                <Link className="row" href={L("/challenges#c1")}>
                  <span className="n">1</span>
                  <h3>Revenue Innovation</h3>
                  <p>How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</p>
                  <span className="go">Enter this challenge</span>
                </Link>
                <Link className="row" href={L("/challenges#c2")}>
                  <span className="n">2</span>
                  <h3>{"Technology & Smart Districts"}</h3>
                  <p>How can technology make a sport district smarter, greener, and more profitable?</p>
                  <span className="go">Enter this challenge</span>
                </Link>
                <Link className="row" href={L("/challenges#c3")}>
                  <span className="n">3</span>
                  <h3>Entertainment Programming</h3>
                  <p>What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</p>
                  <span className="go">Enter this challenge</span>
                </Link>
                <Link className="row" href={L("/challenges#c4")}>
                  <span className="n">4</span>
                  <h3>{"Job Creation & Local Economy"}</h3>
                  <p>How can a sport district create 5,000 permanent jobs in a city of one million people?</p>
                  <span className="go">Enter this challenge</span>
                </Link>
                <Link className="row" href={L("/challenges#c5")}>
                  <span className="n">5</span>
                  <h3>Financial Innovation</h3>
                  <p>What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</p>
                  <span className="go">Enter this challenge</span>
                </Link>
                <Link className="row" href={L("/challenges#c6")}>
                  <span className="n">6</span>
                  <h3>{"Hospitality & Tourism Integration"}</h3>
                  <p>
                    How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
                  </p>
                  <span className="go">Enter this challenge</span>
                </Link>
                <Link className="row" href={L("/challenges#c7")}>
                  <span className="n">7</span>
                  <h3>{"Youth & Talent Development"}</h3>
                  <p>
                    What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
                  </p>
                  <span className="go">Enter this challenge</span>
                </Link>
                <Link className="row" href={L("/challenges#c8")}>
                  <span className="n">8</span>
                  <h3>{"Broadcast, Media & Content"}</h3>
                  <p>
                    How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
                  </p>
                  <span className="go">Enter this challenge</span>
                </Link>
                <Link className="row" href={L("/challenges#c9")}>
                  <span className="n">9</span>
                  <h3>{"Sustainability & Climate Resilience"}</h3>
                  <p>
                    How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
                  </p>
                  <span className="go">Enter this challenge</span>
                </Link>
                <Link className="row" href={L("/challenges#c10")}>
                  <span className="n">10</span>
                  <h3>{"Naming Rights, Sponsorship & Brand Partnerships"}</h3>
                  <p>
                    What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
                  </p>
                  <span className="go">Enter this challenge</span>
                </Link>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec" id="prizes">
          {" "}
          <div className="wrap g">
            {" "}
            <div className="label"></div>
            {" "}
            <div className="content">
              {" "}
              <h2>What winners receive</h2>
              {" "}
              <p className="big">{"USD "}<span className="tbc">[amount]</span></p>
              {" "}
              <ul className="rl">
                <li>
                  <span>{"Grand prize of USD "}<span className="tbc">[amount]</span></span>
                </li>
                <li>
                  <span>One year of free press release distribution by APO Group for the winner</span>
                </li>
                <li>
                  <span>A speaking invitation to World Football Summit Africa, all expenses paid</span>
                </li>
                <li>
                  <span>
                    {"Continental visibility through APO Group's network of more than 450,000 journalists across 54 African markets"}
                  </span>
                </li>
                <li>
                  <span>The opportunity to explore taking the idea forward with ACG on its projects</span>
                </li>
              </ul>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec" id="jury">
          {" "}
          <div className="wrap g">
            {" "}
            <div className="label"></div>
            {" "}
            <div className="content">
              {" "}
              <h2>Judged by an independent international jury</h2>
              {" "}
              <div className="jg">
                {" "}
                <div className="prose">
                  <p>
                    {"Entries are assessed by an independent international jury chaired by Fatma Samoura, Former Secretary General of FIFA (2016 to 2023) and Senate Member of the Fédération Internationale de l'Automobile (FIA). Jurors are drawn exclusively from ACG's Advisory Board and bring expertise from sport, government, finance, infrastructure, academia and business, in Africa and beyond."}
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--muted)" } as React.CSSProperties}>{"The chair's name appears from "}<span className="tbc">3 March 2027</span>.</p>
                  <Link className="btn" href={L("/jury")}>Meet the jury</Link>
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="cta-end">
          {" "}
          <div className="wrap g">
            <h2>Build the future of sport in Africa.</h2>
            <div className="a">
              <Link className={"btn btn-i" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
              <span style={{ fontSize: "14px" }}>{"Submissions close "}<span className="tbc">15 April 2027</span>, 23:59 GMT</span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
      </main>
    </>
  );
}
