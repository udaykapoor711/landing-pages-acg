import type { Metadata } from "next";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Official Rules" };

export default async function RulesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero w-head">
          <div className="wrap g">
            <h1>Official Rules</h1>
            <div className="w-sub">
              <p className="w-small">{"Terms & Conditions, "}<span className="tbc">version / effective date TBC</span></p>
              <a className="btn btn-i" href="#" aria-disabled="true" style={{ marginTop: "16px" }}>{"Download PDF "}<span className="x-tag">file TBC</span></a>
            </div>
          </div>
        </section>
        <nav className="w-index" aria-label="Sections">
          <div className="wrap">
            <a href="#r1">1</a>
            <a href="#r2">2</a>
            <a href="#r3">3</a>
            <a href="#r4">4</a>
            <a href="#r5">5</a>
            <a href="#r6">6</a>
            <a href="#r7">7</a>
            <a href="#r8">8</a>
            <a href="#r9">9</a>
            <a href="#r10">10</a>
            <a href="#r11">11</a>
            <a href="#r12">12</a>
            <a href="#r13">13</a>
            <a href="#r14">14</a>
            <a href="#rpartB">B</a>
          </div>
        </nav>
        <section className="sec w-clause" id="r1">
          <div className="wrap g">
            <div className="label"><span className="k">1</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 1 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r2">
          <div className="wrap g">
            <div className="label"><span className="k">2</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 2 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r3">
          <div className="wrap g">
            <div className="label"><span className="k">3</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 3 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG. (Referenced from the entry form: eligibility.)</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r4">
          <div className="wrap g">
            <div className="label"><span className="k">4</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 4 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r5">
          <div className="wrap g">
            <div className="label"><span className="k">5</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 5 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r6">
          <div className="wrap g">
            <div className="label"><span className="k">6</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 6 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r7">
          <div className="wrap g">
            <div className="label"><span className="k">7</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 7 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG. (Referenced from Prizes: prize payment.)</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r8">
          <div className="wrap g">
            <div className="label"><span className="k">8</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 8 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r9">
          <div className="wrap g">
            <div className="label"><span className="k">9</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 9 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">
                Full text of the Official Rules — to be provided by ACG. (Referenced from FAQ and entry form: licence, ownership, non-confidentiality.)
              </p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r10">
          <div className="wrap g">
            <div className="label"><span className="k">10</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 10 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r11">
          <div className="wrap g">
            <div className="label"><span className="k">11</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 11 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r12">
          <div className="wrap g">
            <div className="label"><span className="k">12</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 12 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r13">
          <div className="wrap g">
            <div className="label"><span className="k">13</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 13 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="r14">
          <div className="wrap g">
            <div className="label"><span className="k">14</span></div>
            <div className="content">
              <h3 className="w-q">{"Section 14 "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
        <section className="sec w-clause" id="rpartB">
          <div className="wrap g">
            <div className="label"><span className="k">B</span></div>
            <div className="content">
              <h3 className="w-q">{"Part B "}<span className="tbc">Section title TBC</span></h3>
              <p className="w-muted">Full text of the Official Rules — to be provided by ACG.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
