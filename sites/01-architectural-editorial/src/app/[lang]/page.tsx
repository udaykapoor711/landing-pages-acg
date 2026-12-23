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
          <div className="wrap grid">
            {" "}
            <div className="hero-copy">
              {" "}
              <h1>Build the future of sport in Africa.</h1>
              {" "}
              <p className="sub">
                {"The Africa Sport Infrastructure Innovation Prize invites the world's boldest thinkers to solve 10 challenges facing sport and entertainment districts across Africa. Grand prize: USD "}
                <span className="tbc">[amount]</span>
                <span className="tbc-tag">TBC</span>
              </p>
              {" "}
              <p className="org-line">African Collaborations Group, with strategic partner APO Group</p>
              {" "}
              <div className="cta-row">
                {" "}
                <Link className={"btn btn-primary" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
                {" "}
                <Link className="btn btn-ghost" href={L("/challenges")}>Explore the challenges</Link>
                {" "}
              </div>
              {" "}
              <div className="count">
                {" "}
                <b>{days}</b>
                {" "}
                <span>
                  {"Submissions close in "}
                  <span>{days}</span>
                  {" days ("}
                  <span className="tbc">15 April 2027</span>
                  )
                  <span className="tbc-tag">date TBC</span>
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <figure className="hero-img">
              {" "}
              <Image src={PHOTOS.A.src} alt="Mbombela Stadium, South Africa" className="home-photo" style={{ aspectRatio: "7/6" }} sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" loading="eager" fetchPriority="high" />
              {" "}
              <figcaption className="caption">
                <span>Mbombela Stadium, South Africa, existing venue, not an ACG project</span>
                <span>{"Sergio Martins / Unsplash, proposed "}<span className="x-tag">ACG approval TBC</span></span>
              </figcaption>
              {" "}
            </figure>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="block" aria-labelledby="why">
          {" "}
          <div className="wrap grid">
            {" "}
            <div className="sec-head"><h2 id="why">Why this prize</h2></div>
            {" "}
            <div className="a-year">
              <div className="metrics">
                {" "}
                <div className="metric"><b>USD 20 billion</b><span>{"Africa's sports economy, projected by 2035"}</span></div>
                {" "}
                <div className="metric"><b>25 days</b><span>a year a standalone stadium is used</span></div>
                {" "}
                <div className="metric"><b>340 days</b><span>a year it stands empty</span></div>
                {" "}
              </div>
              <Image src="/art/01/year.svg" alt="A year drawn as 365 marks. 25 are marked as used and 340 as empty." className="art" width={1329} height={64} unoptimized />
            </div>
            {" "}
            <div className="sec-body prose">
              {" "}
              <p>
                {"Africa's sports economy is projected to reach USD 20 billion by 2035. Yet the continent continues to build standalone stadiums used 25 days a year and empty for the remaining 340."}
              </p>
              {" "}
              <p className="pull">The model has failed.</p>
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
        <section className="block a-district pano" aria-labelledby="gateway">
          {" "}
          <div className="wrap">
            {" "}
            <Image src="/art/01/district.svg" alt="Axonometric drawing of a sport and entertainment district around a stadium" className="art" width={1600} height={800} unoptimized />
            {" "}
            <p className="caption"><span>Illustrative drawing, not an ACG project</span><span></span></p>
            {" "}
          </div>
          {" "}
          <div className="wrap grid" style={{ marginTop: "56px" }}>
            {" "}
            <div className="sec-head"><h2 id="gateway">A gateway to real projects</h2></div>
            {" "}
            <div className="sec-body prose">
              <p style={{ fontSize: "20px" }}>
                ACG is developing integrated sport and entertainment districts across Africa. The Prize is how we find the ideas, partners and talent to shape them. The winner, the finalists and other standout entrants may be invited to work with ACG on real projects.
              </p>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="block" id="challenges" aria-labelledby="ch">
          {" "}
          <div className="wrap grid">
            {" "}
            <div className="sec-head"><h2 id="ch">10 challenges, one goal</h2></div>
            {" "}
            <div className="sec-body prose">
              <p style={{ fontSize: "20px" }}>
                Every challenge points to the same objective: sport and entertainment infrastructure in Africa that is financially sustainable.
              </p>
            </div>
            {" "}
            <div className="index" data-challenges="">
              <Link className="entry" href={L("/challenges#c1")}>
                <span className="n">1</span>
                <span className="a-thumb">
                  <Image src="/art/01/c1.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
                <h3>Revenue Innovation</h3>
                <p>How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?</p>
                <span className="go">Enter this challenge</span>
              </Link>
              <Link className="entry" href={L("/challenges#c2")}>
                <span className="n">2</span>
                <span className="a-thumb">
                  <Image src="/art/01/c2.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
                <h3>{"Technology & Smart Districts"}</h3>
                <p>How can technology make a sport district smarter, greener, and more profitable?</p>
                <span className="go">Enter this challenge</span>
              </Link>
              <Link className="entry" href={L("/challenges#c3")}>
                <span className="n">3</span>
                <span className="a-thumb">
                  <Image src="/art/01/c3.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
                <h3>Entertainment Programming</h3>
                <p>What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?</p>
                <span className="go">Enter this challenge</span>
              </Link>
              <Link className="entry" href={L("/challenges#c4")}>
                <span className="n">4</span>
                <span className="a-thumb">
                  <Image src="/art/01/c4.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
                <h3>{"Job Creation & Local Economy"}</h3>
                <p>How can a sport district create 5,000 permanent jobs in a city of one million people?</p>
                <span className="go">Enter this challenge</span>
              </Link>
              <Link className="entry" href={L("/challenges#c5")}>
                <span className="n">5</span>
                <span className="a-thumb">
                  <Image src="/art/01/c5.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
                <h3>Financial Innovation</h3>
                <p>What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?</p>
                <span className="go">Enter this challenge</span>
              </Link>
              <Link className="entry" href={L("/challenges#c6")}>
                <span className="n">6</span>
                <span className="a-thumb">
                  <Image src="/art/01/c6.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
                <h3>{"Hospitality & Tourism Integration"}</h3>
                <p>
                  How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?
                </p>
                <span className="go">Enter this challenge</span>
              </Link>
              <Link className="entry" href={L("/challenges#c7")}>
                <span className="n">7</span>
                <span className="a-thumb">
                  <Image src="/art/01/c7.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
                <h3>{"Youth & Talent Development"}</h3>
                <p>
                  What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?
                </p>
                <span className="go">Enter this challenge</span>
              </Link>
              <Link className="entry" href={L("/challenges#c8")}>
                <span className="n">8</span>
                <span className="a-thumb">
                  <Image src="/art/01/c8.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
                <h3>{"Broadcast, Media & Content"}</h3>
                <p>
                  How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?
                </p>
                <span className="go">Enter this challenge</span>
              </Link>
              <Link className="entry" href={L("/challenges#c9")}>
                <span className="n">9</span>
                <span className="a-thumb">
                  <Image src="/art/01/c9.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
                <h3>{"Sustainability & Climate Resilience"}</h3>
                <p>
                  How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?
                </p>
                <span className="go">Enter this challenge</span>
              </Link>
              <Link className="entry" href={L("/challenges#c10")}>
                <span className="n">10</span>
                <span className="a-thumb">
                  <Image src="/art/01/c10.svg" alt="" className="art" width={960} height={540} unoptimized />
                </span>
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
        </section>
        {" "}
        <section className="block" id="prizes" aria-labelledby="win">
          {" "}
          <div className="wrap grid">
            {" "}
            <div className="sec-head"><h2 id="win">What winners receive</h2></div>
            <figure className="a-side">
              <Image src={PHOTOS.E.src} alt="Kigali Arena, Rwanda" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
              <figcaption className="caption">
                <span>Kigali Arena, Rwanda, existing venue, not an ACG project</span>
                <span>{"Ifeoluwa B. / Unsplash, proposed "}<span className="x-tag">ACG approval TBC</span></span>
              </figcaption>
            </figure>
            {" "}
            <div className="sec-body">
              {" "}
              <p className="grand">{"USD "}<span className="tbc">[amount]</span><span className="tbc-tag">TBC</span></p>
              {" "}
              <div style={{ borderTop: "1px solid var(--text)" } as React.CSSProperties}>
                {" "}
                <div className="reward">
                  <span>{"Grand prize of USD "}<span className="tbc">[amount]</span></span>
                </div>
                {" "}
                <div className="reward">
                  <span>One year of free press release distribution by APO Group for the winner</span>
                </div>
                {" "}
                <div className="reward">
                  <span>A speaking invitation to World Football Summit Africa, all expenses paid</span>
                </div>
                {" "}
                <div className="reward">
                  <span>
                    {"Continental visibility through APO Group's network of more than 450,000 journalists across 54 African markets"}
                  </span>
                </div>
                {" "}
                <div className="reward">
                  <span>The opportunity to explore taking the idea forward with ACG on its projects</span>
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
        <section className="block" id="jury" aria-labelledby="jh">
          {" "}
          <div className="wrap grid">
            {" "}
            <div className="sec-head">
              <h2 id="jh">Judged by an independent international jury</h2>
            </div>
            {" "}
            <div className="sec-body">
              {" "}
              <div className="jury-card">
                {" "}
                <div className="prose">
                  {" "}
                  <p>
                    {"Entries are assessed by an independent international jury chaired by Fatma Samoura, Former Secretary General of FIFA (2016 to 2023) and Senate Member of the Fédération Internationale de l'Automobile (FIA). Jurors are drawn exclusively from ACG's Advisory Board and bring expertise from sport, government, finance, infrastructure, academia and business, in Africa and beyond."}
                  </p>
                  {" "}
                  <p style={{ fontSize: "14px", color: "var(--muted)" } as React.CSSProperties}>
                    {"The chair's name appears from "}
                    <span className="tbc">3 March 2027</span>
                    <span className="tbc-tag">date TBC</span>
                  </p>
                  {" "}
                  <Link className="btn btn-ghost" href={L("/jury")}>Meet the jury</Link>
                  {" "}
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
        <section className="closing">
          {" "}
          <div className="wrap grid">
            {" "}
            <h2>Build the future of sport in Africa.</h2>
            {" "}
            <div className="act">
              {" "}
              <Link className={"btn" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
              {" "}
              <span style={{ fontSize: "14px", opacity: ".85" }}>
                {"Submissions close "}
                <span className="tbc" style={{ color: "#fff" }}>15 April 2027</span>
                , 23:59 GMT
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
      </main>
    </>
  );
}
