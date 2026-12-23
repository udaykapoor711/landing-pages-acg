# Swiss Athletic Typography — LLM Design Directive

Version: 1.0 | Scope: responsive web design and frontend implementation

## Design intent

**Goal:** Precision, rhythm and typographic hierarchy.

International Typographic Style adapted to sport: an objective modular grid, purposeful asymmetry, strong sans-serif hierarchy and restrained graphic accents.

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

- MUST use a 12-column desktop, 8-column tablet and 4-column mobile grid; align text, numbers, rules and imagery to common edges.
- MUST use flush-left, ragged-right typography by default. Do not center long text blocks. Use consistent baseline spacing and tabular numerals for metrics.
- Use asymmetry via column spans and intentional whitespace, not arbitrary offsets. Keep a small set of type sizes and weights.
- Use track-line geometry, simple arrows and numbered section markers only when they reinforce hierarchy or orientation.

## Design tokens

These are suggested defaults, not verified ACG brand guidelines. Override with approved brand tokens; validate every actual foreground/background combination.

| Token | Suggested value |
|---|---|
| Paper | `#FAF9F5` |
| Ink | `#111111` |
| Accent | `#D4FA38` |
| Rule | `#D1D1CC` |
| Typeface | Inter or a licensed Helvetica-style grotesk |
| Optional display | Barlow Condensed |
| Type scale | 12, 14, 16, 20, 24, 32, 48, 72, 96px (fluid at large sizes) |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96px |
| Radius | 0–4px |

## Homepage composition

1. Hero: oversized left-aligned headline spanning 7–8 columns, supporting image or numeric motif on remaining columns, prominent CTA.
2. Challenge index: structured list or grid with consistent columns and sort/filter controls; mobile rows become stacked cards.
3. Featured story: two-column editorial spread with clear caption hierarchy.
4. Impact ledger: aligned labels, dates, units and values; accessible tables or responsive definitions.
5. Registration CTA and structured footer.

## Component and interaction rules

Buttons use solid high-contrast fills and consistent labels. Challenge data uses typographic hierarchy instead of decorative pills everywhere. Use simple CSS grid, fluid clamp sizes and logical spacing tokens. Charts need labeled axes or direct labels and a textual summary.

## Anti-patterns (MUST NOT)

Avoid excessive font families, arbitrary letter spacing, tiny labels, centered everything, glassmorphism, decorative shadows and grid rigidity that causes mobile overflow.

## When to choose this style

Use this style when the site needs a clear, scalable design system and data-heavy challenge/impact pages. Introduce human photography so the system does not feel sterile.

## Final acceptance checklist

- Typography establishes hierarchy without relying on color.
- All repeated metadata shares a common alignment system.
- Numbers have units, dates and contextual labels.
- Layout reflows without horizontal scrolling.
- Universal implementation requirements above have been checked.
- Design choices and unresolved assumptions are documented.

## Copy-paste invocation

> Use this Markdown file as the governing visual design directive. Apply it to the supplied website brief and existing codebase. Follow all MUST rules, choose appropriate SHOULD defaults, preserve functionality and approved branding, and deliver the requested implementation. Do not blend in unrelated visual styles unless explicitly requested. Before final delivery, audit the result against the acceptance checklist and report any deviations.
