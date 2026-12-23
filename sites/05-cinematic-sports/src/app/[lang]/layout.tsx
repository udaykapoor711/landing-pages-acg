import type { Metadata } from "next";
import { Manrope, Barlow_Condensed } from "next/font/google";
import { Header } from "@/mock/Header";
import { Footer } from "@/mock/Footer";
import { CookieBanner } from "@/mock/Interactive";
import { getLocale, LOCALES } from "@/lib/i18n";
import { ctaFor, getSiteState } from "@/lib/lifecycle";
import "../globals.css";

const f0 = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-manrope" });
const f1 = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-barlow" });

const PRIZE = "Africa Sport Infrastructure Innovation Prize";

export const metadata: Metadata = {
  title: { default: PRIZE, template: `%s | ${PRIZE}` },
  description:
    "A global competition inviting the world's boldest thinkers to solve 10 challenges facing sport and entertainment districts across Africa.",
};

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  const s = await getSiteState();
  return (
    <html lang={lang} className={`${f0.variable} ${f1.variable}`}>
      <body className={lang === "fr" ? "x-fr" : undefined}>
        <div className="x-fr-note" role="status">
          Version française — traduction fournie par ACG <span className="x-tag">FR copy TBC</span>, showing English copy
        </div>
        <Header lang={lang} cta={ctaFor(s)} days={s.daysToDeadline} s={s} />
        {children}
        <Footer lang={lang} />
        <CookieBanner />
      </body>
    </html>
  );
}
