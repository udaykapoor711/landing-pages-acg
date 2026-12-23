import type { Metadata } from "next";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="c-frame c-short"><div className="c-bg c-tex"></div><div className="wrap c-frame-in"><h1>Contact</h1></div></section>
        <section className="chapter ">
          <div className="wrap">
            <div className="split c-top c-contact">
              <div><h2>Contact</h2><a className="tbc c-big" href="#">[contact email]</a></div>
              <div>
                <h2>Media enquiries</h2>
                <a className="tbc c-big" href="#">[APO Group press contact]</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
