# Africa Sport Infrastructure Innovation Prize: site (direction 03, Contemporary Pan-African)

Next.js 16 (App Router, Cache Components) and Tailwind CSS v4. Built from
`mockups/03-contemporary-pan-african`, `desgin/03-contemporary-pan-african.md` and the
anti-AI-slop checklist. Content, routes, lifecycle and the entry form are shared with site 01.

```bash
npm install
npm run dev        # http://localhost:3000, redirects to /en
npm run build && npm start
```

## Structure

| Path | What |
| :-- | :-- |
| `src/app/[lang]/` | All pages, under `/en` and `/fr` (URLs follow Attachment C: `/prize`, `/challenges`, `/prizes`, `/enter`, `/dates`, `/jury`, `/faq`, `/about`, `/rules`, `/privacy`, `/contact`, `/submit`, `/finalists`, `/winner`) |
| `src/content/site.ts` | Page copy, verbatim from Attachment C |
| `src/content/form.ts` | Entry form fields and declarations, verbatim from Attachment D |
| `src/content/images.ts` | Proposed Unsplash photos with captions and credits (pending ACG approval) |
| `src/lib/lifecycle.ts` | Calendar and site state (open, jury published, closed, finalists, winner) |
| `src/proxy.ts` | Redirects paths without a locale to `/en` or `/fr` |

## Site state

The state comes from today's date against `MILESTONES` in `src/lib/lifecycle.ts`
and is cached for an hour. To preview another state, set `SITE_PHASE` at build
time (see `.env.example`). Before 15 January 2027 the site shows the open
state, since no pre-launch state has been specified.

## Review markers

Content ACG has not confirmed renders with a dashed amber outline or a small
"TBC" label (`<Tbc>` / `<TbcNote>`). Set `NEXT_PUBLIC_SHOW_TBC=false` to hide them.

## Not done yet

- French copy: FR routes show the English copy with a notice.
- Entry form submits nowhere. See the TODO in `src/app/[lang]/submit/EntryForm.tsx`
  (accounts, one-time code, upload storage, page-count check, malware scan, email).
- Cookie consent and analytics.
- Brand colours and logos (tokens in `src/app/globals.css`).
- Cultural / local stakeholder review of the visual identity (directive requirement).

## Design notes (direction 03)

- Tokens: deep green `#102C24`, terracotta `#E96B35`, lime `#E7FF43`, carbon `#131513`.
  Barlow Condensed 700/800 for display, Manrope for body. Radius 4px (inputs) and 8px.
- Reading surfaces are white and a cool mist `#E8ECE7`, not the mockup's cream.
- Motif: running-track lanes from stadium geometry (`src/components/Track.tsx`): the oval
  on the home hero and closing, straight lane lines under the header and page heads.
  Provisional until the Prize logo exists.
- Challenges are track lanes (lane number = challenge number), not cards.
- Terracotta is never body text (3.2:1 on white). It is used only for large numerals, lines and focus rings.
- Avoided on purpose: arrows on buttons, eyebrows, pills, sparkle icons, glows, left-border
  callouts, scroll fades, card grids, invented stats.
