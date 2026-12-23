# Sports Editorial Web Design — LLM Design Directive

Version: 1.0 | Scope: responsive web design and frontend implementation

## Design intent

**Goal:** Athletic energy, ambition and participation.

A sports magazine meets a high-performance campaign: bold headlines, action images and an easy path from inspiration to entry.

## Operating instructions for the LLM

Act as a senior art director, UX designer and frontend engineer. Apply this guide to the supplied brief, not as a template to copy literally. Inspect existing code, brand assets, components and design tokens before editing. Preserve working functionality and approved identity. If this is a new build, define tokens first, then build reusable components. Treat MUST as mandatory and SHOULD as a default. Explicit client requirements override aesthetic defaults; accessibility, truthful content and functional usability always take priority.

### Project context (ACG challenge platform)

The proposed platform encourages people to enter sporting challenges to support financially sustainable stadium operations in Africa. Participation is the primary conversion; impact transparency is secondary but essential. This is a proposed product concept, not a verified existing ACG service. Do not invent stadium partnerships, impact numbers, entry fees, revenue allocations, testimonials or official branding. Use clearly marked placeholders in prototypes and verified data in production. Use the client's approved identity when available. Never imply that entry fees alone guarantee stadium self-sufficiency. Avoid charity-pity framing, national stereotypes and treating Africa as one homogeneous culture.

### Universal implementation requirements

- Use semantic HTML, logical heading order, keyboard navigation, visible focus, meaningful labels and accessible form errors. Target WCAG 2.2 AA contrast; do not communicate state by color alone.
- Support 360px, 768px and 1440px viewports and test intermediate widths. No horizontal overflow or clipped copy. Keep primary touch targets at least 44px where practical.
- Use responsive images, meaningful alt text, reserved aspect ratios and lazy loading below the fold. Use licensed or client-owned assets; mark concept renders as such.
- Provide real navigation and interaction states (hover, focus, loading, empty, error, success). Never create fake functional controls. Respect reduced-motion preferences.
- Keep challenge discovery, details, registration, payment (if applicable), confirmation and impact information clear. Show actual fees, eligibility, rules and allocation terms before commitment.
- Do not introduce unnecessary dependencies, change framework or break existing routes. Use CSS custom properties or the existing token system. Validate with the project's available lint, build and test commands.

### Expected output

Before implementing, briefly state the chosen visual system and any assumptions. Then produce the requested design/code, including responsive behavior and interaction states. If asked for a design specification only, provide tokens, layout, components and acceptance criteria instead of code. Report what was tested and what remains unverified. Never claim visual or functional tests were run unless they were.

## Style-specific visual rules

- MUST use a 12-column desktop grid with deliberate headline/image tension; stack logically on mobile.
- MUST give each section one focal point: headline, athlete image or challenge CTA. Use occasional full-bleed images, not every section.
- SHOULD use 64–112px desktop section gaps, 40–64px mobile. Use cropped action photography with faces and limbs protected by art-directed crops.
- Use large condensed type, short verbs and numbered editorial sections; reserve uppercase for short headings and labels.

## Design tokens

These are suggested defaults, not verified ACG brand guidelines. Override with approved brand tokens; validate every actual foreground/background combination.

| Token | Suggested value |
|---|---|
| Background | `#F5F4EF` |
| Text / dark panel | `#151515` |
| Energy accent | `#D4FA38` |
| Secondary | `#174D39` |
| Display / body | Barlow Condensed / Inter |
| Display size | `clamp(3rem, 8vw, 8rem)` |
| Body | 16–18px, line-height 1.55 |
| Radius | 4–8px |
| Motion | 160–240ms |

## Homepage composition

1. Hero: action image, decisive headline (e.g. Play for something bigger), one dominant Explore challenges CTA.
2. Challenge discovery: filter by activity, difficulty and duration where data supports them; prioritize active opportunities.
3. Featured challenge: magazine-like spread with actual rules, dates and participation benefit.
4. Impact story: real community/stadium photography and transparent financial explanation.
5. How it works, FAQs and final entry CTA.

## Component and interaction rules

Use image-led challenge cards with sport label, title, dates, distance or goal, entry terms and status. Keep progress indicators clearly labeled. Use a compact sticky registration CTA on mobile only if it does not obscure content. Make leaderboards optional and avoid shaming beginners.

## Anti-patterns (MUST NOT)

Avoid generic fitness dashboard aesthetics on marketing pages, excessive slanted shapes, noisy overlays, all-caps paragraphs, artificial urgency and aggressive competition language.

## When to choose this style

Use this style when challenge discovery and conversion are the highest priorities. Combine elite-looking craft with inclusive language and diverse ability levels.

## Final acceptance checklist

- A new visitor can find a challenge immediately.
- Action images remain readable at mobile crops.
- Entry terms are visible without hover.
- Editorial energy does not compromise form usability.
- Universal implementation requirements above have been checked.
- Design choices and unresolved assumptions are documented.

## Copy-paste invocation

> Use this Markdown file as the governing visual design directive. Apply it to the supplied website brief and existing codebase. Follow all MUST rules, choose appropriate SHOULD defaults, preserve functionality and approved branding, and deliver the requested implementation. Do not blend in unrelated visual styles unless explicitly requested. Before final delivery, audit the result against the acceptance checklist and report any deviations.
