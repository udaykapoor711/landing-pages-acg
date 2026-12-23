# Evaluation 02: Sports Editorial

**Mockup:** `mockups/02-sports-editorial/` (15 pages)
**Directive:** `desgin/02-sports-editorial.md`
**Target build:** Next.js (App Router), bilingual EN/FR, WCAG 2.2 AA, mobile-first / low-bandwidth (Client Final Demand §08, Attachment B §12)

Markers: `⟦TBC⟧` = not confirmed by ACG · `⚠️` = risk or decision needed · `✅` = verified.
**No person photos are used** (decision, 21 Dec 2026).

---

## 1. What this direction is

> *"A sports magazine meets a high-performance campaign: bold headlines, action images and an easy path from inspiration to entry."* (directive 02)

| Token | Value in mockup |
| :-- | :-- |
| Background | `#F5F4EF` |
| Text / dark panels | `#151515` |
| Energy accent | `#D4FA38` (lime) |
| Secondary | `#174D39` |
| Type | Barlow Condensed (display, 800, uppercase) / Inter (body) |
| Grid | 12 columns, deliberate headline/image tension |
| Radius | 4–8px |
| Motion | 160–240ms |

**Signature devices:**
- A dark full-bleed hero with huge condensed uppercase headline
- A lime countdown block
- Numbered editorial sections (01–05)
- Image-led challenge cards
- A dark "What winners receive" panel
- A lime closing band

---

## 2. Evaluation against the brief

### 2.1 Scorecard

Scores are out of 5.

| Criterion (source) | Score | Notes |
| :-- | :-- | :-- |
| Credibility / institutional tone | 3 | Energetic, but it reads like a *sports event or campaign* more than an *infrastructure ideas prize* judged by a former FIFA Secretary General. |
| Clarity of primary conversion | 5 | The strongest CTA of the five. Lime on black is unmissable, and "Submit your idea" dominates. |
| Fit for data-heavy content | 3 | Condensed uppercase works for numbers, but is tiring for the long Rules/FAQ/About text. The body must stay in Inter, sentence case. |
| Fit for audience (students, early-career, companies) | 4 | Appeals to younger entrants. Professionals (architects, planners, finance) may find it less serious. |
| Mobile / low bandwidth | 3 | The dark full-bleed hero needs a large image to work. Without one it is a black box with text. |
| Imagery availability | 1 ⚠️ | The directive is built on **"action images … athlete image … cropped action photography with faces and limbs"**. That directly conflicts with the **no-person-photos** decision. It must be re-imagined around architecture, crowds-as-texture and typography. |
| Accessibility | 4 | Lime `#D4FA38` on `#151515` ≈ 15:1 ✅. **Never lime text on the light background** (≈ 1.2:1 ❌). Uppercase must be limited to headings (directive: "reserve uppercase for short headings"). |
| Bilingual resilience | 3 | Condensed uppercase headlines get much longer in French ("CONSTRUISEZ L'AVENIR DU SPORT EN AFRIQUE"). The hero sizes need FR testing. |
| Distinctiveness | 3 | The black + acid-lime pairing is one of the most common "sports tech" defaults right now. |
| Build effort | 4 | Simple components. The art-directed responsive crops are the main work. |

**Overall: 33 / 50.** Excellent conversion energy, but its core imagery assumption (athletes) is ruled out, and the tone undersells the Prize's institutional weight.

### 2.2 What works (keep)
- **CTA treatment:** lime fill, condensed label and high contrast. Worth borrowing into any final direction.
- **Countdown as a lime-ruled numeral block:** clear and urgent without fake ticking seconds.
- **Dark "What winners receive" panel:** the USD ⟦amount⟧ as a giant figure gets the attention it deserves.
- **Numbered sections:** they help scanning on a long single-column mobile page.

### 2.3 What to change before build
1. **Replace "action photography" with architecture and texture:** stadium structure, the crowd as a wide shot, aerial city. There are no athlete or face crops (decision).
2. **Reduce uppercase:** headings only. Use sentence case for H3, buttons on inner pages and all body text.
3. **Pull back the black.** Use dark panels for 2 sections at most (hero and rewards), as the directive says: "occasional full-bleed images, not every section".
4. **Re-base the colours on ACG's brand** (the logo uses navy/teal, green, amber and rust). Amber could replace lime as the energy accent ⟦design decision⟧.

---

## 3. Recommended UI stack for Next.js

**Base: Tailwind CSS v4 + shadcn/ui (Radix)**, plus React Hook Form + Zod, next-intl, next/font, next/image, lucide-react, react-dropzone and react-phone-number-input. This is the same base stack as Evaluation 01 §3, where the full component mapping and alternatives are listed.

| Direction-02 specific | Choice | Why |
| :-- | :-- | :-- |
| Display font | `next/font/google` → **Barlow Condensed** 600/700/800 (Latin + Latin-ext for French accents) | Self-hosted, no layout shift. Subset to the weights used. |
| Hero art direction | `<picture>` via `next/image` `getImageProps()` with separate mobile/desktop sources | The directive requires "art-directed crops" per breakpoint. |
| Motion | CSS transitions; optional **Motion** (`motion/react`) only for the hero headline reveal | One orchestrated moment at most. Respect `prefers-reduced-motion`. Skip Motion if the budget is tight. |
| Mobile sticky CTA | Custom fixed bar (shadcn `Button`) | The directive allows it "only if it does not obscure content". The header CTA already covers this, so leave it out. |
| Uppercase handling | Tailwind `uppercase` on headings only, plus `lang`-aware hyphenation off | Prevents FR uppercase overflow. |

**shadcn styling notes for 02:** `radius 6px`. Buttons use the condensed uppercase label at 18–19px. Cards are white on paper with a 1px rule. Dark panels use `bg-[#151515]` with lime accents. The Accordion uses a plus/minus icon in the brand green on light backgrounds.

---

## 4. Images

ACG's site has no venue photography (verified, see Evaluation 01 §4.1). Only the **ACG logo** is used from acgafrica.com (footer), and the Prize logo is a separate deliverable ⟦TBC⟧. All picks below are verified **free under the Unsplash License**, and are real African venues or cities. Captions must describe each as an *existing venue, not an ACG project* ⚠️. All picks are proposals for ACG approval.

| # | Use (page › section) | Photo | Photographer · location | Image URL (base) |
| :-- | :-- | :-- | :-- | :-- |
| **G** | **Home › Hero (full-bleed, dark gradient)**, ★ primary pick. A wide event-day shot; people appear only as distant texture. | [Crowd at DHL Stadium](https://unsplash.com/photos/a-crowd-of-people-walking-around-a-stadium-bmqM0Iiv5Jc) | Delano Ramdas · DHL Stadium, Cape Town, South Africa | `https://images.unsplash.com/photo-1686947079063-f1e7a7dfc6a9` |
| **A** | Home › Hero, alternative with no people / Challenges card #1 | [Mbombela Stadium, towers](https://unsplash.com/photos/airlink-branded-stadium-with-unique-architectural-towers-against-cloudy-sky-tl24slP7Veg) | Sergio Martins · Mbombela Stadium, South Africa | `https://images.unsplash.com/photo-1780445392447-1d3649d042b4` |
| **C** | Home › Why this prize (beside the dark stat block) | [Teslim Balogun Stadium, aerial](https://unsplash.com/photos/an-aerial-view-of-a-soccer-stadium-with-cars-parked-in-front-of-it-1AKDtPkNBTA) | Vitalis Nwenyi · Lagos, Nigeria | `https://images.unsplash.com/photo-1708674286294-d0b434becea3` |
| **F** | Challenges cards #3 Entertainment / #7 Youth & Talent | [Kigali arena interior](https://unsplash.com/photos/beige-and-blue-basketball-court-ggtFONGaWTo) | Christian Rebero Twahirwa · Kigali, Rwanda | `https://images.unsplash.com/photo-1574907060871-4555aa8aca75` |
| **E** | Challenges card #6 Hospitality & Tourism / Prizes header | [Kigali Arena exterior](https://unsplash.com/photos/XXjhX0my9x0) | Ifeoluwa B. · Kigali, Rwanda | `https://images.unsplash.com/photo-1648708511872-5426c0f29c27` |
| **I** | Challenges card #8 Broadcast, Media & Content | [Civic Centre at night, Lagos](https://unsplash.com/photos/time-lapse-photography-of-city-lights-during-night-time-0EhDwwtMDks) | Seun Idowu · Lagos, Nigeria | `https://images.unsplash.com/photo-1593717191400-84f38ee95485` |
| **D** | Challenges card #4 Job Creation & Local Economy | [Stade Félix Éboué, cityscape](https://unsplash.com/photos/cityscape-with-stadium-and-colonial-era-buildings-7kile6s1XT0) | Valdhy Mbemba · "Stade Felix Eboue" | `https://images.unsplash.com/photo-1761342611712-e3e2e790f787` |
| **H** | Challenges card #5 Financial Innovation / About | [Lagos, orange sky](https://unsplash.com/photos/aerial-photography-of-city-6UqJTfoXIq8) | Namnso Ukpanah · Lagos, Nigeria | `https://images.unsplash.com/photo-1569706971306-de5d78f6418e` |
| **B** | Challenges card #9 Sustainability & Climate Resilience | [Mbombela Stadium, blue sky and greenery](https://unsplash.com/photos/a-modern-stadium-with-a-blue-sky-and-green-foreground-mq38e2oWbQA) | Sergio Martins · Mbombela Stadium, South Africa | `https://images.unsplash.com/photo-1780445392443-e9ef6d7e1dac` |

| G, hero | F, arena | I, night |
| :-: | :-: | :-: |
| ![DHL Stadium crowd](https://images.unsplash.com/photo-1686947079063-f1e7a7dfc6a9?w=800&q=70) | ![Kigali arena interior](https://images.unsplash.com/photo-1574907060871-4555aa8aca75?w=800&q=70) | ![Lagos at night](https://images.unsplash.com/photo-1593717191400-84f38ee95485?w=800&q=70) |

⚠️ **Image coverage gap:** the 10 challenge cards need 10 images. Only 9 distinct verified photos exist. Challenges #2 (Technology) and #10 (Naming Rights) have no fitting free African photo. Either reuse images or switch the cards to **icon + number** ⟦TBC challenge icons, B §5⟧. **Recommended: icons for all 10**, which keeps them consistent and lightweight.

**Fit notes:**
- **G** gives the sports-campaign energy without portraits. Crop to the stadium and sky on mobile.
- **A** shows "Airlink" sponsor branding, so crop it.

**Performance:** hero ≤ 130 KB AVIF desktop / ≤ 70 KB mobile (`priority`). Card images 4:3 at 600px ≤ 45 KB, lazy. Self-host all images. Credit and licence rules are as in Evaluation 01 §5.1.

---

## 5. Open items
- ⚠️ **Direction conflict:** directive 02 depends on athlete action photography, which is not allowed. Accept an architecture-led variant, or drop the direction.
- ⟦TBC⟧ 10 challenge icons (B §5), or an agreed image per challenge.
- ⟦TBC⟧ The French hero headline length test.
- ⟦TBC⟧ The brand palette (lime vs ACG amber).

### Sources
Unsplash photo pages are linked above. The ACG site was read 21 Dec 2026 ([home](https://acgafrica.com/), [our team](https://acgafrica.com/our-team/)). Search pages used: [african-stadium](https://unsplash.com/s/photos/african-stadium) · [stadium-nigeria](https://unsplash.com/s/photos/stadium-nigeria) · [kigali-arena](https://unsplash.com/s/photos/kigali-arena) · [cape-town-stadium](https://unsplash.com/s/photos/cape-town-stadium).
