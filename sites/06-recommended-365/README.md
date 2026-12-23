# Africa Sport Infrastructure Innovation Prize: site (direction 06, "365")

Next.js 16 (App Router, Cache Components) and Tailwind CSS v4. Built from
`mockups/06-recommended-365` (and its evaluation, `06-recommended-365.md`).

The Home hero has no image: it is a year of 365 cells with the 25 days a
standalone stadium is used lit in floodlight amber (`src/components/YearStrip.tsx`,
figures in `YEAR` in `src/content/site.ts`). Amber is reserved for lit things:
those days, the primary action, and the next milestone on Key Dates. One type
family, Archivo, with the width axis (`wdth` 118) for display.

Built against the anti-slop checklist: no icons on buttons, no eyebrows or
pills above headlines, no section numbering, no coloured left borders, no
scroll-triggered fades, no invented figures.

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
| `src/content/images.ts` | Proposed Unsplash photos with captions and credits (pending ACG approval). Used on Home (gateway), The Prize, Prizes, and Challenges 3 and 9 (wide screens only) |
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
