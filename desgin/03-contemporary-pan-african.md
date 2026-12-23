# Contemporary Pan-African Branding — LLM Design Directive

Version: 1.0 | Scope: responsive web design and frontend implementation

## Design intent

**Goal:** Cultural confidence, local specificity and collective ownership.

A contemporary African-led sporting identity: modern typography, purposeful color and authentic place-based storytelling rather than generic cultural motifs.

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

- MUST anchor visual choices in approved client identity and specific audience/location research; Africa is not a single visual culture.
- Use a 12-column editorial grid with adaptable geometric compositions. Establish a repeatable modular graphic motif from relevant stadium geometry, movement paths or commissioned local artwork.
- SHOULD balance bold color fields with warm neutral reading surfaces and ample whitespace (64–112px desktop, 40–64px mobile).
- Use authentic, permissioned photography of varied ages, genders, abilities and local contexts. Provide local attribution when relevant. Never invent cultural provenance.

## Design tokens

These are suggested defaults, not verified ACG brand guidelines. Override with approved brand tokens; validate every actual foreground/background combination.

| Token | Suggested value (not official) |
|---|---|
| Deep green | `#102C24` |
| Warm neutral | `#F5F1E8` |
| Terracotta | `#E96B35` |
| Energy accent | `#E7FF43` |
| Carbon | `#131513` |
| Display / body | Barlow Condensed / Manrope |
| Display size | `clamp(2.75rem, 7vw, 7rem)` |
| Radius | 4–10px |
| Motion | 180–250ms |

## Homepage composition

1. Hero: locally grounded human image and an invitation centered on agency and participation.
2. Explore challenges: clear sport and location filters where applicable, accessible difficulty labels.
3. Community stories: named, consented voices from relevant communities; avoid fabricated quotes.
4. Stadium sustainability: explain the actual financial mechanism and local context.
5. Partner/organizer information and a final participation invitation.

## Component and interaction rules

Use branded challenge cards with a restrained motif strip, region label where verified and consistent entry information. Localize currencies, date formats, language and payment options based on actual market requirements. Design for variable text lengths and low-bandwidth conditions. Use dark text on lime and terracotta only when contrast is verified.

## Anti-patterns (MUST NOT)

Avoid indiscriminate kente/adinkra/tribal pattern borrowing, generic safari imagery, flags as decoration, poverty imagery, savior narratives and unverified claims of pan-African coverage.

## When to choose this style

Use this style when the identity and sense of community are central. Obtain client or local stakeholder review for cultural specificity before launch.

## Final acceptance checklist

- Imagery and language preserve dignity and agency.
- Cultural elements have a clear rationale and appropriate permission.
- No invented locations, languages or partnerships.
- Brand color does not reduce legibility or transaction clarity.
- Universal implementation requirements above have been checked.
- Design choices and unresolved assumptions are documented.

## Copy-paste invocation

> Use this Markdown file as the governing visual design directive. Apply it to the supplied website brief and existing codebase. Follow all MUST rules, choose appropriate SHOULD defaults, preserve functionality and approved branding, and deliver the requested implementation. Do not blend in unrelated visual styles unless explicitly requested. Before final delivery, audit the result against the acceptance checklist and report any deviations.
