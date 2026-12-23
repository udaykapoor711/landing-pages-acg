# 003 — FAQ: animate the answer open and closed

- **Status**: DONE
- **Commit**: n/a (project is not a git repository; written 2026-12-21)
- **Severity**: LOW
- **Category**: Missed opportunity
- **Estimated scope**: 2 files, ~20 lines

## Problem

`src/app/[lang]/faq/page.tsx:18` uses native `<details>`; answers appear and
vanish in one frame, and the rows below jump by the answer's height. Measured
height is the documented exception to "transform and opacity only" for
accordions.

```tsx
/* src/app/[lang]/faq/page.tsx:18 — current */
<details key={f.id} id={f.id} className="group border-b border-rule">
```

## Target

Progressive enhancement with `::details-content` + `interpolate-size`
(Chromium 131+; other browsers keep today's instant toggle, which is fine):

```css
/* @layer components in src/app/globals.css */
.accordion {
  interpolate-size: allow-keywords;
}
.accordion::details-content {
  block-size: 0;
  overflow: clip;
  transition:
    block-size 200ms var(--ease-out),
    content-visibility 200ms allow-discrete;
}
.accordion[open]::details-content {
  block-size: auto;
}
@media (prefers-reduced-motion: reduce) {
  .accordion::details-content {
    transition: none;
  }
}
```

Wrap all of it in `@supports selector(::details-content) { … }` so browsers
without support never get `block-size: 0` on the content.

`--ease-out` is `cubic-bezier(0.23, 1, 0.32, 1)`. If plan 002 has not run yet
and `--ease-out` is missing from `@theme`, add
`--ease-out: cubic-bezier(0.23, 1, 0.32, 1);` to `@theme` in `src/app/globals.css`.

## Steps

1. Add the CSS above, wrapped in `@supports selector(::details-content)`, at the end of `@layer components` in `src/app/globals.css`.
2. In `src/app/[lang]/faq/page.tsx`, change the `<details>` className from `"group border-b border-rule"` to `"accordion group border-b border-rule"`.
3. Do not add the class to the other `<details>` (jury bios, About "Read more", LegalDoc contents); they are out of scope.

## Boundaries

- Only the two files above. No JS, no new dependencies, no markup restructuring.
- Keep the `+`/`−` swap as is (no rotation).
- If the code differs, STOP and report.

## Verification

- **Mechanical**: `npm run lint` and `npm run build` succeed.
- **Feel check** (Chrome 131+ at `/en/faq`):
  - Open a question: the answer grows over 200ms, starting fast; rows below slide down rather than jump.
  - Close it: it collapses over 200ms; the text is not visible after it finishes.
  - Click open/close rapidly: the height reverses from where it is, with no restart from zero.
  - Safari/Firefox: toggling still works instantly, and answers are never stuck at zero height.
  - Reduced motion emulated: toggling is instant.
  - Link to `/en/faq#<id>`: the target opens without issue (open state still works).
- **Done when**: FAQ answers animate in Chromium and remain fully usable elsewhere.
