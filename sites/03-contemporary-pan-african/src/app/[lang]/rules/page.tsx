import type { Metadata } from "next";
import Image from "next/image";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Official Rules" };

export default async function RulesPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero p-head p-head-s">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap">
            <h1>Official Rules</h1>
            <p className="p-small" style={{ marginBottom: "20px" }}>{"Terms & Conditions, "}<span className="tbc">version / effective date TBC</span></p>
            <a className="btn btn-line" href="#" aria-disabled="true">{"Download PDF "}<span className="x-tag">file TBC</span></a>
          </div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        <section className="sec ">
          <div className="wrap">
            <div className="p-legal">
              <nav aria-label="Sections">
                <ol>
                  <li>
                    <a href="#r1">{"Section 1 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r2">{"Section 2 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r3">{"Section 3 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r4">{"Section 4 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r5">{"Section 5 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r6">{"Section 6 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r7">{"Section 7 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r8">{"Section 8 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r9">{"Section 9 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r10">{"Section 10 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r11">{"Section 11 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r12">{"Section 12 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r13">{"Section 13 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#r14">{"Section 14 "}<span className="tbc">title TBC</span></a>
                  </li>
                  <li>
                    <a href="#rpartB">{"Part B "}<span className="tbc">title TBC</span></a>
                  </li>
                </ol>
              </nav>
              <div className="p-paper">
                <section id="r1">
                  <h2>{"1. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r2">
                  <h2>{"2. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r3">
                  <h2>{"3. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG. (Referenced from the entry form: eligibility.)</p>
                </section>
                <section id="r4">
                  <h2>{"4. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r5">
                  <h2>{"5. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r6">
                  <h2>{"6. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r7">
                  <h2>{"7. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG. (Referenced from Prizes: prize payment.)</p>
                </section>
                <section id="r8">
                  <h2>{"8. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r9">
                  <h2>{"9. "}<span className="tbc">Section title TBC</span></h2>
                  <p>
                    Full text of the Official Rules — to be provided by ACG. (Referenced from FAQ and entry form: licence, ownership, non-confidentiality.)
                  </p>
                </section>
                <section id="r10">
                  <h2>{"10. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r11">
                  <h2>{"11. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r12">
                  <h2>{"12. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r13">
                  <h2>{"13. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="r14">
                  <h2>{"14. "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
                <section id="rpartB">
                  <h2>{"Part B "}<span className="tbc">Section title TBC</span></h2>
                  <p>Full text of the Official Rules — to be provided by ACG.</p>
                </section>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
