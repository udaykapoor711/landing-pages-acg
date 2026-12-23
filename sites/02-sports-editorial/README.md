# Africa Sport Infrastructure Innovation Prize: site (direction 02, Sports Editorial)

Next.js 16 (App Router, Cache Components) and Tailwind CSS v4. Built from
`mockups/02-sports-editorial` and `mockups/02-sports-editorial/02-sports-editorial.md`.
Content, lifecycle, form and routing are shared with the 01 build; only the visual
layer differs.

## Design notes

- Barlow Condensed (caps for big headings only) with Inter for body text.
- Ink, acid lime and the ACG green on a neutral grey paper. The mockup's warm
  cream was dropped. Lime is only ever a fill (never text on light).
- Dark panels: header, hero, rewards, footer. One lime band closes each page.
- Changes from the mockup to avoid template tells: no 01 to 05 section
  numbers, no lime left-border on the countdown (it is a solid lime slab),
  and the challenges are a ruled index instead of a grid of cards.
- No scroll-triggered fades. Transitions are 160 to 200ms and switch off
  under `prefers-reduced-motion`.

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
