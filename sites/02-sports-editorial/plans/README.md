# Animation plans

From an `improve-animations` audit of the 02 Sports Editorial site (2026-12-21).
The motion surface is small (button colour and press, colour-only link hovers,
smooth in-page scrolling); the rest was already right.

| # | Title | Severity | Status |
| --- | --- | --- | --- |
| 001 | [Reduced motion: drop movement, keep colour feedback](001-reduced-motion-keep-feedback.md) | MEDIUM | DONE |
| 002 | [Buttons: correct curves, gate hover to pointer devices](002-button-easing-and-touch-hover.md) | MEDIUM | DONE |
| 003 | [FAQ: animate the answer open and closed](003-faq-accordion-height.md) | LOW | DONE |
| 004 | [Mobile menu: short entrance from the header](004-mobile-menu-entrance.md) | LOW | DONE |

**Order:** 002 → 001 → 003 → 004. Plan 002 adds the `--ease-out` token that 003
and 004 use. Plan 001's override must sit after `.btn:active`. All four plans
edit `src/app/globals.css`, so run them one after another, not in parallel.
