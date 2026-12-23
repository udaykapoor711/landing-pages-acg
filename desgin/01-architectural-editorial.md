# Architectural Editorial Design — LLM Design Directive

Version: 1.0 | Scope: responsive web design and frontend implementation

## Design intent

**Goal:** Spatial clarity, architectural scale and institutional credibility.

An architecture publication translated into a usable participation platform: generous space, measured geometry and carefully sequenced evidence.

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

- MUST use a disciplined 12-column desktop grid, 8 columns on tablet and 4 on mobile; desktop gutters 24–32px, mobile margins 20px. Max content width 1440px.
- MUST use strong horizontal rules, aligned image edges and a clear editorial reading order. Allow selected images to span 7–8 columns; avoid decorative asymmetry that disrupts reading.
- SHOULD use section spacing of 96–144px desktop and 56–80px mobile. Keep related metadata tightly grouped.
- Use a large establishing stadium photograph or approved architectural render, followed by detail images, plans or diagrams only when available. Caption location, project status and image type.

## Design tokens

These are suggested defaults, not verified ACG brand guidelines. Override with approved brand tokens; validate every actual foreground/background combination.

| Token | Suggested value |
|---|---|
| Background | `#F4F1EA` |
| Text | `#202523` |
| Brand accent | `#174D39` |
| Rule | `#C8C9C1` |
| Display / body | Manrope / Inter |
| Display size | `clamp(2.75rem, 6vw, 6rem)` |
| Body | 16–18px, line-height 1.6 |
| Radius | 0–4px |
| Motion | 180–240ms opacity/transform |

## Homepage composition

1. Hero: editorial headline and primary CTA in 5 columns; stadium image in 7 columns. Stack headline, CTA, then image on mobile.
2. Challenges: three image-led listings with consistent metadata and a clear entry CTA; use a single column on small screens.
3. Stadium vision: full-width panorama, explanatory text and factual captions.
4. Impact: operating-cost coverage and revenue allocation explained with dates, definitions and sources; show an unavailable-data state when needed.
5. Closing: compact invitation to participate and institutional footer.

## Component and interaction rules

Challenge cards resemble project index entries: image, index number, title, duration, eligibility, fee if applicable, CTA. Use line-separated metric rows rather than decorative dashboard cards. Forms remain conventional and readable. Diagrams require text alternatives.

## Anti-patterns (MUST NOT)

Avoid generic luxury real estate styling, huge whitespace that hides actions, decorative blueprint overlays, fake renders and thin low-contrast type.

## When to choose this style

Use this style when trust, stadium vision and long-term infrastructure credibility lead the brief. The challenge CTA must remain visible before the first major scroll.

## Final acceptance checklist

- Grid edges and captions align across sections.
- Architectural imagery provides context rather than decoration.
- No speculative render is presented as a completed stadium.
- Participation is still the most prominent actionable path.
- Universal implementation requirements above have been checked.
- Design choices and unresolved assumptions are documented.

## Copy-paste invocation

> Use this Markdown file as the governing visual design directive. Apply it to the supplied website brief and existing codebase. Follow all MUST rules, choose appropriate SHOULD defaults, preserve functionality and approved branding, and deliver the requested implementation. Do not blend in unrelated visual styles unless explicitly requested. Before final delivery, audit the result against the acceptance checklist and report any deviations.
