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
          <div className="hero-photo" role="img" aria-label="Mbombela Stadium, South Africa">
            <Image src={PHOTOS.A.src} alt="Mbombela Stadium, South Africa" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <p className="hero-credit">
            {"Proposed image: Mbombela Stadium, South Africa, Sergio Martins / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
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
                <Link className={"btn btn-ink" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
                <Link className="btn btn-out" href={L("/challenges")}>Explore the challenges</Link>
              </div>
              {" "}
            </div>
            {" "}
            <div className="count">
              <b>{days}</b>
              <span>{"days. Submissions close in "}<span>{days}</span>{" days ("}<span className="tbc">15 April 2027</span>)</span>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec dark s-why">
          {" "}
          <div className="wrap">
            {" "}
            <div className="big-stat" aria-label="Key figures">
              {" "}
              <div className="row"><b>25</b><span>days a year a standalone stadium is used</span></div>
              {" "}
              <div className="row"><b>340</b><span>days a year it stands empty</span></div>
              {" "}
              <div className="row">
                <b>20bn</b>
                <span>{"US dollars: Africa's sports economy, projected by 2035"}</span>
              </div>
              {" "}
            </div>
            {" "}
            <Image src="/art/02/year.svg" alt="A year drawn as 365 bars. 25 are lit as used and 340 are empty." className="art s-year" width={1329} height={72} unoptimized />
            {" "}
          </div>
          {" "}
          <div className="wrap why">
            {" "}
            <h2>Why this prize</h2>
            {" "}
            <div>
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
        <section className="s-gate">
          <div className="s-gate-t">
            <h2>A gateway to real projects</h2>
            <p>
              ACG is developing integrated sport and entertainment districts across Africa. The Prize is how we find the ideas, partners and talent to shape them. The winner, the finalists and other standout entrants may be invited to work with ACG on real projects.
            </p>
          </div>
          <figure className="s-gate-i">
            <Image src={PHOTOS.C.src} alt="Teslim Balogun Stadium, Lagos, Nigeria" fill sizes="100vw" placeholder="blur" />
            <figcaption>
              {"Proposed image: Teslim Balogun Stadium, Lagos, Nigeria, Vitalis Nwenyi / Unsplash "}
              <span className="x-tag">ACG approval TBC</span>
            </figcaption>
          </figure>
          {" "}
        </section>
        {" "}
        <section className="sec" id="challenges">
          {" "}
          <div className="wrap">
            {" "}
            <h2>10 challenges, one goal</h2>
            {" "}
            <p className="lede">
              Every challenge points to the same objective: sport and entertainment infrastructure in Africa that is financially sustainable.
            </p>
            {" "}
            <div className="cards" data-challenges="">
              <Link className="card" href={L("/challenges#c1")}>
                <div className="tile-i">
                  <Image src={PHOTOS.A.src} alt="Mbombela Stadium, South Africa" fill sizes="100vw" placeholder="blur" />
                  <em>1</em>
                </div>
                <div className="body">
                  <h3>Revenue Innovation</h3>
                  <p>How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c2")}>
                <div className="tile-i">
                  <Image src={PHOTOS.I.src} alt="Victoria Island, Lagos, Nigeria" fill sizes="100vw" placeholder="blur" />
                  <em>2</em>
                </div>
                <div className="body">
                  <h3>{"Technology & Smart Districts"}</h3>
                  <p>How can technology make a sport district smarter, greener, and more profitable?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c3")}>
                <div className="tile-i">
                  <Image src={PHOTOS.F.src} alt="Kigali, Rwanda" fill sizes="100vw" placeholder="blur" />
                  <em>3</em>
                </div>
                <div className="body">
                  <h3>Entertainment Programming</h3>
                  <p>What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c4")}>
                <div className="tile-i">
                  <Image src={PHOTOS.D.src} alt="Stade Félix Éboué" fill sizes="100vw" placeholder="blur" />
                  <em>4</em>
                </div>
                <div className="body">
                  <h3>{"Job Creation & Local Economy"}</h3>
                  <p>How can a sport district create 5,000 permanent jobs in a city of one million people?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c5")}>
                <div className="tile-i">
                  <Image src={PHOTOS.H.src} alt="Lagos, Nigeria" fill sizes="100vw" placeholder="blur" />
                  <em>5</em>
                </div>
                <div className="body">
                  <h3>Financial Innovation</h3>
                  <p>What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c6")}>
                <div className="tile-i">
                  <Image src={PHOTOS.E.src} alt="Kigali Arena, Rwanda" fill sizes="100vw" placeholder="blur" />
                  <em>6</em>
                </div>
                <div className="body">
                  <h3>{"Hospitality & Tourism Integration"}</h3>
                  <p>
                    How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c7")}>
                <div className="tile-i">
                  <Image src={PHOTOS.C.src} alt="Teslim Balogun Stadium, Lagos, Nigeria" fill sizes="100vw" placeholder="blur" />
                  <em>7</em>
                </div>
                <div className="body">
                  <h3>{"Youth & Talent Development"}</h3>
                  <p>
                    What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c8")}>
                <div className="tile-i">
                  <Image src={PHOTOS.F.src} alt="Kigali, Rwanda" fill sizes="100vw" placeholder="blur" />
                  <em>8</em>
                </div>
                <div className="body">
                  <h3>{"Broadcast, Media & Content"}</h3>
                  <p>
                    How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c9")}>
                <div className="tile-i">
                  <Image src={PHOTOS.B.src} alt="Mbombela Stadium, South Africa" fill sizes="100vw" placeholder="blur" />
                  <em>9</em>
                </div>
                <div className="body">
                  <h3>{"Sustainability & Climate Resilience"}</h3>
                  <p>
                    How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
              <Link className="card" href={L("/challenges#c10")}>
                <div className="tile-i">
                  <Image src={PHOTOS.E.src} alt="Kigali Arena, Rwanda" fill sizes="100vw" placeholder="blur" />
                  <em>10</em>
                </div>
                <div className="body">
                  <h3>{"Naming Rights, Sponsorship & Brand Partnerships"}</h3>
                  <p>
                    What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?
                  </p>
                  <span className="go">Enter this challenge</span>
                </div>
              </Link>
            </div>
            {" "}
            <p className="v-credits">
              {"Proposed images of existing venues and cities, not ACG projects: Mbombela Stadium, South Africa (Sergio Martins); Victoria Island, Lagos, Nigeria (Seun Idowu); Kigali, Rwanda (Christian Rebero Twahirwa); Stade Félix Éboué (Valdhy Mbemba); Lagos, Nigeria (Namnso Ukpanah); Kigali Arena, Rwanda (Ifeoluwa B.); Teslim Balogun Stadium, Lagos, Nigeria (Vitalis Nwenyi). All via Unsplash "}
              <span className="x-tag">ACG approval TBC</span>
            </p>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sec dark" id="prizes">
          {" "}
          <div className="wrap rewards">
            {" "}
            <div>
              <h2>What winners receive</h2>
              <p className="prize-amt">{"USD "}<span className="tbc">[amount]</span></p>
            </div>
            {" "}
            <ul className="rlist">
              <li>Grand prize of USD [amount]</li>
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
        <section className="sec" id="jury">
          {" "}
          <div className="wrap jury">
            {" "}
            <div>
              {" "}
              <h2>Judged by an independent international jury</h2>
              {" "}
              <p className="lede">
                {"Entries are assessed by an independent international jury chaired by Fatma Samoura, Former Secretary General of FIFA (2016 to 2023) and Senate Member of the Fédération Internationale de l'Automobile (FIA). Jurors are drawn exclusively from ACG's Advisory Board and bring expertise from sport, government, finance, infrastructure, academia and business, in Africa and beyond."}
              </p>
              {" "}
              <p style={{ margin: "16px 0 28px", fontSize: "14px", color: "var(--muted)" } as React.CSSProperties}>{"The chair's name appears from "}<span className="tbc">3 March 2027</span>.</p>
              {" "}
              <Link className="btn btn-out" href={L("/jury")} style={{ color: "var(--dark)" } as React.CSSProperties}>Meet the jury</Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="final">
          {" "}
          <div className="wrap">
            <h2>Submit your idea</h2>
            <p style={{ marginBottom: "28px", fontWeight: "600" }}>{"Submissions close "}<span className="tbc">15 April 2027</span>, 23:59 GMT</p>
            <Link className={"btn" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
          {" "}
        </section>
        {" "}
      </main>
    </>
  );
}
