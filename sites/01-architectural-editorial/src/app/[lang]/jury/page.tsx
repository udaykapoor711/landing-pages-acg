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
        <section className="a-head a-drawn">
          <div className="wrap grid">
            <div className="a-head-copy">
              <h1>An independent international jury</h1>
              <p className="sub">
                {"The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists."}
              </p>
            </div>
            <div className="a-head-img">
              <figure className="a-plate">
                <Image src="/art/01/stadium.svg" alt="" className="art" width={1200} height={900} unoptimized />
                <figcaption className="caption"><span>Illustrative drawing, not an ACG project</span></figcaption>
              </figure>
            </div>
          </div>
        </section>
        {!s.juryPublished && (
        <div>
          <section className="block a-notrule">
            <div className="wrap grid">
              <div className="sec-head"></div>
              <div className="sec-body">
                <p className="a-hold">{"The jury will be announced on "}<span className="tbc">17 February 2027</span>.</p>
              </div>
            </div>
          </section>
        </div>
        )}
        {s.juryPublished && (
        <div>
          {s.chairPublished && (
          <section className="block">
            <div className="wrap grid">
              <div className="sec-head"><h2 className="a-big">Fatma Samoura</h2><p className="a-small">Jury chair</p></div>
              <div className="sec-body">
                <p className="pull" style={{ color: "inherit" }}>
                  Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.
                </p>
                <BioButton who="chair" className="btn btn-ghost">Read full bio</BioButton>
              </div>
            </div>
          </section>
          )}
          {!s.chairPublished && (
          <div>
            <section className="block a-notrule">
              <div className="wrap grid">
                <div className="sec-head"></div>
                <div className="sec-body">
                  <p className="a-hold">{"Jury chair to be announced on "}<span className="tbc">3 March 2027</span>.</p>
                </div>
              </div>
            </section>
          </div>
          )}
          <section className="block">
            <div className="wrap">
              <ol className="a-labels">
                <li className="a-label">
                  <strong><span className="tbc">[Name]</span></strong>
                  <span className="a-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="0" className="a-link">Read full bio</BioButton>
                </li>
                <li className="a-label">
                  <strong><span className="tbc">[Name]</span></strong>
                  <span className="a-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="1" className="a-link">Read full bio</BioButton>
                </li>
                <li className="a-label">
                  <strong><span className="tbc">[Name]</span></strong>
                  <span className="a-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="2" className="a-link">Read full bio</BioButton>
                </li>
                <li className="a-label">
                  <strong><span className="tbc">[Name]</span></strong>
                  <span className="a-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="3" className="a-link">Read full bio</BioButton>
                </li>
                <li className="a-label">
                  <strong><span className="tbc">[Name]</span></strong>
                  <span className="a-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="4" className="a-link">Read full bio</BioButton>
                </li>
                <li className="a-label">
                  <strong><span className="tbc">[Name]</span></strong>
                  <span className="a-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="5" className="a-link">Read full bio</BioButton>
                </li>
                <li className="a-label">
                  <strong><span className="tbc">[Name]</span></strong>
                  <span className="a-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="6" className="a-link">Read full bio</BioButton>
                </li>
                <li className="a-label">
                  <strong><span className="tbc">[Name]</span></strong>
                  <span className="a-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="7" className="a-link">Read full bio</BioButton>
                </li>
              </ol>
              <p className="a-small" style={{ marginTop: "20px" }}>
                {"One card per confirmed juror (name, role, full bio). "}
                <span className="tbc">Names, roles and bios TBC</span>
              </p>
            </div>
          </section>
        </div>
        )}
        <section className="closing">
          <div className="wrap grid">
            <h2>Build the future of sport in Africa.</h2>
            <div className="act">
              <Link className={"btn" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
