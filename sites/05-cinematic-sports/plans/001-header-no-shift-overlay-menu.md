# 001 — Stop the header shifting the page, and lay the mobile menu over it

- **Status**: DONE
- **Commit**: n/a (`sites/05-cinematic-sports` is not a git repository; snapshot of 2026-12-21)
- **Severity**: MEDIUM
- **Category**: Physicality & origin / Missed opportunities (jarring state change)
- **Estimated scope**: 1 file (`src/components/HeaderBar.tsx`), ~10 changed lines

## Problem

Two layout jumps come from the header, both measured in headless Chrome at 390×844:

1. **1px jump on scroll.** On Home the header is transparent over the opening frame and turns solid
   once a sentinel scrolls out of view. The border is only *added* when solid, so the header grows
   76px → 77px and every element below moves down 1px at that moment (`h1` absolute top 144 → 145).
2. **Mobile menu pushes the page.** The menu `<nav>` sits in normal flow inside the sticky header,
   so opening it grows the header 76px → 543px and pushes the whole page down 467px. It also
   appears while the header background is still fading in from transparent (sampled header
   background: `rgba(16,20,18,0.086)` → `0.647` → `0.863` → `0.96` → solid over ~160ms), so for
   the first frames the menu text sits on the photo.

```tsx
/* src/components/HeaderBar.tsx:72-77 — current */
  return (
    <header
      className={`on-dark sticky top-0 z-30 transition-colors duration-200 ${
        clear ? "!bg-transparent" : "border-b border-rule"
      }`}
    >
```

```tsx
/* src/components/HeaderBar.tsx:134-139 — current */
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="max-h-[calc(100svh-76px)] overflow-y-auto overscroll-contain border-t border-rule xl:hidden"
      >
```

Context: `clear` is defined at `src/components/HeaderBar.tsx:48` as
`const clear = isHome && overFrame && !open;` — so opening the menu already makes the header
solid; the problem is only that the change is *transitioned*.

## Target

- The header's bottom rule is drawn with an inset box-shadow (no layout box), so the header is
  always exactly 76px tall. While clear, the shadow colour is transparent.
- Background and rule colour change with `180ms ease` (a colour change → `ease`), **except** when
  the menu is open: then the transition is removed so the header snaps solid in the same frame the
  menu appears.
- The mobile menu is absolutely positioned under the header (`top-full`), over the page, with its
  own `bg-night` background. It enters with opacity 0 → 1 and an 8px drop (`translate` −8px → 0)
  over 200ms with `cubic-bezier(0.23, 1, 0.32, 1)`, using `@starting-style` (Tailwind `starting:`
  variant). Under reduced motion, only the opacity fades (no movement). Closing stays instant
  (`hidden` removes it; the user is navigating away or dismissing).

```tsx
/* target, src/components/HeaderBar.tsx */
  // Colour changes ease; when the menu opens the header snaps solid instead.
  const fade = open
    ? ""
    : "transition-[background-color,box-shadow] duration-[180ms] ease-[ease]";

  return (
    <header
      className={`on-dark sticky top-0 z-30 ${fade} ${
        clear
          ? "!bg-transparent shadow-[inset_0_-1px_0_transparent]"
          : "shadow-[inset_0_-1px_0_var(--color-rule)]"
      }`}
    >
```

```tsx
/* target, mobile menu */
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-76px)] overflow-y-auto overscroll-contain border-t border-rule bg-night transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] starting:opacity-0 motion-safe:starting:-translate-y-2 xl:hidden"
      >
```

## Repo conventions to follow

- Tailwind CSS v4 utilities inline in `className`; colour tokens come from `@theme` in
  `src/app/globals.css` (`--color-night`, `--color-rule`). `.on-dark` (globals.css) redefines
  `--color-rule` for dark surfaces, and the `<header>` itself carries `on-dark`, so
  `var(--color-rule)` resolves to the dark rule colour.
- `-translate-y-2` is 0.5rem = 8px. Tailwind v4 translate utilities set the `translate`
  property, which is why the transition list is `[opacity,translate]`, not `transform`.
- Exemplar of a conditional class string in this file: the `lang` links at
  `src/components/HeaderBar.tsx:58-63`.

## Steps

1. In `src/components/HeaderBar.tsx`, directly after line 48
   (`const clear = isHome && overFrame && !open;`), add:
   ```tsx
   // Colour changes ease; when the menu opens the header snaps solid instead.
   const fade = open
     ? ""
     : "transition-[background-color,box-shadow] duration-[180ms] ease-[ease]";
   ```
2. Replace the `<header className=...>` expression (current lines 74-76) with exactly the target
   header `className` shown above. `border-b border-rule` and `transition-colors duration-200`
   must no longer appear on the `<header>`.
3. Replace the mobile `<nav>` `className` (current line 138) with exactly the target menu
   `className` shown above. Keep `id`, `aria-label` and `hidden={!open}` unchanged.

## Boundaries

- Do NOT touch any file other than `src/components/HeaderBar.tsx`.
- Do NOT change the IntersectionObserver logic, `clear`, nav items, links or text.
- Do NOT add dependencies, a scroll listener, or exit animations.
- If the current code does not match the excerpts above, STOP and report instead of improvising.

## Verification

- **Mechanical**: from `sites/05-cinematic-sports`, `npm run lint` (no errors) and
  `npm run build` (completes).
- **Measure** (DevTools console on `/en` at 390px wide):
  - `document.querySelector('header').offsetHeight` is `76` at `scrollY` 0 and at `scrollY` 200.
  - Opening the menu leaves `document.getElementById('why').getBoundingClientRect().top + scrollY`
    unchanged (the page is no longer pushed down).
- **Feel check**:
  - Scroll slowly past the opening frame: the header fills and its bottom rule appears with no
    jump in the page below.
  - Open the menu at the top of Home: the header is solid on the first frame; the panel drops
    in 8px and fades, and never shows text over the photo.
  - DevTools Animations panel at 10%: the panel moves on a strong ease-out (most of the travel
    in the first third), no overshoot.
  - Rendering panel → emulate `prefers-reduced-motion: reduce`: the panel fades but does not move.
- **Done when**: both measurements hold and lint/build pass.
