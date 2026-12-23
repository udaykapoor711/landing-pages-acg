# Evaluation 06: Recommended "365"

**Mockup:** `mockups/06-recommended-365/` (15 pages)
**Directive:** none. This is a bespoke direction built from the client's own core argument. It is evaluated against the same brief criteria as 01–05, so treat the score with the same scepticism as the others: it is the author's own proposal.
**Target build:** Next.js (App Router), bilingual EN/FR, WCAG 2.2 AA, mobile-first / low-bandwidth

Markers: `⟦TBC⟧` = not confirmed by ACG · `⚠️` = risk or decision needed · `✅` = verified.
**No person photos are used** (decision, 21 Dec 2026).

---

## 1. What this direction is

The idea comes straight from the client copy: *"standalone stadiums used 25 days a year and empty for the remaining 340 … districts designed to operate 365 days a year."* The hero is a **365-cell year strip with 25 cells lit in floodlight amber**. Everything around it stays quiet.

| Token | Value in mockup | Meaning |
| :-- | :-- | :-- |
| Chalk | `#F7F8F5` | Base surface (cool, like line-marking chalk) |
| Night | `#12301F` | Text and dark bands (a floodlit pitch at night) |
| Pitch | `#1F6B45` | Structure, links |
| Floodlight | `#FFC83D` | Reserved for "lit" things: the 25 days, the Submit CTA, "now/next" |
| Line | `#D3DBD5` | Rules |
| Type | **Archivo** variable, one family; the width axis does the expressive work (`wdth 118` display, `100` text) | |

**Signature devices:**
- The 365-day strip
- A single amber CTA
- A 4/8 column split for section heads
- A numbered challenge index with a sticky rail
- A stepped "How to Enter"
- A timeline with live status driven by the site state

---

## 2. Evaluation against the brief

### 2.1 Scorecard

Scores are out of 5.

| Criterion (source) | Score | Notes |
| :-- | :-- | :-- |
| Credibility / institutional tone | 4 | Calm and confident. Green and amber sit close to ACG's logo palette (green and amber are both in the mark). |
| Clarity of primary conversion | 5 | Amber is reserved **only** for the CTA and "lit" states, so nothing competes with it. |
| Fit for data-heavy content | 5 | It shares the Swiss-style discipline: ledgers, steps, criteria bar, timeline and legal TOC. |
| Fit for audience | 4 | The year strip is an idea anyone understands in a few seconds, from students to financiers. |
| Mobile / low bandwidth | 5 | **The hero needs no image.** The strip is 365 CSS elements and the LCP is text. Imagery is optional throughout. |
| Imagery availability | 5 | Designed to work **without** photography, which suits the no-person-photos rule and the lack of ACG venue imagery. Photos are additive. |
| Accessibility | 4 | Night on chalk ≈ 13:1 ✅. Amber `#FFC83D` is used only as a fill behind night-green text (≈ 9:1) ✅. The strip has `role="img"` + `aria-label`. ⚠️ The amber stepper underline on white is decorative only; the state is also given in text. |
| Bilingual resilience | 4 | The width axis lets French headlines tighten (`wdth` 100–110) without changing size. The year strip is language-neutral. |
| Distinctiveness | 5 | The only direction whose hero *is the client's argument*. It doesn't depend on stock imagery, so no competitor can look the same. |
| Build effort | 4 | Simple components. The variable-font width axis needs `next/font` axis config. |

**Overall: 45 / 50.**

### 2.2 Weaknesses (being honest)
- **Less "sport energy"** than 02 or 05. There is no action, no crowd and no drama in the hero.
- **The year strip must stay true.** The 25/340 figures are the client's. If ACG revises them, the visual must change too, because the CMS has to drive it.
- **Amber on white is weak as a line colour.** Use it for fills only.
- **It could feel abstract** without any place imagery. Add 2–3 venue photos in the secondary slots (§4).

### 2.3 What to change before build
1. **Sample the exact green and amber from the ACG logo, or the Prize logo when it exists** ⟦TBC⟧, so the palette is brand-true rather than "close".
2. **Make the strip data-driven** (days used / year length from the CMS), with a reduced-motion static state.
3. **Add a small set of place photographs** to The Prize, Prizes and Challenges pages (§4). The Home hero stays image-free.

---

## 3. Recommended UI stack for Next.js

**Base: Tailwind CSS v4 + shadcn/ui (Radix)**, plus React Hook Form + Zod, next-intl, next/image, lucide-react, react-dropzone and react-phone-number-input. This is the same base stack as Evaluation 01 §3, where the full component mapping is listed.

| Direction-06 specific | Choice | Why |
| :-- | :-- | :-- |
| Font | `next/font/google` → `Archivo({ subsets:['latin','latin-ext'], axes:['wdth'], display:'swap' })` | One variable file covers every weight and width, so there are fewer font requests than with two families. `latin-ext` covers French accents. |
| Width axis | Tailwind utilities, e.g. `[font-variation-settings:'wdth'_118]` for display and `'wdth'_108` for buttons | The expressive device of the system. |
| 365-day strip | A **Server Component** rendering 365 `<i>` in a CSS grid (73 columns desktop, 37 mobile) | No client JS. The light-up animation is CSS only and off under reduced motion. The values come from the CMS. |
| Site lifecycle (CTA label, countdown, jury/finalist/winner states) | Server-side, from the CMS publishing schedule (FD §03 "schedule releases"), with Next.js revalidation at each scheduled time (`revalidateTag` from a cron/webhook) | Pages switch state at the exact date without a deploy, as the brief requires (B §13). |
| Challenge index rail | A CSS `position:sticky` list, plus an IntersectionObserver for the active item (tiny client island) | On mobile it becomes a shadcn `Select` labelled "Jump to a challenge". |
| Timeline | A server-rendered `<ol>` with past/next status computed from the CMS calendar | Status is in text, not colour alone. |

**shadcn styling notes for 06:**
- `radius 4px`.
- The amber `Button` variant is reserved for the CTA. Secondary buttons are a night-green outline.
- Accordion `+` icon in pitch green.
- Dialog with chalk surface.
- Stepper with the amber current step plus a "Step n of 6" text label.

---

## 4. Images

Only the **ACG logo** is used from acgafrica.com (Evaluation 01 §4.1). The **Home hero is intentionally image-free**: the year strip is the hero. Photos go only into secondary slots, where they add place and context. All are verified free under the Unsplash License, are real African venues or cities, and are proposals for ACG approval. Captions are factual and never present a venue as an ACG project ⚠️.

| # | Use (page › section) | Photo | Photographer · location | Image URL (base) |
| :-- | :-- | :-- | :-- | :-- |
| **C** | **The Prize › supporting image**, ★ primary pick. A standalone stadium inside a dense city, which is the "25 days" problem made visible. | [Teslim Balogun Stadium, aerial](https://unsplash.com/photos/an-aerial-view-of-a-soccer-stadium-with-cars-parked-in-front-of-it-1AKDtPkNBTA) | Vitalis Nwenyi · Teslim Balogun Stadium, Lagos, Nigeria | `https://images.unsplash.com/photo-1708674286294-d0b434becea3` |
| **I** | Home › "What winners receive" dark band, as a subtle background at low opacity (night and floodlight, which fit the palette) | [Civic Centre at night, Lagos](https://unsplash.com/photos/time-lapse-photography-of-city-lights-during-night-time-0EhDwwtMDks) | Seun Idowu · Lagos, Nigeria | `https://images.unsplash.com/photo-1593717191400-84f38ee95485` |
| **D** | Home › A gateway to real projects (optional 21:8 image under the text) | [Stade Félix Éboué, cityscape](https://unsplash.com/photos/cityscape-with-stadium-and-colonial-era-buildings-7kile6s1XT0) | Valdhy Mbemba · "Stade Felix Eboue" | `https://images.unsplash.com/photo-1761342611712-e3e2e790f787` |
| **E** | Challenges › #3 Entertainment Programming (in-block image, desktop only) | [Kigali Arena exterior](https://unsplash.com/photos/XXjhX0my9x0) | Ifeoluwa B. · Kigali, Rwanda | `https://images.unsplash.com/photo-1648708511872-5426c0f29c27` |
| **B** | Challenges › #9 Sustainability & Climate Resilience (in-block image, desktop only) | [Mbombela Stadium, greenery](https://unsplash.com/photos/a-modern-stadium-with-a-blue-sky-and-green-foreground-mq38e2oWbQA) | Sergio Martins · Mbombela, South Africa | `https://images.unsplash.com/photo-1780445392443-e9ef6d7e1dac` |
| **F** | Prizes & Benefits › header (an empty arena: the stage waiting for a winner) | [Kigali arena interior](https://unsplash.com/photos/beige-and-blue-basketball-court-ggtFONGaWTo) | Christian Rebero Twahirwa · Kigali, Rwanda | `https://images.unsplash.com/photo-1574907060871-4555aa8aca75` |

| C, The Prize | I, rewards band | F, Prizes header |
| :-: | :-: | :-: |
| ![Teslim Balogun aerial](https://images.unsplash.com/photo-1708674286294-d0b434becea3?w=800&q=70) | ![Lagos at night](https://images.unsplash.com/photo-1593717191400-84f38ee95485?w=800&q=70) | ![Kigali arena interior](https://images.unsplash.com/photo-1574907060871-4555aa8aca75?w=800&q=70) |

**Fit notes:**
- **C** pairs with the year strip: the strip states the problem, and the aerial shows it.
- **I's** night and floodlights echo the Night and Floodlight tokens. Use it at ≤ 25% opacity under the night-green overlay so the amber amount stays the brightest thing.
- **Challenge images are optional.** Keep the index typographic on mobile and show images only ≥ 1024px.

**Performance:**
- The Home LCP is text, so there is no hero image.
- Home image total is ≤ 150 KB (I and D, lazy). Every image page stays ≤ 250 KB.
- The best low-bandwidth profile of the six, tied with 04.
- Credit and licence rules are as in Evaluation 01 §5.1.

---

## 5. Open items
- ⟦TBC⟧ Brand-true green and amber (ACG logo or Prize logo).
- ⟦TBC⟧ Confirmation that the 25/340/365 figures are to be visualised (they are client copy, but this is a strong visual claim).
- ⚠️ Decide whether challenge images appear at all, or the index stays fully typographic.

### Sources
Unsplash photo pages are linked above. The ACG site was read 21 Dec 2026 ([home](https://acgafrica.com/)). Search pages used: [african-stadium](https://unsplash.com/s/photos/african-stadium) · [stadium-nigeria](https://unsplash.com/s/photos/stadium-nigeria) · [kigali-arena](https://unsplash.com/s/photos/kigali-arena).
