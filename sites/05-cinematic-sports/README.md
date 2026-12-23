# Africa Sport Infrastructure Innovation Prize: site (direction 05, Cinematic Sports)

Next.js 16 (App Router, Cache Components) and Tailwind CSS v4. Built from
`mockups/05-cinematic-sports` and its evaluation (`mockups/05-cinematic-sports/05-cinematic-sports.md`),
checked against `evaluations/anti_ai_slop.md`.

## Direction 05 decisions

- **Home is the only page with dark chapters** (opening frame, why, prizes, closing). Inner pages
  open on a short dark title band, then read on a cool grey paper. No cream.
- **Opening frame is a still, never video.** No ACG footage exists, so there is no pause control
  either (no fake controls). Image: Civic Centre, Lagos at night (Seun Idowu / Unsplash), served
  through `next/image` at quality 70.
- **One motion moment:** the opening text rises once on load (520 ms, off under reduced motion).
  Nothing fades in on scroll.
- **Lime (`#D4FA38`) is the only accent:** the primary button, the countdown and the big figures.
  On paper the primary button is ink with lime lettering; on dark chapters it is a lime slab.
- Barlow Condensed (display, capitals) and Manrope (body), via `next/font`.
- Header sits over the opening frame without a fill and turns solid once you scroll
  (IntersectionObserver on `#frame-top`).
- Copy is verbatim from Attachment C, including "A gateway to real projects", which the anti-slop
  list would otherwise flag (the word "real"). Changing it is ACG's call.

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
