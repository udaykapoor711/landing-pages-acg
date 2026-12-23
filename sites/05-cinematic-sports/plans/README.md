# Animation plans: direction 05, Cinematic Sports

Written by an animation audit on 2026-12-21. Each plan is self-contained.

| # | Plan | Severity | Status |
| :-- | :-- | :-- | :-- |
| 001 | [Stop the header shifting the page, and lay the mobile menu over it](001-header-no-shift-overlay-menu.md) | MEDIUM | DONE |
| 002 | [Strong ease-out for the reveal, `ease` for colour, press feedback on buttons](002-easing-tokens-and-press-feedback.md) | LOW | DONE |

**Order:** 001, then 002. They touch different files (`HeaderBar.tsx`, `globals.css`) and have
no hard dependency; 001 introduces the `180ms ease` colour timing that 002 aligns the buttons to.

## Cleared in the audit (no plan)

- The opening reveal: one-shot, 70ms stagger, 520ms (directive allows 400–600ms), off under
  reduced motion.
- No `transition: all`, no `scale(0)`, no animated layout properties, no hover-triggered movement.

## Not planned (missed opportunity)

- FAQ answers (`src/app/[lang]/faq/page.tsx:18`) snap open. A ~200ms height expand via
  `::details-content` + `interpolate-size: allow-keywords` would work in Chromium only.
