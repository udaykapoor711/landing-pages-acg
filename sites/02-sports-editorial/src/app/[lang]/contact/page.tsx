import type { Metadata } from "next";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="s-head dark"><div className="wrap s-head-in"><h1>Contact</h1></div></section>
        <section className="sec">
          <div className="wrap s-contact">
            <div className="s-ct dark"><h2>Contact</h2><a className="tbc" href="#">[contact email]</a></div>
            <div className="s-ct s-lime"><h2>Media enquiries</h2><a className="tbc" href="#">[APO Group press contact]</a></div>
          </div>
        </section>
      </main>
    </>
  );
}
