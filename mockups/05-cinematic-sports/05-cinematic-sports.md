# Evaluation 05: Cinematic Sports

**Mockup:** `mockups/05-cinematic-sports/` (15 pages)
**Directive:** `desgin/05-cinematic-sports.md`
**Target build:** Next.js (App Router), bilingual EN/FR, WCAG 2.2 AA, mobile-first / low-bandwidth

Markers: `⟦TBC⟧` = not confirmed by ACG · `⚠️` = risk or decision needed · `✅` = verified.
**No person photos are used** (decision, 21 Dec 2026).

---

## 1. What this direction is

> *"A film-like sports experience built from deliberate visual sequencing, dramatic photography and restrained motion, with a fast, accessible route to participation."* (directive 05)

| Token | Value in mockup |
| :-- | :-- |
| Dark canvas | `#101412` |
| Light text | `#F5F4EF` |
| Light section | `#F5F1E8` |
| Accent | `#D4FA38` |
| Type | Barlow Condensed (display, uppercase) / Manrope (body) |
| Radius | 4–8px |
| Motion | 180–300ms UI; one 400–600ms load reveal |

**Signature devices:**
- A **full-screen opening frame** (image or muted video, with a pause control)
- Dark and light "chapters"
- A stat strip
- A wide architectural frame
- A giant closing CTA
- A single staggered headline reveal on load

---

## 2. Evaluation against the brief

### 2.1 Scorecard

Scores are out of 5.

| Criterion (source) | Score | Notes |
| :-- | :-- | :-- |
| Credibility / institutional tone | 3 | Dramatic and launch-campaign-like. Good for the announcement moment, but less suited to a 5-month submission period. |
| Clarity of primary conversion | 4 | The CTA is on the first frame. The directive says *"never gate the experience behind a video"*, so the static fallback must carry the full message. |
| Fit for data-heavy content | 2 | Chapters suit storytelling, not tables. The inner pages fall back to light templates (already done in the build). |
| Fit for audience | 4 | Emotional pull for young entrants and media. |
| Mobile / low bandwidth | 1 ⚠️ | A full-screen image or video conflicts with B §12: *"Mobile-first: most entrants will be on phones, often on slower connections. Keep pages light."* This is the biggest risk of the five. |
| Imagery availability | 1 ⚠️ | It needs dramatic photography **and** optional video. The directive's "human story: documentary image sequence" is ruled out (no person photos), and there is **no ACG footage** available. The ceremony video is externally hosted and only arrives in July (FD §11). |
| Accessibility | 3 | Text over imagery needs a contrast check against *actual frames* (directive checklist). Video needs a pause control and reduced-motion handling. |
| Bilingual resilience | 3 | The uppercase condensed headline over an image has limited room for French. |
| Distinctiveness | 3 | Dark cinematic sports sites are common. Distinctiveness depends entirely on the footage. |
| Build effort | 3 | Art-directed crops, a video pipeline, contrast tuning per frame, and motion and reduced-motion variants. |

**Overall: 27 / 50.** Visually the most dramatic, but it fails the low-bandwidth requirement and lacks the assets it depends on.

### 2.2 What works (keep)
- **Chapter rhythm:** alternating dark and light sections give a long Home page a clear structure.
- **Wide architectural frame + caption:** a good slot for a district render if ACG commissions one.
- **One orchestrated load reveal:** restrained, and disabled under reduced motion.
- **Click-to-load video facade:** useful for the **Winner page ceremony replay** in any direction.

### 2.3 What to change if chosen
1. **Image-first, video never by default.** Use a static poster as the hero. Allow video only on wifi or desktop, behind a play button ⚠️.
2. **Hard image budget:** opening frame ≤ 150 KB AVIF on mobile, with a separately art-directed crop.
3. **Limit dark chapters to the Home page.** The inner pages already use a light reading template.
4. **Keep it for a campaign moment** (e.g. the winner announcement) rather than the whole site ⟦idea⟧.

---

## 3. Recommended UI stack for Next.js

**Base: Tailwind CSS v4 + shadcn/ui (Radix)**, plus React Hook Form + Zod, next-intl, next/font, next/image, lucide-react, react-dropzone and react-phone-number-input. This is the same base stack as Evaluation 01 §3.

| Direction-05 specific | Choice | Why |
| :-- | :-- | :-- |
| Fonts | `next/font/google` → Barlow Condensed 700/800 + Manrope 400–700 | As directive. |
| Hero media | `next/image` with `priority` + `getImageProps()` for an art-directed `<picture>` | The LCP image must be optimised. Mobile gets its own crop. |
| Background video (optional) | Native `<video muted playsInline loop preload="none" poster>`, loaded only after an idle callback on desktop/wifi via `navigator.connection` when available. Self-hosted MP4/WebM in EEA storage. | No third-party player. Respects data saving. A visible **Pause** button (WCAG 2.2.2). |
| Ceremony replay (Winner page) | **`@next/third-parties` YouTubeEmbed** (lite facade) or `react-lite-youtube-embed` | Nothing loads until the user clicks play. No third-party cookies before consent. ⟦TBC: hosting platform⟧ |
| Load reveal | CSS `@keyframes` (as in the mockup). **Motion** (`motion/react`) only if scroll-linked chapters are wanted later. | Keeps JS minimal. The directive warns against scroll-jacking and parallax. |
| Header over hero | A sticky header that turns solid on scroll (IntersectionObserver, about 1 KB) | Avoids a scroll listener on every frame. |

**shadcn styling notes for 05:**
- Dark `Sheet` for the mobile nav.
- Buttons use condensed uppercase labels.
- Inner-page components use the light chapter colours (`#F5F1E8`).
- `Dialog`s use the light surface for readability.

---

## 4. Images

Only the **ACG logo** is used from acgafrica.com (Evaluation 01 §4.1). This direction needs **dramatic, wide, high-contrast** frames, where text sits on the darker part of the image. All picks are verified free under the Unsplash License, are real African venues or cities, and are proposals for ACG approval. Captions must be factual ⚠️.

| # | Use (page › section) | Photo | Photographer · location | Image URL (base) |
| :-- | :-- | :-- | :-- | :-- |
| **I** | **Home › Opening frame (full screen)**, ★ primary pick. Already dark, with the lit venue as the focal point and room for text. | [Civic Centre at night, Lagos](https://unsplash.com/photos/time-lapse-photography-of-city-lights-during-night-time-0EhDwwtMDks) | Seun Idowu · Victoria Island, Lagos, Nigeria | `https://images.unsplash.com/photo-1593717191400-84f38ee95485` |
| **H** | Home › Opening frame, alternative (golden-hour drama) | [Lagos, orange sky](https://unsplash.com/photos/aerial-photography-of-city-6UqJTfoXIq8) | Namnso Ukpanah · Lagos, Nigeria | `https://images.unsplash.com/photo-1569706971306-de5d78f6418e` |
| **D** | Home › Stadium vision (wide 21:9 architectural frame) | [Stade Félix Éboué, cityscape](https://unsplash.com/photos/cityscape-with-stadium-and-colonial-era-buildings-7kile6s1XT0) | Valdhy Mbemba · "Stade Felix Eboue" | `https://images.unsplash.com/photo-1761342611712-e3e2e790f787` |
| **G** | Home › Closing frame background (event day, crowd as distant texture), or the Finalists header | [Crowd at DHL Stadium](https://unsplash.com/photos/a-crowd-of-people-walking-around-a-stadium-bmqM0Iiv5Jc) | Delano Ramdas · Cape Town, South Africa | `https://images.unsplash.com/photo-1686947079063-f1e7a7dfc6a9` |
| **F** | Challenges › #3 Entertainment Programming chapter image | [Kigali arena interior](https://unsplash.com/photos/beige-and-blue-basketball-court-ggtFONGaWTo) | Christian Rebero Twahirwa · Kigali, Rwanda | `https://images.unsplash.com/photo-1574907060871-4555aa8aca75` |
| **A** | Winner page header (before the ceremony video exists) | [Mbombela Stadium, towers](https://unsplash.com/photos/airlink-branded-stadium-with-unique-architectural-towers-against-cloudy-sky-tl24slP7Veg) | Sergio Martins · Mbombela, South Africa | `https://images.unsplash.com/photo-1780445392447-1d3649d042b4` |

| I, opening frame | H, alternative | D, wide frame |
| :-: | :-: | :-: |
| ![Lagos at night](https://images.unsplash.com/photo-1593717191400-84f38ee95485?w=800&q=70) | ![Lagos golden hour](https://images.unsplash.com/photo-1569706971306-de5d78f6418e?w=800&q=70) | ![Stade Félix Éboué](https://images.unsplash.com/photo-1761342611712-e3e2e790f787?w=800&q=70) |

**Video:**
- There is **no verified free African stadium footage**, and none from ACG.
- The opening frame must work as a still image. Background video is ⟦TBC: ACG-supplied or commissioned⟧ ⚠️.
- The ceremony replay (Winner page) is externally hosted (FD §11). Its link is ⟦TBC⟧.

**Fit notes:**
- **I** is the only verified night image. It is the natural cinematic opener, because its dark sky gives the headline contrast. Check contrast against the real frame (directive checklist).
- **A** shows "Airlink" sponsor branding, so crop it.

**Performance:** opening frame at 1600px ≤ 160 KB AVIF desktop, mobile crop at 800px ≤ 80 KB. Chapter images are lazy-loaded, and the Home image total is ≤ 450 KB. That is still the heaviest of the six directions ⚠️. Credit and licence rules are as in Evaluation 01 §5.1.

---

## 5. Open items
- ⚠️ The low-bandwidth conflict needs an ACG decision if this direction is chosen.
- ⟦TBC⟧ Background video (ACG-supplied or commissioned) and its hosting.
- ⟦TBC⟧ The ceremony video platform and link (July).
- ⚠️ Contrast check on the final hero frames.

### Sources
Unsplash photo pages are linked above. The ACG site was read 21 Dec 2026 ([home](https://acgafrica.com/)). Search pages used: [african-stadium](https://unsplash.com/s/photos/african-stadium) · [kigali-arena](https://unsplash.com/s/photos/kigali-arena) · [cape-town-stadium](https://unsplash.com/s/photos/cape-town-stadium) · [nairobi](https://unsplash.com/s/photos/nairobi).
