# Cinematic Sports Websites — LLM Design Directive

Version: 1.0 | Scope: responsive web design and frontend implementation

## Design intent

**Goal:** Immersion, emotional storytelling and movement.

A film-like sports experience built from deliberate visual sequencing, dramatic photography and restrained motion, with a fast, accessible route to participation.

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

- MUST keep headline and primary CTA readable and actionable on initial load; never gate the experience behind a video or animation.
- Use a full-bleed establishing image or optional muted video with poster fallback, followed by medium shots and human detail shots. Use approved, authentic footage.
- Use dark and light sections as narrative chapters, with controlled contrast and consistent navigation. Use 80–128px section spacing desktop, 48–72px mobile.
- Art-direct mobile crops independently. Avoid mandatory scroll-jacking, horizontal scrolling or viewport-locked sections.

## Design tokens

These are suggested defaults, not verified ACG brand guidelines. Override with approved brand tokens; validate every actual foreground/background combination.

| Token | Suggested value |
|---|---|
| Dark canvas | `#101412` |
| Light text | `#F5F4EF` |
| Light section | `#F5F1E8` |
| Accent | `#D4FA38` |
| Display / body | Barlow Condensed / Manrope |
| Display size | `clamp(3rem, 8vw, 8rem)` |
| Overlay | dark gradient adjusted to meet text contrast |
| Motion | 180–300ms UI; 400–600ms optional reveals |
| Radius | 4–8px |

## Homepage composition

1. Opening frame: strong athlete/stadium image, brief headline and Explore challenges CTA; optional video only as enhancement.
2. Cut to action: challenge cards on a calm readable background; essential details visible without interaction.
3. Human story: documentary image sequence with concise captioned narrative.
4. Stadium vision: wide architectural frame and verified sustainability explanation.
5. Closing frame: bold participation CTA, then accessible footer.

## Component and interaction rules

Use poster images, responsive sources and explicit pause controls for persistent moving media. Do not autoplay audio. Prefer CSS opacity/transform transitions; avoid animating layout or scroll position. For reduced motion, use static imagery and instant state changes. Target LCP <=2.5s, INP <=200ms and CLS <=0.1 as performance goals; verify rather than promise. Keep registration and payment screens calm and motion-light.

## Anti-patterns (MUST NOT)

Avoid giant uncompressed background video, unreadable text on footage, excessive parallax, cursor effects, cinematic loading screens, fake documentary scenes and motion that delays navigation.

## When to choose this style

Use this style when emotional engagement and launch campaign storytelling are central. Treat cinema as progressive enhancement, not a dependency.

## Final acceptance checklist

- Static fallback communicates the full hero message and CTA.
- Reduced-motion mode preserves every interaction.
- Media does not block challenge discovery or entry.
- Contrast is checked against actual image/video frames.
- Universal implementation requirements above have been checked.
- Design choices and unresolved assumptions are documented.

## Copy-paste invocation

> Use this Markdown file as the governing visual design directive. Apply it to the supplied website brief and existing codebase. Follow all MUST rules, choose appropriate SHOULD defaults, preserve functionality and approved branding, and deliver the requested implementation. Do not blend in unrelated visual styles unless explicitly requested. Before final delivery, audit the result against the acceptance checklist and report any deviations.
