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
        <section className="s-head dark has-img">
          <div className="s-bg" role="img" aria-label="Kigali, Rwanda">
            <Image src={PHOTOS.F.src} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
          </div>
          <div className="wrap s-head-in">
            <h1>An independent international jury</h1>
            <p className="s-lede">
              {"The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists."}
            </p>
          </div>
          <p className="s-credit">
            {"Proposed image: Kigali, Rwanda, Christian Rebero Twahirwa / Unsplash "}
            <span className="x-tag">ACG approval TBC</span>
          </p>
        </section>
        {!s.juryPublished && (
        <div>
          <section className="sec">
            <div className="wrap">
              <div className="s-hold">{"The jury will be announced on "}<span className="tbc">17 February 2027</span>.</div>
            </div>
          </section>
        </div>
        )}
        {s.juryPublished && (
        <div>
          {s.chairPublished && (
          <section className="sec dark s-chair">
            <div className="wrap">
              <h2 className="s-name">Fatma Samoura</h2>
              <div className="s-split">
                <div><p className="lede">Jury chair</p></div>
                <div>
                  <p className="lede" style={{ marginBottom: "28px" }}>
                    Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.
                  </p>
                  <BioButton who="chair" className="btn btn-out">Read full bio</BioButton>
                </div>
              </div>
            </div>
          </section>
          )}
          {!s.chairPublished && (
          <section className="sec">
            <div className="wrap">
              <div className="s-hold">{"Jury chair to be announced on "}<span className="tbc">3 March 2027</span>.</div>
            </div>
          </section>
          )}
          <section className="sec">
            <div className="wrap">
              <ol className="s-roster">
                <li>
                  <span>
                    <strong className="tbc">[Name]</strong>
                    <span className="s-small"><span className="tbc">[Title, organisation]</span></span>
                  </span>
                  <BioButton who="0" className="btn btn-out-d">Read full bio</BioButton>
                </li>
                <li>
                  <span>
                    <strong className="tbc">[Name]</strong>
                    <span className="s-small"><span className="tbc">[Title, organisation]</span></span>
                  </span>
                  <BioButton who="1" className="btn btn-out-d">Read full bio</BioButton>
                </li>
                <li>
                  <span>
                    <strong className="tbc">[Name]</strong>
                    <span className="s-small"><span className="tbc">[Title, organisation]</span></span>
                  </span>
                  <BioButton who="2" className="btn btn-out-d">Read full bio</BioButton>
                </li>
                <li>
                  <span>
                    <strong className="tbc">[Name]</strong>
                    <span className="s-small"><span className="tbc">[Title, organisation]</span></span>
                  </span>
                  <BioButton who="3" className="btn btn-out-d">Read full bio</BioButton>
                </li>
                <li>
                  <span>
                    <strong className="tbc">[Name]</strong>
                    <span className="s-small"><span className="tbc">[Title, organisation]</span></span>
                  </span>
                  <BioButton who="4" className="btn btn-out-d">Read full bio</BioButton>
                </li>
                <li>
                  <span>
                    <strong className="tbc">[Name]</strong>
                    <span className="s-small"><span className="tbc">[Title, organisation]</span></span>
                  </span>
                  <BioButton who="5" className="btn btn-out-d">Read full bio</BioButton>
                </li>
                <li>
                  <span>
                    <strong className="tbc">[Name]</strong>
                    <span className="s-small"><span className="tbc">[Title, organisation]</span></span>
                  </span>
                  <BioButton who="6" className="btn btn-out-d">Read full bio</BioButton>
                </li>
                <li>
                  <span>
                    <strong className="tbc">[Name]</strong>
                    <span className="s-small"><span className="tbc">[Title, organisation]</span></span>
                  </span>
                  <BioButton who="7" className="btn btn-out-d">Read full bio</BioButton>
                </li>
              </ol>
              <p className="s-small" style={{ marginTop: "20px" }}>
                {"One card per confirmed juror (name, role, full bio). "}
                <span className="tbc">Names, roles and bios TBC</span>
              </p>
            </div>
          </section>
        </div>
        )}
        <section className="final">
          <div className="wrap">
            <h2>Build the future of sport in Africa.</h2>
            <Link className={"btn" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
