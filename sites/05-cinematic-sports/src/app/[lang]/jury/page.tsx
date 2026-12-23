import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHOTOS } from "@/mock/photos";
import { BioButton } from "@/mock/Interactive";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "Jury" };

export default async function JuryPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="c-frame c-short">
          <div className="c-bg" role="img" aria-label="Victoria Island, Lagos, Nigeria">
            <Image src={PHOTOS.I.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap c-frame-in">
            <h1>An independent international jury</h1>
            <p className="c-lede">
              {"The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists."}
            </p>
          </div>
          <p className="c-credit">
            {"Proposed image: Victoria Island, Lagos, Nigeria, Seun Idowu / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        {!s.juryPublished && (
        <div>
          <section className="chapter ">
            <div className="wrap">
              <p className="c-hold">{"The jury will be announced on "}<span className="tbc">17 February 2027</span>.</p>
            </div>
          </section>
        </div>
        )}
        {s.juryPublished && (
        <div>
          {s.chairPublished && (
          <section className="chapter c-chairsec">
            <div className="wrap">
              <div className="c-chair">
                <h2 className="c-name">Fatma Samoura</h2>
                <p className="c-role">Jury chair</p>
                <p className="c-statement">
                  Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.
                </p>
                <BioButton who="chair" className="btn btn-o">Read full bio</BioButton>
              </div>
            </div>
          </section>
          )}
          {!s.chairPublished && (
          <div>
            <section className="chapter ">
              <div className="wrap">
                <p className="c-hold">{"Jury chair to be announced on "}<span className="tbc">3 March 2027</span>.</p>
              </div>
            </section>
          </div>
          )}
          <section className="chapter light ">
            <div className="wrap">
              <ol className="c-jgrid">
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span className="c-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="0" className="c-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span className="c-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="1" className="c-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span className="c-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="2" className="c-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span className="c-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="3" className="c-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span className="c-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="4" className="c-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span className="c-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="5" className="c-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span className="c-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="6" className="c-link">Read full bio</BioButton>
                </li>
                <li>
                  <strong className="tbc">[Name]</strong>
                  <span className="c-small"><span className="tbc">[Title, organisation]</span></span>
                  <BioButton who="7" className="c-link">Read full bio</BioButton>
                </li>
              </ol>
              <p className="c-small" style={{ marginTop: "20px" }}>
                {"One card per confirmed juror (name, role, full bio). "}
                <span className="tbc">Names, roles and bios TBC</span>
              </p>
            </div>
          </section>
        </div>
        )}
        <section className="closing c-closing">
          <div className="c-back">
            <Image src={PHOTOS.B.src} alt="Mbombela Stadium, South Africa" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn btn-a" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
