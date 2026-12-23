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
        <section className="page-head dark">
          <div className="wrap r-headgrid">
            <div>
              <h1>An independent international jury</h1>
              <p className="lede">
                {"The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists."}
              </p>
            </div>
            <div className="r-headpic">
              <Image src="/art/06/c4.svg" alt="" className="art" width={620} height={486} unoptimized />
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            {!s.juryPublished && (
            <div>
              <p className="hold">{"The jury will be announced on "}<span className="tbc">17 February 2027</span>.</p>
            </div>
            )}
            {s.juryPublished && (
            <div>
              {s.chairPublished && (
              <div className="cols r-chair">
                <div>
                  <h2 className="r-name">Fatma Samoura</h2>
                  <p className="lede" style={{ marginTop: "12px" }}>Jury chair</p>
                </div>
                <div>
                  <p className="lede" style={{ marginBottom: "20px" }}>
                    Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.
                  </p>
                  <BioButton who="chair" className="btn btn-ghost">Read full bio</BioButton>
                </div>
              </div>
              )}
              {!s.chairPublished && (
              <div>
                <p className="hold">{"Jury chair to be announced on "}<span className="tbc">3 March 2027</span>.</p>
              </div>
              )}
              <div className="jgrid">
                <BioButton who="0" className="jcard r-jcard">
                  <div className="t">
                    <strong className="tbc">[Name]</strong>
                    <p className="small muted" style={{ margin: "6px 0 0" }}><span className="tbc">[Title, organisation]</span></p>
                  </div>
                </BioButton>
                <BioButton who="1" className="jcard r-jcard">
                  <div className="t">
                    <strong className="tbc">[Name]</strong>
                    <p className="small muted" style={{ margin: "6px 0 0" }}><span className="tbc">[Title, organisation]</span></p>
                  </div>
                </BioButton>
                <BioButton who="2" className="jcard r-jcard">
                  <div className="t">
                    <strong className="tbc">[Name]</strong>
                    <p className="small muted" style={{ margin: "6px 0 0" }}><span className="tbc">[Title, organisation]</span></p>
                  </div>
                </BioButton>
                <BioButton who="3" className="jcard r-jcard">
                  <div className="t">
                    <strong className="tbc">[Name]</strong>
                    <p className="small muted" style={{ margin: "6px 0 0" }}><span className="tbc">[Title, organisation]</span></p>
                  </div>
                </BioButton>
                <BioButton who="4" className="jcard r-jcard">
                  <div className="t">
                    <strong className="tbc">[Name]</strong>
                    <p className="small muted" style={{ margin: "6px 0 0" }}><span className="tbc">[Title, organisation]</span></p>
                  </div>
                </BioButton>
                <BioButton who="5" className="jcard r-jcard">
                  <div className="t">
                    <strong className="tbc">[Name]</strong>
                    <p className="small muted" style={{ margin: "6px 0 0" }}><span className="tbc">[Title, organisation]</span></p>
                  </div>
                </BioButton>
                <BioButton who="6" className="jcard r-jcard">
                  <div className="t">
                    <strong className="tbc">[Name]</strong>
                    <p className="small muted" style={{ margin: "6px 0 0" }}><span className="tbc">[Title, organisation]</span></p>
                  </div>
                </BioButton>
                <BioButton who="7" className="jcard r-jcard">
                  <div className="t">
                    <strong className="tbc">[Name]</strong>
                    <p className="small muted" style={{ margin: "6px 0 0" }}><span className="tbc">[Title, organisation]</span></p>
                  </div>
                </BioButton>
              </div>
              <p className="small muted" style={{ marginTop: "16px" }}>
                {"One card per confirmed juror (name, role, full bio). "}
                <span className="tbc">Names, roles and bios TBC</span>
              </p>
            </div>
            )}
          </div>
        </section>
        <section className="closing">
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-flood" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
