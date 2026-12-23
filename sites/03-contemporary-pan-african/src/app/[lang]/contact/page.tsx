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
        <section className="hero p-head p-head-s">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap"><h1>Contact</h1></div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        <section className="sec ">
          <div className="wrap">
            <div className="p-pair">
              <article className="p-ct p-ct-g">
                <div className="in"><h2>Contact</h2><a className="tbc p-biglink" href="#">[contact email]</a></div>
              </article>
              <article className="p-ct p-ct-t">
                <div className="in">
                  <h2>Media enquiries</h2>
                  <a className="tbc p-biglink" href="#">[APO Group press contact]</a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
