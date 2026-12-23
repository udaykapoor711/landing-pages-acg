import type { Metadata } from "next";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Official Rules" };

export default async function RulesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="s-head dark">
          <div className="wrap s-head-in">
            <h1>Official Rules</h1>
            <p className="s-small" style={{ margin: "8px 0 20px" }}>{"Terms & Conditions, "}<span className="tbc">version / effective date TBC</span></p>
            <a className="btn btn-out" href="#" aria-disabled="true">{"Download PDF "}<span className="x-tag">file TBC</span></a>
          </div>
        </section>
        <section className="sec">
          <div className="wrap s-legal">
            <nav aria-label="Sections">
              <ol>
                <li>
                  <a href="#r1"><b>1</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r2"><b>2</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r3"><b>3</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r4"><b>4</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r5"><b>5</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r6"><b>6</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r7"><b>7</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r8"><b>8</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r9"><b>9</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r10"><b>10</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r11"><b>11</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r12"><b>12</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r13"><b>13</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#r14"><b>14</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
                <li>
                  <a href="#rpartB"><b>B</b>{" "}<span className="tbc">title TBC</span></a>
                </li>
              </ol>
            </nav>
            <div>
              <section id="r1">
                <h2>{"1. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r2">
                <h2>{"2. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r3">
                <h2>{"3. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG. (Referenced from the entry form: eligibility.)</p>
              </section>
              <section id="r4">
                <h2>{"4. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r5">
                <h2>{"5. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r6">
                <h2>{"6. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r7">
                <h2>{"7. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG. (Referenced from Prizes: prize payment.)</p>
              </section>
              <section id="r8">
                <h2>{"8. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r9">
                <h2>{"9. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">
                  Full text of the Official Rules — to be provided by ACG. (Referenced from FAQ and entry form: licence, ownership, non-confidentiality.)
                </p>
              </section>
              <section id="r10">
                <h2>{"10. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r11">
                <h2>{"11. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r12">
                <h2>{"12. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r13">
                <h2>{"13. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="r14">
                <h2>{"14. "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
              <section id="rpartB">
                <h2>{"Part B "}<span className="tbc">Section title TBC</span></h2>
                <p className="s-muted">Full text of the Official Rules — to be provided by ACG.</p>
              </section>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
