# 001 — Reduced motion: drop movement, keep colour feedback

- **Status**: DONE
- **Commit**: n/a (project is not a git repository; written 2026-12-21)
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 1 file, ~10 lines

## Problem

`src/app/globals.css:62` kills every transition for users who ask for reduced motion:

```css
/* src/app/globals.css:62 — current (inside @layer base) */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition: none !important;
  }
}
```

Reduced motion means fewer and gentler animations, not zero. The site's
transitions are colour changes (buttons, nav links, footer links, challenge
index) plus one movement: the button press `transform: scale(0.98)`
(`src/app/globals.css:171`). Only the movement should go.

## Target

```css
/* inside @layer base, replacing the block above */
@media (prefers-reduced-motion: reduce) {
  .btn:active {
    transform: none;
  }
}
```

Colour transitions stay. `scroll-behavior: smooth` is already gated behind
`prefers-reduced-motion: no-preference` at `src/app/globals.css:41` — leave it.

## Steps

1. In `src/app/globals.css`, delete the `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; } }` block in `@layer base`.
2. At the end of `@layer components` (after the `.tbc-note` rule), add:
   ```css
   @media (prefers-reduced-motion: reduce) {
     .btn:active {
       transform: none;
     }
   }
   ```
   (It must be in `@layer components` so it overrides `.btn:active` in the same layer.)

## Boundaries

- Only `src/app/globals.css`. No markup changes. No new dependencies.
- If plan 002 has already been executed, `.btn:active` may be inside a different block — keep this override after it.
- If the code differs from the excerpt, STOP and report.

## Verification

- **Mechanical**: `npm run lint` and `npm run build` succeed.
- **Feel check**: DevTools → Rendering → emulate `prefers-reduced-motion: reduce`.
  - Hovering a button still fades its colour over ~160ms.
  - Pressing a button does not shrink.
  - With emulation off, pressing shrinks to 0.98 again.
- **Done when**: no `transition: none !important` remains in `globals.css`.
