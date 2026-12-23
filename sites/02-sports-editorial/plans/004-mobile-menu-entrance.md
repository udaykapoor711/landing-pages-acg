# 004 — Mobile menu: short entrance from the header

- **Status**: DONE
- **Commit**: n/a (project is not a git repository; written 2026-12-21)
- **Severity**: LOW
- **Category**: Missed opportunity
- **Estimated scope**: 2 files, ~15 lines

## Problem

`src/components/HeaderBar.tsx` (mobile `<nav id="mobile-nav">`, below the
"Menu" button) toggles with the `hidden` attribute, so the panel appears all at
once. A brief entrance from the header explains where it came from.
Closing should stay instant (the system response snaps), which `hidden`
already gives.

```tsx
/* current */
<nav
  id="mobile-nav"
  aria-label="Mobile"
  hidden={!open}
  className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-ink-2 xl:hidden"
>
```

## Target

Entry only, with `@starting-style` (no JS):

```css
/* @layer components in src/app/globals.css */
.menu-panel {
  transition:
    opacity 200ms var(--ease-out),
    transform 200ms var(--ease-out);
}
@starting-style {
  .menu-panel {
    opacity: 0;
    transform: translateY(-8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .menu-panel {
    transition: opacity 200ms ease;
  }
  @starting-style {
    .menu-panel {
      transform: none;
    }
  }
}
```

`--ease-out` is `cubic-bezier(0.23, 1, 0.32, 1)`. If it is missing from
`@theme` (plan 002 not yet run), add it there.

## Steps

1. Add the CSS above at the end of `@layer components` in `src/app/globals.css`.
2. In `src/components/HeaderBar.tsx`, add `menu-panel` to the start of the mobile `<nav>` className.

## Boundaries

- Do not animate closing; do not replace `hidden` with conditional rendering or JS timers.
- Do not touch the scroll-lock `useEffect`, Escape handling or route-change close.
- If the code differs, STOP and report.

## Verification

- **Mechanical**: `npm run lint` and `npm run build` succeed.
- **Feel check** (DevTools device mode, 390px wide):
  - Tap Menu: the panel fades in while dropping 8px into place over 200ms, fast at the start.
  - Tap Close: it disappears immediately.
  - Tap Menu/Close quickly: no flashes, and the final state always matches the button label.
  - Reduced motion emulated: the panel only fades, with no vertical movement.
- **Done when**: the entrance plays on open and closing is instant.
