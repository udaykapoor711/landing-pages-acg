# 002 — Buttons: correct curves, gate hover to pointer devices

- **Status**: DONE
- **Commit**: n/a (project is not a git repository; written 2026-12-21)
- **Severity**: MEDIUM
- **Category**: Easing & duration / Accessibility
- **Estimated scope**: 1 file, ~40 lines

## Problem

`src/app/globals.css` (`.btn`, around line 165) runs colour changes and the
press transform on one custom curve, `--ease-ui: cubic-bezier(0.2, 0.7, 0.2, 1)`
(defined at `src/app/globals.css:34`):

```css
/* current */
transition:
  background-color 160ms var(--ease-ui),
  color 160ms var(--ease-ui),
  border-color 160ms var(--ease-ui),
  transform 160ms var(--ease-ui);
```

Colour changes should use `ease`; the press transform should use a strong
ease-out. Separately, the button hover rules are plain `:hover`:

```css
.btn-primary:hover { background: var(--color-lime-hi); }
.on-dark .btn-primary:hover { border-color: var(--color-lime-hi); }
.btn-secondary:hover { background: var(--color-ink); border-color: var(--color-ink); color: #fff; }
.on-dark .btn-secondary:hover { background: #fff; border-color: #fff; color: var(--color-ink); }
.btn-ink:hover { background: var(--color-ink-2); border-color: var(--color-ink-2); }
```

On touch screens a tap triggers `:hover`, which sticks: a tapped secondary
button on the dark hero stays filled white. (Tailwind `hover:` utilities used
elsewhere are already gated by Tailwind v4; only these hand-written rules are not.)

## Target

Token in `@theme` (replace `--ease-ui`; it is used only by `.btn`):

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
```

```css
.btn {
  /* …existing layout props unchanged… */
  transition:
    background-color 160ms ease,
    color 160ms ease,
    border-color 160ms ease,
    transform 160ms var(--ease-out);
}
.btn:active { transform: scale(0.98); }   /* unchanged */

@media (hover: hover) and (pointer: fine) {
  .btn-primary:hover { background: var(--color-lime-hi); }
  .on-dark .btn-primary:hover { border-color: var(--color-lime-hi); }
  .btn-secondary:hover { background: var(--color-ink); border-color: var(--color-ink); color: #fff; }
  .on-dark .btn-secondary:hover { background: #fff; border-color: #fff; color: var(--color-ink); }
  .btn-ink:hover { background: var(--color-ink-2); border-color: var(--color-ink-2); }
}
```

## Repo conventions to follow

- Tokens live in the `@theme` block at the top of `src/app/globals.css`.
- Component rules live in `@layer components` in the same file.

## Steps

1. In `@theme`, replace `--ease-ui: cubic-bezier(0.2, 0.7, 0.2, 1);` with `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);`. Grep `src/` for `--ease-ui`; there must be no other user.
2. Replace the `.btn` `transition` declaration with the target above.
3. Remove the five `:hover` rules listed in Problem from their current places and put them, unchanged, inside one `@media (hover: hover) and (pointer: fine) { … }` block placed directly after the `.btn-ink` rule (before `.btn:disabled`), so `.btn:disabled` still wins.

## Boundaries

- Only `src/app/globals.css`. Do not touch the Tailwind `hover:` utilities in TSX files.
- Do not change colours, durations (stay 160ms) or the 0.98 press scale.
- If the code differs from the excerpts, STOP and report.

## Verification

- **Mechanical**: `npm run lint` and `npm run build` succeed; `grep -rn "ease-ui" src` returns nothing.
- **Feel check**:
  - Desktop: hover each button type (lime on hero, outline on hero, outline on light, black on the lime closing band). The colour fades over ~160ms with no lag at the start.
  - Press and hold: the button shrinks quickly to 0.98, then settles back on release. In DevTools Animations at 10%, the shrink front-loads (most movement in the first third).
  - DevTools device mode (touch): tap "Explore the challenges" on the home hero, go back. The button is not stuck white.
- **Done when**: all hover rules for `.btn-*` sit inside the media query, and `.btn` transitions match the target.
