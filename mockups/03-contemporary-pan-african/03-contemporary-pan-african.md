# Evaluation 03: Contemporary Pan-African

**Mockup:** `mockups/03-contemporary-pan-african/` (15 pages)
**Directive:** `desgin/03-contemporary-pan-african.md`
**Target build:** Next.js (App Router), bilingual EN/FR, WCAG 2.2 AA, mobile-first / low-bandwidth

Markers: `⟦TBC⟧` = not confirmed by ACG · `⚠️` = risk or decision needed · `✅` = verified.
**No person photos are used** (decision, 21 Dec 2026).

---

## 1. What this direction is

> *"A contemporary African-led sporting identity: modern typography, purposeful color and authentic place-based storytelling rather than generic cultural motifs."* (directive 03)

| Token | Value in mockup |
| :-- | :-- |
| Deep green | `#102C24` |
| Warm neutral | `#F5F1E8` |
| Terracotta | `#E96B35` |
| Energy accent | `#E7FF43` |
| Carbon | `#131513` |
| Type | Barlow Condensed (display) / Manrope (body) |
| Radius | 4–10px |
| Motion | 180–250ms |

**Signature devices:**
- A **repeating motif strip derived from stadium track geometry** (concentric ovals), not borrowed cultural patterns
- An arched image frame echoing a stadium bowl
- A terracotta "gateway" band
- A **365-day grid** with 25 days lit
- Branded challenge cards with a motif header

---

## 2. Evaluation against the brief

### 2.1 Scorecard

Scores are out of 5.

| Criterion (source) | Score | Notes |
| :-- | :-- | :-- |
| Credibility / institutional tone | 4 | Confident and modern. The deep green reads as serious and the terracotta adds warmth. |
| Clarity of primary conversion | 4 | Lime CTA on green is strong. On light sections the CTA needs a dark border (it's already added in the build). |
| Fit for data-heavy content | 3 | Cards and colour bands suit the Home page. The long Rules/FAQ pages need the calmer neutral template, which the shared inner pages already use. |
| Fit for audience | 5 | The most audience-aligned. The brief "especially welcome[s] entries from Africa and the diaspora". |
| Mobile / low bandwidth | 4 | The motif is pure CSS (zero image weight). The arched hero image is the only heavy asset. |
| Imagery availability | 2 ⚠️ | The directive asks for a *"locally grounded human image"* and *"named, consented voices"*. Both are ruled out by the no-person-photos decision. It has to rely on place imagery plus the motif. |
| Accessibility | 3 | Terracotta `#E96B35` on `#F5F1E8` ≈ 2.9:1, so it **fails as text**. Use it only for large numerals (≥ 24px bold is still < 3:1, so check it) or for decoration. Lime on deep green ≈ 13:1 ✅. |
| Bilingual resilience | 4 | Cards and bands flex well. |
| Distinctiveness | 4 | The track-geometry motif is ownable *if* it is developed with the Prize logo. |
| Cultural risk | ⚠️ | The directive mandates *"client or local stakeholder review for cultural specificity before launch"*. That review is an approval dependency. |
| Build effort | 4 | Motif and arch are simple CSS/SVG. The palette needs a careful contrast pass. |

**Overall: 37 / 50.** The best fit for the audience and identity. It is held back by the colour-contrast work and the loss of human storytelling.

### 2.2 What works (keep)
- **The track-line motif:** it comes from the *subject* (stadium geometry), not from generic "African patterns". It is safe, ownable and weightless.
- **365-day grid in "Why this prize":** it visualises the client's own figures (25 used, 340 empty).
- **The terracotta "gateway" band:** it gives "A gateway to real projects" its own moment.

### 2.3 What to change before build
1. **Contrast pass:** terracotta is for decoration and large numerals only. Body links use deep green.
2. **Develop the motif with the Prize logo** (FD §03, a supplier deliverable). The logo should own the geometry, and the site should echo it.
3. **Replace "community stories"** (the directive's section 3) with **place stories**: named venues and cities with factual captions. No people.
4. **Arrange a cultural review** with ACG or local stakeholders before the visual identity is approved ⟦TBC⟧.

---

## 3. Recommended UI stack for Next.js

**Base: Tailwind CSS v4 + shadcn/ui (Radix)**, plus React Hook Form + Zod, next-intl, next/font, next/image, lucide-react, react-dropzone and react-phone-number-input. This is the same base stack as Evaluation 01 §3.

| Direction-03 specific | Choice | Why |
| :-- | :-- | :-- |
| Fonts | `next/font/google` → **Barlow Condensed** 700/800 + **Manrope** 400–700 | Two clearly distinct families, as the directive specifies. |
| Motif | A React `<TrackMotif />` component rendering **inline SVG** (or a CSS `radial-gradient` like the mockup) | Weightless, crisp at any density, and recolourable per section via `currentColor`. |
| Arched image frame | Tailwind `rounded-t-[200px]` + `next/image fill` + `object-cover` | No mask images needed. |
| 365-day grid | A server-rendered list of 365 `<i>` elements, with `role="img"` + `aria-label` on the container | No JS. Reduced-motion skips the "lighting" animation. |
| Contrast tooling | Add a **token contrast check** to CI (e.g. a small script using `wcag-contrast`) | Terracotta and lime pairings are easy to get wrong. |

**shadcn styling notes for 03:**
- `radius 10px` for cards and buttons, and `radius 4px` for inputs, which keeps them crisp.
- Cards get a motif strip header.
- Accordion `+` icon in terracotta (decorative).
- Dialog and Sheet on warm neutral.

---

## 4. Images

Only the **ACG logo** is used from acgafrica.com. ACG has no venue photography (Evaluation 01 §4.1). The picks below favour **warmth, local specificity and context**, are verified free under the Unsplash License, and are real African places. Captions must be factual and must not present any venue as an ACG project ⚠️. All picks are proposals for ACG approval.

| # | Use (page › section) | Photo | Photographer · location | Image URL (base) |
| :-- | :-- | :-- | :-- | :-- |
| **E** | **Home › Hero (arched frame)**, ★ primary pick. Strong local landmark, a modern African venue, no people. | [Kigali Arena exterior](https://unsplash.com/photos/XXjhX0my9x0) | Ifeoluwa B. · Kigali Arena, Kigali, Rwanda | `https://images.unsplash.com/photo-1648708511872-5426c0f29c27` |
| **H** | Home › Hero, alternative (warm golden-hour city) / About › ACG panel | [Lagos, orange sky](https://unsplash.com/photos/aerial-photography-of-city-6UqJTfoXIq8) | Namnso Ukpanah · Lagos, Nigeria | `https://images.unsplash.com/photo-1569706971306-de5d78f6418e` |
| **D** | Home › A gateway to real projects (inside the terracotta band) | [Stade Félix Éboué, cityscape](https://unsplash.com/photos/cityscape-with-stadium-and-colonial-era-buildings-7kile6s1XT0) | Valdhy Mbemba · "Stade Felix Eboue" | `https://images.unsplash.com/photo-1761342611712-e3e2e790f787` |
| **D2** | The Prize › supporting image (river city with stadium and new construction, the "transition" theme) | [Cityscape with stadium, buildings under construction](https://unsplash.com/photos/urban-cityscape-with-stadium-and-buildings-under-construction-buildings-39dwySecJB8) | Valdhy Mbemba · location **not stated** (tags: africa, congo river) ⚠️ | `https://images.unsplash.com/photo-1761342612887-5b6912ab7598` |
| **C** | Home › Why this prize (alongside the 365 grid) | [Teslim Balogun Stadium, aerial](https://unsplash.com/photos/an-aerial-view-of-a-soccer-stadium-with-cars-parked-in-front-of-it-1AKDtPkNBTA) | Vitalis Nwenyi · Lagos, Nigeria | `https://images.unsplash.com/photo-1708674286294-d0b434becea3` |
| **B** | Challenges › #9 Sustainability & Climate Resilience | [Mbombela Stadium, greenery](https://unsplash.com/photos/a-modern-stadium-with-a-blue-sky-and-green-foreground-mq38e2oWbQA) | Sergio Martins · Mbombela, South Africa | `https://images.unsplash.com/photo-1780445392443-e9ef6d7e1dac` |
| **I** | Challenges › #3 Entertainment / #8 Broadcast | [Civic Centre at night, Lagos](https://unsplash.com/photos/time-lapse-photography-of-city-lights-during-night-time-0EhDwwtMDks) | Seun Idowu · Lagos, Nigeria | `https://images.unsplash.com/photo-1593717191400-84f38ee95485` |

| E, hero (arched) | H, alternative | D, gateway |
| :-: | :-: | :-: |
| ![Kigali Arena](https://images.unsplash.com/photo-1648708511872-5426c0f29c27?w=800&q=70) | ![Lagos golden hour](https://images.unsplash.com/photo-1569706971306-de5d78f6418e?w=800&q=70) | ![Stade Félix Éboué](https://images.unsplash.com/photo-1761342611712-e3e2e790f787?w=800&q=70) |

**Fit notes:**
- The arch crops the **top** of the image, so pick subjects with a strong upper silhouette. The Kigali Arena roofline works well.
- **D2** has no stated location. Caption it only as "photograph · location to be confirmed", or don't use it until it is confirmed.
- **Spread the regions:** East Africa (Kigali), West Africa (Lagos), Central Africa (the Congo river city) and Southern Africa (Mbombela). This answers the directive's *"Africa is not a single visual culture"*. North Africa is not covered by any verified free image ⟦gap⟧.

**Performance:** the arched hero is 6:7 at 900px, ≤ 100 KB AVIF (`priority`). Card images are not needed, because the challenge cards use motif + icon ⟦TBC icons⟧. Credit and licence rules are as in Evaluation 01 §5.1.

---

## 5. Open items
- ⚠️ Cultural/stakeholder review (directive requirement).
- ⟦TBC⟧ The Prize logo, so the motif can derive from it.
- ⟦TBC⟧ A North African place image (gap).
- ⟦TBC⟧ Location confirmation for D2.
- ⚠️ Terracotta contrast: decorative use only.

### Sources
Unsplash photo pages are linked above. The ACG site was read 21 Dec 2026 ([home](https://acgafrica.com/)). Search pages used: [african-stadium](https://unsplash.com/s/photos/african-stadium) · [kigali-arena](https://unsplash.com/s/photos/kigali-arena) · [stadium-nigeria](https://unsplash.com/s/photos/stadium-nigeria).
