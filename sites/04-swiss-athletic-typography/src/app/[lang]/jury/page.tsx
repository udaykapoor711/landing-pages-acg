import type { Metadata } from "next";
import Link from "next/link";
import { BioButton } from "@/mock/Interactive";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Jury" };

export default async function JuryPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="hero w-head">
          <div className="wrap g">
            <h1>An independent international jury</h1>
            <div className="w-sub">
              <p className="sub">
                {"The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists."}
              </p>
            </div>
          </div>
        </section>
        {!s.juryPublished && (
        <div>
          <section className="sec ">
            <div className="wrap g">
              <div className="label"></div>
              <div className="content">
                <p className="w-hold">{"The jury will be announced on "}<span className="tbc">17 February 2027</span>.</p>
              </div>
            </div>
          </section>
        </div>
        )}
        {s.juryPublished && (
        <div>
          {s.chairPublished && (
          <section className="sec w-chair">
            <div className="wrap g">
              <div className="label"></div>
              <div className="content">
                <h2>Fatma Samoura</h2>
                <p className="w-role">Jury chair</p>
                <div className="prose">
                  <p className="w-lede">
                    Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.
                  </p>
                </div>
                <BioButton who="chair" className="btn btn-i">Read full bio</BioButton>
              </div>
            </div>
          </section>
          )}
          {!s.chairPublished && (
          <div>
            <section className="sec ">
              <div className="wrap g">
                <div className="label"></div>
                <div className="content">
                  <p className="w-hold">{"Jury chair to be announced on "}<span className="tbc">3 March 2027</span>.</p>
                </div>
              </div>
            </section>
          </div>
          )}
          <section className="sec">
            <div className="wrap">
              <ol className="w-list">
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="0" className="w-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="1" className="w-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="2" className="w-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="3" className="w-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="4" className="w-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="5" className="w-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="6" className="w-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="7" className="w-link">Read full bio</BioButton>
                </li>
              </ol>
              <p className="w-small" style={{ marginTop: "16px" }}>
                {"One row per confirmed juror (name, role, full bio). "}
                <span className="tbc">Names, roles and bios TBC</span>
              </p>
            </div>
          </section>
        </div>
        )}
        <section className="cta-end">
          <div className="wrap g">
            <h2>Build the future of sport in Africa.</h2>
            <div className="a">
              <Link className={"btn btn-i" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
