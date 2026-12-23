import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageCtx } from "@/mock/state";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const { lang, s, cta, L } = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
      <main className="x-main x-inner" id="main">
        <section className="page-head dark">
          <div className="wrap r-headgrid">
            <div><h1>About</h1></div>
            <div className="r-headpic">
              <Image src="/art/06/c6.svg" alt="" className="art" width={620} height={486} unoptimized />
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap orgs">
            <div className="org">
              <div className="ph">ACG logo TBC</div>
              <h2 style={{ fontSize: "26px", margin: "0" }}>African Collaborations Group (ACG)</h2>
              <p>
                {"African Collaborations Group (ACG) is a strategic project origination platform focused on bankable sport and entertainment district ecosystems across Africa. "}
                <span className="tbc">Approved boilerplate TBC</span>
              </p>
              <a className="small" href="#" style={{ fontWeight: "700" }}>{"ACG website "}<span className="tag">URL TBC</span></a>
            </div>
            <div className="org">
              <div className="ph">APO Group logo TBC</div>
              <h2 style={{ fontSize: "26px", margin: "0" }}>APO Group, strategic partner</h2>
              <p>
                APO Group, strategic partner, is a pan-African communications consultancy trusted by leading sports organisations, including the NBA, BAL, NFL, Rugby Africa and PFL Africa. It has strategic partnerships with ANOCA and AIPS, served as FIFA’s pan-African PR agency from 2020 to 2024, and collaborated with the IOC on the Dakar 2026 Youth Olympic Games. Through Africa Newsroom, it reaches more than 450,000 journalists across 54 African markets.
              </p>
              <a className="small" href="#" style={{ fontWeight: "700" }}>{"APO Group website "}<span className="tag">URL TBC</span></a>
            </div>
          </div>
        </section>
        <section className="sec ">
          <div className="wrap cols">
            <h2>{"Nicolas Pompigne-Mognard "}<span className="tag">section heading TBC</span></h2>
            <div>
              <div className="prose">
                <p className="lede">
                  Nicolas Pompigne-Mognard is a Franco-Gabonese entrepreneur and the founder of APO Group and African Collaborations Group (ACG). He has been recognised among the 100 Most Influential Africans in 2023 and again in 2024, and has been featured in international media including CNN, Forbes, Forbes Africa, and CNBC Africa.
                </p>
                <div className="pullblock">
                  <p>
                    In 2022, Nicolas was appointed as a member of the FIFA Task Force for Infrastructure Development in Africa, created to support FIFA President Gianni Infantino’s vision of accelerating FIFA-standard sport infrastructure development across the continent. Through that process, he was personally mandated by President Infantino to develop an integrated sport and entertainment district concept for Africa. Building on that experience, he founded African Collaborations Group (ACG) to focus on originating bankable sport and entertainment district projects, moving beyond single-venue development models towards mixed-use, revenue-generating and financially sustainable district ecosystems.
                  </p>
                </div>
                <details>
                  <summary style={{ cursor: "pointer", fontWeight: "700", color: "var(--pitch)" } as React.CSSProperties}>Read more</summary>
                  <p>
                    Nicolas holds advisory and governance roles across the wider sport, business, and Africa investment ecosystem. He serves as a Senior Advisory Board Member of the Canada-Africa Chamber of Business, Strategic Advisor to the Chief Executive Officer of the Royal African Society of the United Kingdom (RAS), and Strategic Advisor to the European Union-Africa Chamber of Commerce (EUACC). He is also a Member of the Africa Tech Festival/AfricaCom Leadership Council.
                  </p>
                  <p>
                    {"He sits on the Advisory Boards of the African Energy Chamber (AEC), the Critical Minerals Africa Group (CMAG), the World Football Summit (WFS), the Future Hospitality Summit (FHS) (formerly the Africa Hotel Investment Forum, AHIF), and the Africa Women Innovation & Entrepreneurship Forum (AWIEF)."}
                  </p>
                  <p>
                    He is a Member of the Pan-African Ubuntu Circle of The ONE Campaign, and an International Committee Member of the All Africa Music Awards (AFRIMA). He also serves as Special Advisor to the President of Rugby Africa, the governing body of rugby in Africa.
                  </p>
                  <p>
                    Previously, Nicolas was an Advisory Board Member of the EurAfrican Forum (2019 to 2025), a Member of the Sports Africa Investment Summit (SAIS) Advisory Committee (2024 to 2025), and an Advisory Board Member of the Bloomberg New Economy Gateway Africa conference (2023). He also served as a semi-final judge of Africa’s Business Heroes (also known as the Jack Ma Prize for Africa) in 2020 and 2021.
                  </p>
                </details>
              </div>
            </div>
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
