# Evaluation 04: Swiss Athletic Typography

**Mockup:** `mockups/04-swiss-athletic-typography/` (15 pages)
**Directive:** `desgin/04-swiss-athletic-typography.md`
**Target build:** Next.js (App Router), bilingual EN/FR, WCAG 2.2 AA, mobile-first / low-bandwidth

Markers: `⟦TBC⟧` = not confirmed by ACG · `⚠️` = risk or decision needed · `✅` = verified.
**No person photos are used** (decision, 21 Dec 2026).

---

## 1. What this direction is

> *"International Typographic Style adapted to sport: an objective modular grid, purposeful asymmetry, strong sans-serif hierarchy and restrained graphic accents."* (directive 04)

| Token | Value in mockup |
| :-- | :-- |
| Paper | `#FAF9F5` |
| Ink | `#111111` |
| Accent | `#D4FA38` |
| Rule | `#D1D1CC` |
| Type | Inter only (800 display, 400–700 text), tabular numerals |
| Grid | 12 / 8 / 4 columns; flush-left, ragged-right |
| Radius | 0–4px |
| Spacing scale | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 |

**Signature devices:**
- An oversized **"10"** beside the headline
- A section index number in the left column
- **Aligned data ledgers** (figure | unit | context)
- A 25/365 bar
- A challenge **table** (No. | Challenge | Question | Enter)
- A lime highlight on the countdown

---

## 2. Evaluation against the brief

### 2.1 Scorecard

Scores are out of 5.

| Criterion (source) | Score | Notes |
| :-- | :-- | :-- |
| Credibility / institutional tone | 4 | Precise and serious. It reads as rigorous, which suits a judged competition with weighted criteria. |
| Clarity of primary conversion | 4 | The black or lime filled CTA is clear. Its prominence comes from type and position, not imagery. |
| Fit for data-heavy content | 5 | The best of the five for criteria %, prize tiers, the timeline, Rules #1–#14 and the 6-step form. The directive says: *"choose this style when the site needs a clear, scalable design system and data-heavy challenge pages"*. |
| Fit for audience | 3 | It can feel austere to students. It needs warmth from imagery or colour. |
| Mobile / low bandwidth | 5 | Type-led, so it works with **zero images**. This is the lightest possible payload. |
| Imagery availability | 4 | It needs few images, and the hero is typographic ("10"). Verified African venue photos cover the few slots. |
| Accessibility | 5 | `#111` on `#FAF9F5` ≈ 18:1. Hierarchy doesn't rely on colour (directive checklist). Lime is used only as a fill behind dark text. |
| Bilingual resilience | 4 | Flush-left ragged text absorbs French well. The oversized "10" is language-neutral. |
| Distinctiveness | 3 | Swiss style is well known. It stands out here only through the numeric motif and the discipline of the ledgers. |
| Build effort | 5 | It maps cleanly to a Tailwind token scale. Few custom components. |

**Overall: 42 / 50.** The strongest *system* for this content and for low bandwidth. Its weakness is emotional warmth.

### 2.2 What works (keep)
- **Ledgers with units and context** (directive: *"numbers have units, dates and contextual labels"*). These give "Why this prize" its credibility.
- **The challenge table:** all 10 questions are scannable side by side. On mobile, rows stack into cards.
- **The "10" motif:** the Prize's defining number becomes the hero, with no image required.
- **The 25/365 bar:** an honest, minimal visual of the client's own figures.

### 2.3 What to change before build
1. **Add warmth with a small number of place photographs** in specific slots (§4). Don't put photos everywhere.
2. **Replace lime with an ACG brand colour** if the Prize identity allows it ⟦design decision⟧. Keep it as a fill only, never as text on paper.
3. **Remove the left-column index numbers** where a section isn't part of a sequence. They read as decoration on the inner pages.

---

## 3. Recommended UI stack for Next.js

**Base: Tailwind CSS v4 + shadcn/ui (Radix)**, plus React Hook Form + Zod, next-intl, next/image, lucide-react, react-dropzone and react-phone-number-input. This is the same base stack as Evaluation 01 §3. This direction gets the most out of Tailwind's token scale.

| Direction-04 specific | Choice | Why |
| :-- | :-- | :-- |
| Font | `next/font/google` → **Inter** variable, with the `font-feature-settings: "tnum"` utility for figures | One family, as the directive says. A licensed Helvetica-style grotesk (e.g. Neue Haas Grotesk via `next/font/local`) is an option if the budget allows ⟦TBC⟧. |
| Type and spacing scale | Tailwind v4 `@theme` with **exactly** the directive's sizes (12 → 96px) and spacing (4 → 96px) | This enforces "a small set of type sizes and weights". |
| Data ledgers / challenge table | shadcn `Table`, plus a responsive pattern (table ≥ 900px, stacked `<dl>` cards below) | An accessible table on desktop. No horizontal scroll on mobile (directive checklist). |
| Criteria weights | A CSS flex bar + table, with **no chart library** | The directive says: *"Charts need labeled axes or direct labels and a textual summary"*. The table is the summary. |
| Arrows / markers | lucide-react `ArrowRight`, `ArrowUpRight` only | *"simple arrows … only when they reinforce hierarchy"*. |

**shadcn styling notes for 04:**
- Set `radius 0` globally.
- Buttons are solid black or lime with a 2px black border.
- Accordion rows are separated by rules, with no card backgrounds.
- No shadows anywhere (the directive's anti-pattern list says "decorative shadows").

---

## 4. Images

Only the **ACG logo** is used from acgafrica.com (Evaluation 01 §4.1). This direction needs **few** images, and each one sits in a strict grid slot. Picks favour **strong geometry** (lines, rows, structure), which suits Swiss composition. All are verified free under the Unsplash License, are real African venues, and are proposals for ACG approval. Captions are factual ⚠️.

| # | Use (page › section) | Photo | Photographer · location | Image URL (base) |
| :-- | :-- | :-- | :-- | :-- |
| **A** | **Home › Featured story** (two-column spread: image in 6 columns, caption hierarchy), ★ primary pick | [Mbombela Stadium, towers](https://unsplash.com/photos/airlink-branded-stadium-with-unique-architectural-towers-against-cloudy-sky-tl24slP7Veg) | Sergio Martins · Mbombela, South Africa | `https://images.unsplash.com/photo-1780445392447-1d3649d042b4` |
| **F** | The Prize › supporting image (rows of seats with strong geometry, suits the grid) | [Kigali arena interior](https://unsplash.com/photos/beige-and-blue-basketball-court-ggtFONGaWTo) | Christian Rebero Twahirwa · Kigali, Rwanda | `https://images.unsplash.com/photo-1574907060871-4555aa8aca75` |
| **C** | Home › Why this prize (next to the 25/365 ledger, 4 columns) | [Teslim Balogun Stadium, aerial](https://unsplash.com/photos/an-aerial-view-of-a-soccer-stadium-with-cars-parked-in-front-of-it-1AKDtPkNBTA) | Vitalis Nwenyi · Lagos, Nigeria | `https://images.unsplash.com/photo-1708674286294-d0b434becea3` |
| **E** | Prizes & Benefits › header strip (cropped 21:6) | [Kigali Arena exterior](https://unsplash.com/photos/XXjhX0my9x0) | Ifeoluwa B. · Kigali, Rwanda | `https://images.unsplash.com/photo-1648708511872-5426c0f29c27` |

| A, featured spread | F, Prize page | C, why this prize |
| :-: | :-: | :-: |
| ![Mbombela towers](https://images.unsplash.com/photo-1780445392447-1d3649d042b4?w=800&q=70) | ![Kigali arena interior](https://images.unsplash.com/photo-1574907060871-4555aa8aca75?w=800&q=70) | ![Teslim Balogun aerial](https://images.unsplash.com/photo-1708674286294-d0b434becea3?w=800&q=70) |

**Fit notes:**
- The Swiss style prefers images that align to the grid edges. Crop every image to 3:2 or 4:3 and align it to column lines.
- **Hero stays typographic** ("10"), so there's no LCP image. Inter text becomes the LCP element, which is very fast.
- **A** shows "Airlink" sponsor branding, so crop it.

**Performance:**
- Total image weight on Home ≤ 200 KB, all lazy-loaded below the fold.
- This is the best low-bandwidth profile of the five.
- Credit and licence rules are as in Evaluation 01 §5.1.

---

## 5. Open items
- ⟦TBC⟧ The brand accent (lime vs ACG palette).
- ⟦TBC⟧ The font licence, if a commercial grotesk is preferred over Inter.
- ⚠️ Warmth. Decide whether the 4 photos are enough, or whether a warmer accent colour is needed.

### Sources
Unsplash photo pages are linked above. The ACG site was read 21 Dec 2026 ([home](https://acgafrica.com/)). Search pages used: [african-stadium](https://unsplash.com/s/photos/african-stadium) · [kigali-arena](https://unsplash.com/s/photos/kigali-arena) · [stadium-nigeria](https://unsplash.com/s/photos/stadium-nigeria).
