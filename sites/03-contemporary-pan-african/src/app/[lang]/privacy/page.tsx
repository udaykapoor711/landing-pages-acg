import type { Metadata } from "next";
import Image from "next/image";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Privacy Policy" };

export default async function PrivacyPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero p-head p-head-s">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap">
            <h1>Privacy Policy</h1>
            <p className="p-small">
              <span className="tbc">Full text to be provided by ACG; section anchors TBC</span>
            </p>
          </div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        <section className="sec ">
          <div className="wrap">
            <div className="p-legal">
              <nav aria-label="Sections">
                <ol><li>  <a href="#p1"><span className="tbc">Section titles TBC</span></a></li></ol>
              </nav>
              <div className="p-paper">
                <section id="p1"><h2><span className="tbc">Section TBC</span></h2><p>Long-form text supplied by ACG.</p></section>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
