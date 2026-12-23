"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogoMark } from "@/mock/LogoMark";
import type { SiteState } from "@/lib/lifecycle";
import { useState, useEffect } from "react";

const NAV: [string, string][] = [
  ["The Prize", "/prize"], ["Challenges", "/challenges"], ["Prizes", "/prizes"], ["How to Enter", "/enter"],
  ["Jury", "/jury"], ["FAQ", "/faq"], ["Log in", "/submit"],
];

export function Header({ lang, cta, days, s }: { lang: string; cta: { label: string; href: string; tbc?: boolean }; days: number; s: SiteState }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const L = (p: string) => (p === "/" ? `/${lang}` : `/${lang}${p}`);
  const cur = (href: string) => (pathname === href ? "page" : undefined);
  const swap = (to: string) => pathname.replace(/^\/(en|fr)(?=\/|$)/, `/${to}`);
  void days; void router; void s;
  return (
    <>
      <header id="hdr" className={solid ? "solid" : undefined}>
        {" "}
        <div className="wrap hdr">
          {" "}
          <Link className="logo" href={L("/")}><LogoMark />Africa Sport Infrastructure Innovation Prize</Link>
          {" "}
          <nav aria-label="Main">
            <ul>
              <li>
                <Link href={L("/prize")} aria-current={cur(L("/prize"))}>The Prize</Link>
              </li>
              <li>
                <Link href={L("/challenges")} aria-current={cur(L("/challenges"))}>Challenges</Link>
              </li>
              <li>
                <Link href={L("/prizes")} aria-current={cur(L("/prizes"))}>Prizes</Link>
              </li>
              <li>
                <Link href={L("/enter")} aria-current={cur(L("/enter"))}>How to Enter</Link>
              </li>
              <li>
                <Link href={L("/jury")} aria-current={cur(L("/jury"))}>Jury</Link>
              </li>
              <li>
                <Link href={L("/faq")} aria-current={cur(L("/faq"))}>FAQ</Link>
              </li>
            </ul>
          </nav>
          {" "}
          <div className="right">
            <span className="lang"><b>EN</b>{" / "}<Link lang="fr" href={swap("fr")}>FR</Link></span>
            <Link className="login" href={L("/submit")}>Log in</Link>
            <Link className={"btn btn-a" + (cta.tbc ? " tbc" : "")} href={L(cta.href)}>{cta.label}</Link>
            <button className="menu" aria-expanded={menu} aria-controls="x-drawer" onClick={() => setMenu((m) => !m)}>Menu</button>
          </div>
          {" "}
        </div>
        {" "}
        <nav className={menu ? "x-drawer open" : "x-drawer"} id="x-drawer" aria-label="Mobile">
          {NAV.map(([label, path]) => (
            <Link key={label} href={L(path)} aria-current={label !== "Log in" ? cur(L(path)) : undefined} onClick={() => setMenu(false)}>
              {label}
            </Link>
          ))}
          <Link href={swap(lang === "fr" ? "en" : "fr")} lang={lang === "fr" ? "en" : "fr"}>
            {lang === "fr" ? "English" : "Français"}
          </Link>
        </nav>
      </header>
    </>
  );
}
