import type { Metadata } from "next";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero w-head">
          <div className="wrap g"><h1>Contact</h1><div className="w-sub"></div></div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="ledger w-contact">
              <div className="r"><span className="w-cl">Contact</span><a className="tbc v" href="#">[contact email]</a></div>
              <div className="r"><span className="w-cl">Media enquiries</span><a className="tbc v" href="#">[APO Group press contact]</a></div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
