# Africa Sport Infrastructure Innovation Prize: site (direction 04, Swiss Athletic Typography)

Next.js 16 (App Router, Cache Components) and Tailwind CSS v4. Built from
`mockups/04-swiss-athletic-typography` and its evaluation
(`mockups/04-swiss-athletic-typography/04-swiss-athletic-typography.md`).
Content, lifecycle and form logic are shared with sites 01 and 02; only the
visual layer differs.

## Design system

- One family (Inter, 400 to 800), tabular figures, square corners, no shadows.
- White paper, `#111` ink, grey rules. Lime `#D4FA38` is a fill only, always
  behind ink text: primary button, countdown figure, closing band, current
  form step. It is never text on white. Accent is TBC against ACG's palette.
- 12 / 8 / 4 column grid. Section headings sit in columns 1–4, body in 5–12.
- Typographic hero (the "10"), so there is no hero image and no LCP image.
- Data as ledgers and tables: figure / unit / context, the 25 of 365 bar,
  the challenge index (No. / Challenge / Question), criteria weights.
- Kept out on purpose: section index numbers, eyebrows above headings, pills,
  icons and arrows on buttons, card grids, coloured left borders, scroll
  fade-ins, glows, italic accent words, cream backgrounds. The only numbers
  shown are the client's own (Attachment C).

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
| `src/content/images.ts` | Proposed Unsplash photos with captions and credits (pending ACG approval). `kigali-arena-interior.jpg` is photo F from the 04 evaluation |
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
- Brand accent and logos (tokens in `src/app/globals.css`).
