"use client";

import { useEffect, useRef, useState } from "react";

const NUMBERS = Array.from({ length: 10 }, (_, i) => i + 1);

/** Sticky 1-10 bar. Highlights the challenge crossing the middle of the screen; none above or below the list. */
export function ChallengeRail() {
  const [active, setActive] = useState<number | null>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const n = Number(e.target.id.slice(1));
          setActive((cur) => (e.isIntersecting ? n : cur === n ? null : cur));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const n of NUMBERS) {
      const el = document.getElementById(`c${n}`);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  // On narrow screens the bar scrolls sideways: keep the active number in view.
  useEffect(() => {
    const el = bar.current;
    const a = el?.querySelector<HTMLElement>("[aria-current]");
    if (!el || !a) return;
    const box = el.getBoundingClientRect();
    const r = a.getBoundingClientRect();
    el.scrollLeft += r.left + r.width / 2 - (box.left + box.width / 2);
  }, [active]);

  return (
    <nav className="c-rail" aria-label="Challenges">
      <div className="wrap" ref={bar}>
        {NUMBERS.map((n) => (
          <a key={n} href={`#c${n}`} aria-current={active === n ? "location" : undefined}>
            {n}
          </a>
        ))}
      </div>
    </nav>
  );
}
