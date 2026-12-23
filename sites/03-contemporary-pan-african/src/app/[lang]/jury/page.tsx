import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BioButton } from "@/mock/Interactive";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Jury" };

export default async function JuryPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero p-head p-head-s">
          <Image src="/art/03/bend.svg" alt="" className="art p-bend" width={1600} height={1000} unoptimized />
          <div className="wrap">
            <h1>An independent international jury</h1>
            <p className="sub">
              {"The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists."}
            </p>
          </div>
        </section>
        <div className="motif" aria-hidden="true"></div>
        {!s.juryPublished && (
        <div>
          <section className="sec ">
            <div className="wrap">
              <p className="p-hold">{"The jury will be announced on "}<span className="tbc">17 February 2027</span>.</p>
            </div>
          </section>
        </div>
        )}
        {s.juryPublished && (
        <div>
          {s.chairPublished && (
          <section className="sec on-dark">
            <div className="wrap">
              <div className="p-chair">
                <div className="p-archpanel" aria-hidden="true"><div className="motif lime"></div><div className="motif lime"></div><div className="motif lime"></div></div>
                <div>
                  <h2 className="p-name">Fatma Samoura</h2>
                  <p className="p-big" style={{ margin: "-8px 0 20px" }}>Jury chair</p>
                  <p className="p-big" style={{ marginBottom: "28px" }}>
                    Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.
                  </p>
                  <BioButton who="chair" className="btn btn-line">Read full bio</BioButton>
                </div>
              </div>
            </div>
          </section>
          )}
          {!s.chairPublished && (
          <div>
            <section className="sec ">
              <div className="wrap">
                <p className="p-hold">{"Jury chair to be announced on "}<span className="tbc">3 March 2027</span>.</p>
              </div>
            </section>
          </div>
          )}
          <section className="sec ">
            <div className="wrap">
              <ol className="p-jgrid">
                <li className="p-card">
                  <div className="in">
                    <strong className="tbc">[Name]</strong>
                    <span className="p-small"><span className="tbc">[Title, organisation]</span></span>
                    <BioButton who="0" className="p-link">Read full bio</BioButton>
                  </div>
                </li>
                <li className="p-card">
                  <div className="in">
                    <strong className="tbc">[Name]</strong>
                    <span className="p-small"><span className="tbc">[Title, organisation]</span></span>
                    <BioButton who="1" className="p-link">Read full bio</BioButton>
                  </div>
                </li>
                <li className="p-card">
                  <div className="in">
                    <strong className="tbc">[Name]</strong>
                    <span className="p-small"><span className="tbc">[Title, organisation]</span></span>
                    <BioButton who="2" className="p-link">Read full bio</BioButton>
                  </div>
                </li>
                <li className="p-card">
                  <div className="in">
                    <strong className="tbc">[Name]</strong>
                    <span className="p-small"><span className="tbc">[Title, organisation]</span></span>
                    <BioButton who="3" className="p-link">Read full bio</BioButton>
                  </div>
                </li>
                <li className="p-card">
                  <div className="in">
                    <strong className="tbc">[Name]</strong>
                    <span className="p-small"><span className="tbc">[Title, organisation]</span></span>
                    <BioButton who="4" className="p-link">Read full bio</BioButton>
                  </div>
                </li>
                <li className="p-card">
                  <div className="in">
                    <strong className="tbc">[Name]</strong>
                    <span className="p-small"><span className="tbc">[Title, organisation]</span></span>
                    <BioButton who="5" className="p-link">Read full bio</BioButton>
                  </div>
                </li>
                <li className="p-card">
                  <div className="in">
                    <strong className="tbc">[Name]</strong>
                    <span className="p-small"><span className="tbc">[Title, organisation]</span></span>
                    <BioButton who="6" className="p-link">Read full bio</BioButton>
                  </div>
                </li>
                <li className="p-card">
                  <div className="in">
                    <strong className="tbc">[Name]</strong>
                    <span className="p-small"><span className="tbc">[Title, organisation]</span></span>
                    <BioButton who="7" className="p-link">Read full bio</BioButton>
                  </div>
                </li>
              </ol>
              <p className="p-small" style={{ marginTop: "20px" }}>
                {"One card per confirmed juror (name, role, full bio). "}
                <span className="tbc">Names, roles and bios TBC</span>
              </p>
            </div>
          </section>
        </div>
        )}
        <section className="final">
          <Image src="/art/03/oval.svg" alt="" className="art p-oval" width={1600} height={900} unoptimized />
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-lime" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
