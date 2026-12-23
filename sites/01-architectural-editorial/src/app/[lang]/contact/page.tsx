import type { Metadata } from "next";
import Image from "next/image";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="a-head a-drawn">
          <div className="wrap grid">
            <div className="a-head-copy"><h1>Contact</h1></div>
            <div className="a-head-img">
              <figure className="a-plate">
                <Image src="/art/01/c8.svg" alt="" className="art" width={960} height={540} unoptimized />
                <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>Contact</h2></div>
            <div className="sec-body"><a className="tbc a-biglink" href="#">[contact email]</a></div>
          </div>
        </section>
        <section className="block ">
          <div className="wrap grid">
            <div className="sec-head"><h2>Media enquiries</h2></div>
            <div className="sec-body">
              <a className="tbc a-biglink" href="#">[APO Group press contact]</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
