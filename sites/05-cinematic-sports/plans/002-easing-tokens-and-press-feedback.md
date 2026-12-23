# 002 — Strong ease-out for the reveal, `ease` for colour, press feedback on buttons

- **Status**: DONE
- **Commit**: n/a (`sites/05-cinematic-sports` is not a git repository; snapshot of 2026-12-21)
- **Severity**: LOW
- **Category**: Easing & duration / Cohesion & tokens / Physicality (press feedback)
- **Estimated scope**: 1 file (`src/app/globals.css`), ~12 changed lines

## Problem

1. The single motion token is a weak curve, used for both the hero reveal (movement) and button
   colour changes (hover):
   ```css
   /* src/app/globals.css:37 — current */
     --ease-ui: cubic-bezier(0.2, 0.7, 0.2, 1);
   ```
   ```css
   /* src/app/globals.css:217-219 — current */
       .reveal > * {
         animation: rise 520ms var(--ease-ui) both;
       }
   ```
   Entrances want a strong ease-out; colour/hover changes want plain `ease`.
2. Button colour transitions use `--ease-ui` at 180ms while the header (after plan 001) uses
   `180ms ease` — two curves for the same kind of change.
   ```css
   /* src/app/globals.css:126-129 — current */
       transition:
         background-color 180ms var(--ease-ui),
         color 180ms var(--ease-ui),
         border-color 180ms var(--ease-ui);
   ```
3. `.btn` (the primary conversion: "Submit your idea", "Enter this challenge") has no press
   feedback, so a tap gives no physical response before navigation.

## Target

```css
/* @theme in src/app/globals.css — replaces --ease-ui */
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
```

```css
/* .btn transition */
    transition:
      background-color 180ms ease,
      color 180ms ease,
      border-color 180ms ease,
      transform 160ms var(--ease-out);
```

```css
/* new rules, directly after the .btn block */
  .btn:active {
    transform: scale(0.97);
  }
  .btn:disabled:active,
  .btn[aria-disabled="true"]:active {
    transform: none;
  }
```

```css
/* reveal */
    .reveal > * {
      animation: rise 520ms var(--ease-out) both;
    }
```

Duration (520ms), stagger (70/140/210ms), the `rise` keyframes and the
`prefers-reduced-motion: no-preference` gate stay as they are: this is a one-off marketing
entrance, and the project directive allows a single 400–600ms reveal.

## Repo conventions to follow

- Motion tokens live in the `@theme` block at the top of `src/app/globals.css` (Tailwind v4).
  Defining `--ease-out` there also makes Tailwind's `ease-out` utility use the strong curve;
  `ease-out` is not currently used in `src/`, so nothing else changes.
- Component classes live in `@layer components` in the same file; exemplar: the `.btn` block
  at `src/app/globals.css:113-130`.

## Steps

1. In `src/app/globals.css` `@theme`, replace the line
   `--ease-ui: cubic-bezier(0.2, 0.7, 0.2, 1);` with
   `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);`.
2. In the `.btn` rule, replace the `transition:` declaration with the target `.btn transition`.
3. Directly after the closing `}` of the `.btn` rule, add the `.btn:active` and disabled rules
   from the target.
4. In the `.reveal > *` rule, change `var(--ease-ui)` to `var(--ease-out)`.
5. Run `grep -n "ease-ui" src -r`; it must return nothing. If anything else references it,
   STOP and report.

## Boundaries

- Do NOT touch any file other than `src/app/globals.css`.
- Do NOT change durations, delays, the `rise` keyframes, colours or button sizes.
- Do NOT gate the press scale behind `prefers-reduced-motion`: a 3% press is feedback, not travel.
- If the current code does not match the excerpts above, STOP and report.

## Verification

- **Mechanical**: from `sites/05-cinematic-sports`, `npm run lint` and `npm run build` pass;
  `grep -rn "ease-ui" src` returns nothing.
- **Feel check**:
  - Hard-reload `/en`: the headline, paragraph and buttons rise in sequence; the motion settles
    quickly with a long soft tail, nothing feels like it starts slow.
  - DevTools Animations panel at 10%: most of the 14px travel happens in the first ~150ms.
  - Press and hold "Submit your idea": it shrinks slightly (to 97%) and springs back on
    release; hover colour changes still fade over ~180ms.
  - A disabled button (submit form step with missing fields, if shown) does not shrink.
- **Done when**: the four target snippets are present verbatim and lint/build pass.
