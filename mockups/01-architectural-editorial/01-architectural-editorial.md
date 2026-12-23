# Evaluation 01: Architectural Editorial

**Mockup:** `mockups/01-architectural-editorial/` (15 pages)
**Directive:** `desgin/01-architectural-editorial.md`
**Target build:** Next.js (App Router), bilingual EN/FR, WCAG 2.2 AA, mobile-first / low-bandwidth (Client Final Demand §08, Attachment B §12)

Markers used: `⟦TBC⟧` = not confirmed by ACG · `⚠️` = risk or decision needed · `✅` = verified.

---

## 1. What this direction is

> *"An architecture publication translated into a usable participation platform: generous space, measured geometry and carefully sequenced evidence."* (directive 01)

| Token | Value in mockup |
| :-- | :-- |
| Background | `#F4F1EA` (warm paper) |
| Text | `#202523` |
| Accent | `#174D39` (deep green) |
| Rules | `#C8C9C1` |
| Type | Manrope (display, 700) / Inter (body) |
| Grid | 12 / 8 / 4 columns, 1440px max |
| Radius | 0–4px |
| Motion | 180–240ms opacity/transform only |

**Signature devices:**
- Strong horizontal rules
- A 5/7 hero split (headline on the left, establishing image on the right)
- Challenges shown as a **project index** (number, title, question, "Enter this challenge")
- Figures shown as **line-separated metric rows**
- **Captions on every image** (location, status, image type)

---

## 2. Evaluation against the brief

### 2.1 Scorecard

Scores are out of 5.

| Criterion (source) | Score | Notes |
| :-- | :-- | :-- |
| Credibility / institutional tone (ACG, FIFA chair, Advisory Board jury) | 5 | The strongest of the five on trust. It reads like an infrastructure publication, which suits an organisation that "originates bankable" districts. |
| Clarity of the primary conversion ("Submit your idea") | 4 | The CTA is visible before the first scroll (directive rule). Its green CTA is quieter than the lime/amber CTAs in 02, 04, 05 and 06. |
| Fit for data-heavy content (criteria %, timeline, prize tiers, rules #1–#14) | 4 | Ruled rows and the index list suit the tables. Swiss (04) is slightly stronger here. |
| Fit for the audience (students and early-career professionals as well as companies, C §2) | 3 | It can feel corporate and cool. It needs human photography to feel open to a 22-year-old student. |
| Mobile / low bandwidth (B §12) | 3 | The layout reflows well, but the direction depends on **large photography** (hero, panorama), which is the heaviest asset type. It needs a strict image budget (see §5.4). |
| Imagery availability | 2 ⚠️ | ACG has **no** district renders or stadium photography on acgafrica.com (verified, §4.1). The direction is only as good as its establishing image. Real African stadium stock exists (§4.2), but ACG-approved renders are ⟦TBC⟧. |
| Accessibility (WCAG 2.2 AA) | 4 | Dark text on paper and green on paper both pass at body sizes. The muted caption grey `#5A605C` on `#F4F1EA` ≈ 5.9:1 ✅. Do not set the 13px captions any lighter. |
| Bilingual resilience (FR ≈ +15–25% length) | 4 | Generous column widths absorb longer French. Check the 6 nav items in FR at 1100–1280px. |
| Distinctiveness | 3 | The warm-paper, green and ruled-line editorial look is a common "premium" default. It needs ACG's own brand colours (§3) to stand out. |
| Build effort in Next.js | 5 | Mostly typography, grid and rules. Few bespoke components, and no animation library needed. |

**Overall: 37 / 50.** This is a strong institutional choice. Its main risk is imagery, not code.

### 2.2 What works (keep)
- **Challenges as a project index:** numbered rows with the full question visible and no hover-only content. This is the most scannable treatment of the 10 challenges across all mockups.
- **Metric rows for "Why this prize":** `USD 20 billion · 25 days · 340 days` turns the client's own argument into evidence without inventing data.
- **Captions on imagery:** these directly support the brief's honesty rules. The design directive says *"Mark concept renders as such"*, and the Final Demand says renders are not to be presented as completed projects.
- **Calm, conventional forms:** these suit the legal weight of the 6 declarations and the non-confidentiality warning.

### 2.3 What to change before build
1. **Re-base the tokens on ACG's brand.** The ACG logo (§4.1) uses navy/teal, green, amber and rust. Swap `#174D39` for the logo's green, and use the logo's amber for the CTA if contrast allows. Use the rust for TBC/warning chrome only. Hex values: ⟦TBC: sample from the master logo files⟧. The Prize logo itself is a separate supplier deliverable (FD §03) and may set its own palette ⚠️.
2. **Strengthen the CTA:** keep green for structure, but give **Submit your idea** a fill that is not used anywhere else.
3. **Warm up the architecture without portraits.** No person photos are used. Balance the cool architecture with the event-day crowd image (G, a wide shot, not a portrait) and with typographic jury/finalist cards.
4. **Image budget on mobile:** the hero image goes *below* the headline and CTA on mobile (already in the mockup), at ≤ 80 KB AVIF.
5. **The warm background `#F4F1EA`** is a widely used default. Consider a cooler paper (e.g. sampled from ACG's site) to distance it from generic premium templates. ⟦design decision⟧

---

## 3. Recommended UI stack for Next.js

### 3.1 Recommendation

**Tailwind CSS v4 + shadcn/ui (Radix primitives), with React Hook Form + Zod for the entry form, and next-intl for EN/FR.**

| Layer | Choice | Why for *this* direction and brief |
| :-- | :-- | :-- |
| Framework | **Next.js App Router** (Server Components by default) | Public pages are mostly static content, so render them on the server and ship almost no JS. This meets the low-bandwidth requirement. |
| Styling | **Tailwind CSS v4** with tokens in `@theme` | Directive 01 is a *token-first* system (colours, 12/8/4 grid, spacing, radius 0–4px). Tailwind v4's CSS-first `@theme` maps 1:1 to those tokens. There is no runtime CSS-in-JS cost. |
| Component primitives | **shadcn/ui** (copied into the repo, built on **Radix UI**) | Unstyled, accessible primitives that you **own and restyle**. This is essential, because directive 01's look (square corners, ruled lines) fights pre-styled kits. The Radix primitives handle focus traps, keyboard support and ARIA. |
| Forms | **React Hook Form + Zod** (`@hookform/resolvers`) | Handles the 6-step form with autosave and per-step validation. The same Zod schema can be reused server-side in the Node service layer (FD §07) for server-side validation. |
| i18n | **next-intl** | Routes `/` (EN) and `/fr/...` (FR), with localised slugs ⟦TBC slugs⟧ and `hreflang` alternates (FD §08). It also supports ICU messages for the plural "[X] days". |
| Fonts | **next/font/google** (Manrope, Inter) | Self-hosted, subset, no layout shift, no third-party request before consent. |
| Images | **next/image** + self-hosted originals (§5) | AVIF/WebP, responsive `sizes`, reserved aspect ratios (directive: "reserved aspect ratios and lazy loading below the fold"). |
| Icons | **lucide-react** (tree-shaken) | Thin, geometric strokes that match the architectural tone. Only a few icons are needed (arrow, check, plus, close, file, external). |
| Upload | **react-dropzone** (UI only) | Shows dropzone states (empty, uploading, scanning, valid, error). The real checks (MIME, size, page count, malware scan) stay server-side (FD §04). |
| Phone input | **react-phone-number-input** (libphonenumber) | Required field: "Phone (with country code)" (D Step 2). |
| Analytics / consent | **@next/third-parties** GA4, loaded only after consent + **Google Consent Mode v2** | Matches "analytics only after explicit consent" (B §4, FD §08). The banner itself is built from shadcn `Sheet`/`Dialog`. |
| Motion | **CSS transitions only** | The directive allows 180–240ms opacity/transform. There is no need for Framer Motion, and leaving it out saves about 30–40 KB. |

### 3.2 shadcn/ui components mapped to the site

| Site element (spec) | shadcn/ui component(s) | Directive-01 styling note |
| :-- | :-- | :-- |
| Header nav + mobile drawer | `NavigationMenu`, `Sheet` | Ruled bottom border, active state as a 2px underline (not colour alone). |
| EN/FR switch | `ToggleGroup` or plain links | It must go to the *same page* in the other language (B §3). |
| Persistent CTA state machine | `Button` | One reserved fill colour. The label is driven by the CMS schedule. |
| Countdown | Server-rendered text, plus a tiny client island | Shows days only, in tabular numerals. |
| Challenges index + "Jump to" | Plain list + `Select` | `scroll-margin-top` for the sticky header. Uses `:target` highlight. |
| Prize tiers / criteria | `Table`, or custom ruled rows | The weight bar is a CSS flexbox, so no chart library is needed. |
| Timeline (Key Dates) | Custom (ordered list) | Status derived server-side from the CMS calendar. |
| FAQ (12) | `Accordion` (type="multiple") | Plus/minus icon, full-row hit area, deep-link ids. |
| Jury cards + bio | `Dialog` (Sheet on mobile) | Typographic cards (name, role, organisation; no photos), square corners, ruled rows; focus returns to the card. |
| Rules/Privacy TOC | Custom sticky list + `Collapsible` (mobile) | Anchors #1–#14, #partB. |
| Entry form shell | `Form`, `Progress`/custom stepper, `Button` | "Step 3 of 6" on mobile. Sticky Back/Continue. |
| Fields | `Input`, `Textarea`, `RadioGroup`, `Checkbox`, `Select`, `Combobox` (Popover + Command) for countries | Visible labels, "(optional)" suffix, error summary at the top of each step. |
| Upload warning / notes | `Alert` | An amber info tone, not red (the copy is positive). |
| Withdraw confirm (dashboard) | `AlertDialog` | Destructive confirmation that states the consequence. |
| Toasts (autosave, errors) | `Sonner` | Polite `aria-live`. Never the only error channel. |
| Cookie banner | `Sheet` (bottom) or `Card` | Accept and Reject equal weight. "Manage" opens toggles (`Switch`). |

### 3.3 Alternatives considered

| Option | Verdict |
| :-- | :-- |
| **React Aria Components** (Adobe) | **Best-in-class accessibility**, especially `DateField` (segmented DOB) and `ComboBox` (190+ countries). **Optional:** use it *alongside* shadcn for just these two fields if QA finds Radix/cmdk gaps. |
| **Base UI** (from the Radix/MUI team) | A good unstyled alternative to Radix, and shadcn can target it. It's fine if the team already prefers it. Same ownership model. |
| **Mantine** | Feature-rich (dates, dropzone, forms built in), but has an opinionated look and a heavier runtime. Restyling it to the square, ruled directive-01 look is more work than starting from shadcn. |
| **MUI / Chakra** | ❌ Material/rounded defaults and runtime styling cost. Wrong fit for a bespoke editorial look and the low-bandwidth target. |
| **HeroUI / DaisyUI** | ❌ Theme-driven, rounded, playful defaults. They conflict with directive 01's "radius 0–4px, measured geometry". |

### 3.4 Directive-01 tokens as Tailwind v4 `@theme` (starting point)

```css
@import "tailwindcss";
@theme {
  --color-paper: #F4F1EA;   /* ⟦TBC⟧ re-base on ACG brand */
  --color-ink: #202523;
  --color-brand: #174D39;   /* ⟦TBC⟧ ACG logo green */
  --color-rule: #C8C9C1;
  --color-muted: #5A605C;
  --color-tbc: #B0702A;
  --font-display: "Manrope", system-ui, sans-serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --radius-sm: 2px; --radius-md: 4px;
  --text-display: clamp(2.75rem, 6vw, 6rem);
  --ease-ui: cubic-bezier(.2,.7,.2,1);
}
```
Grid: `grid-cols-4 md:grid-cols-8 lg:grid-cols-12`, gutters `gap-x-4 lg:gap-x-7`, container `max-w-[1440px] px-5 lg:px-14`.

---

## 4. Images

### 4.1 From acgafrica.com (verified on 21 Dec 2026)

**Finding:** acgafrica.com has **no stadium, district or event photography of its own.** It has logos, four icon-style "mission" graphics, one stock photo (Pexels) and team/advisory-board portraits. So ACG's site can supply the **brand** (logos) only.

**No person photos are used** (decision, 21 Dec 2026). Jury chair, jury members, founder, finalists and winner are shown with **typographic cards** (name, role, text) instead of portraits.

| Use on Prize site | Asset | URL | Notes |
| :-- | :-- | :-- | :-- |
| Footer partner logo (ACG) | ACG logo (colour, horizontal) | https://acgafrica.com/wp-content/uploads/2026/08/Group-148336.png | ✅ Shown in contact sheet. **Request vector (SVG/EPS) from ACG.** The PNG has white text and is for dark backgrounds only. The **Prize logo is a separate deliverable** (FD §03) ⟦TBC⟧. |
| Footer logo, light backgrounds | ACG logo variant | https://acgafrica.com/wp-content/uploads/2026/08/Group-148335.png | ⟦check variant⟧ |
| Logo on dark header | ACG white logo | https://acgafrica.com/wp-content/uploads/2026/10/Group-148336-white.png | For 01's dark closing band/footer, if used. |
| Not recommended | "Mission" icon graphics (promotion/sustainable/adaptation/framework.png) | https://acgafrica.com/wp-content/uploads/2026/01/adaptation.png | ❌ Black outline icons. The style clashes with 01's architectural photography. |
| Not recommended | Stadium-at-night stock photo | https://acgafrica.com/wp-content/uploads/2026/01/pexels-furknsaglam-1596977-3131406-1.png | ❌ A Pexels stock photo with no African location shown. It conflicts with "authentic, place-specific" imagery. |

### 4.2 Stock photography (Unsplash, all verified **free** under the Unsplash License, not Unsplash+)

The criteria come from directive 01: *a large establishing stadium photograph … captioned with location, project status and image type; no speculative render presented as completed*. Every pick below is a **real, named African venue or city**. Captions must say these are **existing venues shown for context, not ACG projects** ⚠️.

| # | Use (page › section) | Photo | Photographer · location | Licence | Image URL (base) |
| :-- | :-- | :-- | :-- | :-- | :-- |
| **A** | **Home › Hero (7-col establishing image)**, ★ primary pick | [Mbombela Stadium, towers](https://unsplash.com/photos/airlink-branded-stadium-with-unique-architectural-towers-against-cloudy-sky-tl24slP7Veg) | Sergio Martins · Mbombela Stadium, Nelspruit, South Africa | ✅ Unsplash License | `https://images.unsplash.com/photo-1780445392447-1d3649d042b4` |
| **B** | Home › Hero, alternative / The Prize › supporting image | [Mbombela Stadium, blue sky](https://unsplash.com/photos/a-modern-stadium-with-a-blue-sky-and-green-foreground-mq38e2oWbQA) | Sergio Martins · Mbombela Stadium, Nelspruit, South Africa | ✅ Unsplash License | `https://images.unsplash.com/photo-1780445392443-e9ef6d7e1dac` |
| **C** | **Home › Why this prize** (a standalone stadium surrounded by city) | [Teslim Balogun Stadium, aerial](https://unsplash.com/photos/an-aerial-view-of-a-soccer-stadium-with-cars-parked-in-front-of-it-1AKDtPkNBTA) | Vitalis Nwenyi · Teslim Balogun Stadium, Lagos, Nigeria | ✅ Unsplash License | `https://images.unsplash.com/photo-1708674286294-d0b434becea3` |
| **D** | **Home › A gateway to real projects** (full-width panorama: stadium within the urban fabric) | [Stade Félix Éboué, cityscape](https://unsplash.com/photos/cityscape-with-stadium-and-colonial-era-buildings-7kile6s1XT0) | Valdhy Mbemba · "Stade Felix Eboue" | ✅ Unsplash License | `https://images.unsplash.com/photo-1761342611712-e3e2e790f787` |
| **E** | Challenges › #3 Entertainment Programming / Prizes header | [Kigali Arena, exterior](https://unsplash.com/photos/XXjhX0my9x0) | Ifeoluwa B. · Kigali Arena, Kigali, Rwanda | ✅ Unsplash License | `https://images.unsplash.com/photo-1648708511872-5426c0f29c27` |
| **F** | How to Enter header / Challenges › #7 Youth & Talent (empty arena, waiting to be programmed) | [Kigali arena interior, empty court](https://unsplash.com/photos/beige-and-blue-basketball-court-ggtFONGaWTo) | Christian Rebero Twahirwa · Kigali, Rwanda | ✅ Unsplash License | `https://images.unsplash.com/photo-1574907060871-4555aa8aca75` |
| **G** | Key Dates / Finalists header ("event day", the 25 days used) | [Crowd at DHL Stadium](https://unsplash.com/photos/a-crowd-of-people-walking-around-a-stadium-bmqM0Iiv5Jc) | Delano Ramdas · DHL Stadium, Green Point, Cape Town, South Africa | ✅ Unsplash License | `https://images.unsplash.com/photo-1686947079063-f1e7a7dfc6a9` |
| **H** | About › ACG panel, or FAQ header (an African city at golden hour) | [Lagos cityscape, orange sky](https://unsplash.com/photos/aerial-photography-of-city-6UqJTfoXIq8) | Namnso Ukpanah · Lagos, Nigeria | ✅ Unsplash License | `https://images.unsplash.com/photo-1569706971306-de5d78f6418e` |
| **I** | Challenges › #3 / #8 Broadcast & Media (city after dark, 365-day activity) | [Civic Centre at night, Lagos](https://unsplash.com/photos/time-lapse-photography-of-city-lights-during-night-time-0EhDwwtMDks) | Seun Idowu · Victoria Island, Lagos, Nigeria | ✅ Unsplash License | `https://images.unsplash.com/photo-1593717191400-84f38ee95485` |
| **J** | Jury page header / Winner page | [Moshood Abiola Stadium, roof](https://unsplash.com/photos/crowded-stadium-with-large-roof-structure-Q9vEqpJ1OrA) | Samuel Koranteng Adjei · Moshood Abiola Stadium, Abuja, Nigeria | ✅ Unsplash License | ⟦not checked by eye; open the page and confirm⟧ |

**Previews** (served at 800px for review):

| A, hero | C, why this prize | D, gateway panorama |
| :-: | :-: | :-: |
| ![Mbombela Stadium towers](https://images.unsplash.com/photo-1780445392447-1d3649d042b4?w=800&q=70) | ![Teslim Balogun Stadium aerial](https://images.unsplash.com/photo-1708674286294-d0b434becea3?w=800&q=70) | ![Stade Félix Éboué cityscape](https://images.unsplash.com/photo-1761342611712-e3e2e790f787?w=800&q=70) |
| **E, arena** | **G, event day** | **H, city** |
| ![Kigali Arena](https://images.unsplash.com/photo-1648708511872-5426c0f29c27?w=800&q=70) | ![DHL Stadium Cape Town crowd](https://images.unsplash.com/photo-1686947079063-f1e7a7dfc6a9?w=800&q=70) | ![Lagos cityscape](https://images.unsplash.com/photo-1569706971306-de5d78f6418e?w=800&q=70) |

### 4.3 Why these fit directive 01
- **A/B Mbombela:** the strongest *architectural* image found. The giraffe-inspired towers give geometry and scale (the "establishing stadium photograph"). ⚠️ The "Airlink" sponsor branding is visible in A, so crop it or use B.
- **C Teslim Balogun:** an aerial of a stand-alone stadium wrapped by highway and dense city. It is the visual proof of the client's sentence *"standalone stadiums used 25 days a year"*, without inventing a claim. The caption should state only facts (name, city).
- **D Stade Félix Éboué:** a stadium inside the city fabric, which suits the 21:8 panorama slot and the "district, not venue" idea.
- **E/F Kigali Arena:** an arena, not a stadium. It speaks to *Entertainment Programming* ("fill a 15,000-seat arena … 200 nights a year").
- **G DHL Stadium crowd:** the human side, the event day. It balances 01's cool architecture.

### 4.4 Rejected after verification
| Candidate | Reason |
| :-- | :-- |
| Empty-seat photos (Budapest, Harvard, Dortmund, Fenway) | Not in Africa. This conflicts with place-specific imagery. |
| Unsplash "architects with blueprint" (MLzJEigCSEE, toMVz-r8-Cc) | **Unsplash+ (paid)** Getty images, and not African-specific. |
| Wikimedia "Moses Mabhida Stadium (Unsplash).jpg" | Licence flagged *"review needed"* on Commons. Excluded until verified. |
| Wikimedia "Two_Stadiums_FoxyCoxy.jpg" | 2009 construction-site photo, CC BY-SA 1.0 (share-alike), and the description conflicts with the category. |

---

## 5. Image implementation notes (Next.js)

### 5.1 Licensing and credit
- **Unsplash License:** free for commercial use, and no attribution is legally required. **Credit anyway** in a site "Image credits" note or in the caption (directive 01 already captions every image). The licence forbids selling unaltered photos and implying endorsement, so do not imply the stadium owners endorse the Prize ⚠️.
- **Named venues:** captions must be factual. Example: *"Mbombela Stadium, Mbombela, South Africa · existing venue · photograph (Sergio Martins / Unsplash)"*. Never describe one as an ACG project.
- **Client approval:** the Final Demand lists *"images/video/logos"* as **content supplied by ACG**. These stock picks are **proposals for ACG approval**, not final ⚠️.

### 5.2 Hosting
- **Download and self-host** the originals in `/public/images/` or the CMS media library. Don't hotlink `images.unsplash.com` in production. That keeps EEA hosting and the CSP simple and avoids a third-party request before consent (FD §08).
- If you hotlink during prototyping, add `images.unsplash.com` and `acgafrica.com` to `images.remotePatterns` in `next.config`.

### 5.3 Component pattern
```tsx
// Directive 01: every image is a captioned figure
<figure className="col-span-12 lg:col-span-7">
  <Image src={heroMbombela} alt="Mbombela Stadium's tower-supported roof against a cloudy sky"
         sizes="(min-width:1024px) 58vw, 100vw" priority placeholder="blur" />
  <figcaption className="flex justify-between border-b border-rule py-2.5 text-[13px] text-muted">
    <span>Mbombela Stadium, Mbombela, South Africa · existing venue · photograph</span>
    <span>Sergio Martins / Unsplash</span>
  </figcaption>
</figure>
```

### 5.4 Performance budget (low-bandwidth)
| Slot | Aspect | Max width served | Target size (AVIF) | Loading |
| :-- | :-- | :-- | :-- | :-- |
| Home hero (A) | 7:6 desktop / 4:3 mobile (art-directed crop) | 1200px | ≤ 120 KB desktop, ≤ 70 KB mobile | `priority` (it is the LCP image) |
| Panorama (D) | 21:8 desktop / 4:3 mobile | 1600px | ≤ 150 KB | lazy |
| Section/header images (C, E–I) | 3:2 | 1000px | ≤ 90 KB | lazy |

Use `placeholder="blur"` (static imports) so space is reserved and there's no layout shift. Target LCP ≤ 2.5s on mid-range 4G.

---

## 6. Open items for this direction
- ⟦TBC⟧ ACG brand hex values, and the Prize logo palette, to replace the directive's suggested tokens.
- ⟦TBC⟧ ACG approval of stock picks A–J, or supply of ACG-owned renders/photography.
- ⚠️ Decide whether district **renders** will exist. Directive 01 is at its best with them, and they must be captioned as concepts.
- ⚠️ CTA colour: confirm that a distinct fill passes contrast once the brand palette is set.

---

### Sources
- ACG site (pages read 21 Dec 2026): [Home](https://acgafrica.com/) · [Who we are](https://acgafrica.com/who-we-are/) · [What we do](https://acgafrica.com/what-we-do/) · [Victory District](https://acgafrica.com/victory-district/) · [Our team](https://acgafrica.com/our-team/)
- Unsplash photo pages are linked in §4.2. Searches used: [african-stadium](https://unsplash.com/s/photos/african-stadium) · [stadium-nigeria](https://unsplash.com/s/photos/stadium-nigeria) · [kigali-arena](https://unsplash.com/s/photos/kigali-arena) · [cape-town-stadium](https://unsplash.com/s/photos/cape-town-stadium) · [sports-stadium](https://unsplash.com/s/photos/sports-stadium) · [nairobi](https://unsplash.com/s/photos/nairobi)
- Rejected candidates: [Budapest seats](https://unsplash.com/photos/empty-stadium-seats-under-a-bright-blue-sky-CCDgs97vVfI) · [Architects sketch (Unsplash+)](https://unsplash.com/photos/hands-of-two-intercultural-architects-pointing-at-sketch-representing-new-project-of-construction-or-city-district-MLzJEigCSEE) · [Wikimedia: Moses Mabhida category](https://commons.wikimedia.org/wiki/Category:Moses_Mabhida_Stadium) · [Moses Mabhida (Unsplash) file](https://commons.wikimedia.org/wiki/File:Moses_Mabhida_Stadium,_Durban,_South_Africa_(Unsplash).jpg) · [Two_Stadiums_FoxyCoxy.jpg](https://commons.wikimedia.org/wiki/File:Two_Stadiums_FoxyCoxy.jpg)
- Other search results consulted: [SA History, Moses Mabhida aerial](https://sahistory.org.za/image/mosesmabhidastadiumaerialjpg) · [Wikipedia, Alassane Ouattara Stadium](https://en.wikipedia.com/wiki/Alassane_Ouattara_Stadium) · [Unsplash Durban search](https://unsplash.com/id/s/foto/durban)
