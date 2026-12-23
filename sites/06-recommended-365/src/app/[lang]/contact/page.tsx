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
        <section className="page-head dark">
          <div className="wrap r-headgrid">
            <div><h1>Contact</h1></div>
            <div className="r-headpic">
              <Image src="/art/06/c8.svg" alt="" className="art" width={620} height={486} unoptimized />
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap contact">
            <div className="ccard">
              <h2>Contact</h2>
              <a className="tbc" href="#" style={{ fontSize: "20px", fontWeight: "700" }}>[contact email]</a>
            </div>
            <div className="ccard">
              <h2>Media enquiries</h2>
              <a className="tbc" href="#" style={{ fontSize: "20px", fontWeight: "700" }}>[APO Group press contact]</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
