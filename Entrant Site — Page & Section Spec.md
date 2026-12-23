# Entrant-Facing Site — Page & Section Specification

**Project:** Africa Sport Infrastructure Innovation Prize (ACG, with strategic partner APO Group)
**Scope of this file:** everything an entrant or public visitor sees: the public website (15 English URLs + French mirrors) and the entrant platform (registration, entry form, dashboard, entrant emails). The jury portal and admin back-office are out of scope here.

**Sources used (no copy has been written beyond these):**

| Code | Document |
| :-- | :-- |
| **FD** | `Client Final Demand.md`: final frozen scope (most recent; **takes precedence**) |
| **B** | `Attachment B ACG Prize Awards Developer Brief.docx.md`: developer brief, 13 Oct 2026 |
| **C** | `Attachment C … Site Map and Page Copy_2.docx.md`: page copy (final-draft English) |
| **D** | `Attachment D … Submission Form.docx.md`: entry form fields and confirmation email |
| **DS-01…05** | `desgin/*.md`: five candidate visual design directives |

---

## 0. How to read this document

### 0.1 Marker legend (anything marked is NOT final)

| Marker | Meaning |
| :-- | :-- |
| `⟦TBC⟧` | Content **not yet supplied / confirmed** by ACG. A slot must exist in the design and CMS, but the text or asset is unknown. Example: `USD ⟦TBC: amount⟧` |
| `⟦DATE?⟧` | A date taken from the Oct 2026 briefs (B/C/D) that **must be reconfirmed**. FD states: *"Programme publication and closing dates to be reconfirmed by ACG in writing before Go-Live"* and Go-Live is *"no later than 31 May 2027"*. Every original date is shown for reference only. |
| `⚠️` | **Conflict or open decision** between source documents. Needs an answer from ACG or the team. |
| `🎨` | Design / visual-representation recommendation (our proposal, not client copy). |
| `> quote` | Verbatim client copy (from C or D). Use it exactly as written. |

### 0.2 Global "not final" items (apply to every page)

- **French copy:** ACG supplies all French translations ⟦TBC⟧ (C: *"French translation to follow once English is approved"*).
- **French URL slugs:** only `/fr/prix` and `/fr/defis` are given as examples. *"Final French slugs to be confirmed with the translator"* ⟦TBC⟧.
- **SEO:** per-page title tag, meta description, social sharing image and text in EN + FR. *"ACG supplies the text"* ⟦TBC⟧.
- **Prize logo:** to be designed by the supplier (up to 3 concepts, 2 revision rounds) and approved by ACG ⟦TBC⟧.
- **Imagery and video:** supplied by ACG ⟦TBC⟧ (except the Prize logo).
- **Grand prize amount:** `USD ⟦TBC: amount⟧` appears on Home, Prizes and in other places.
- **All competition dates:** `⟦DATE?⟧` (see 0.1).

### 0.3 ⚠️ Source conflicts to resolve

| # | Conflict | Sources | Suggested handling |
| :-- | :-- | :-- | :-- |
| C1 | Go-live **15 Jan 2027** (B, C) vs **no later than 31 May 2027** (FD). Submission open/close, jury, finalists and winner dates are therefore all unconfirmed. | B §2, C site map, FD §03/§09 | Treat every date as a CMS-driven variable. Never hard-code. |
| C2 | Page count: C says *"11 pages at launch … and 2 more added later"*. B and FD say *"13 pages (15 URLs)"*. | C, B §1, FD §02 | Follow FD: 15 English routes + FR equivalents. |
| C3 | **Jury** is in the header nav from day one (B §4, C) but **/jury** is a *scheduled* page in FD. | FD §03 | Show /jury with the holding state from C §7 until publication (see Page 7). ⚠️ Confirm. |
| C4 | Age check: *"18 or over on 15 January 2027"* (D) vs *"18 or older at ACG-approved eligibility date"* (FD). | D Step 2, FD §04 | Eligibility date ⟦DATE?⟧. |
| C5 | Design directives DS-01…05 describe *"sporting challenges to support … stadium operations"* with entry fees and payment. The actual product is a **free ideas competition** (C FAQ: *"Is there an entry fee? No."*; FD: *"no entrant fee or payment gateway"*). | DS-*, C, FD §11 | Use the directives for **visual language only**. Ignore their fee/payment/impact-ledger/leaderboard modules. |
| C6 | Jury size: *"grid of 26 member cards"* + chair (B) and *"up to 27 jurors"* (FD). Names ⟦TBC⟧. | B §5, FD | Design the grid to hold anywhere from 1 to 26 cards. |

---

## 1. Site map

| # | Page | EN path | FR path | Live from | Release |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 1 | Home | `/` | `/fr/` | Go-Live ⟦DATE?⟧ | Launch |
| 2 | The Prize | `/prize` | `/fr/prix` ⟦TBC⟧ | Go-Live | Launch |
| 3 | The 10 Challenges | `/challenges` | `/fr/defis` ⟦TBC⟧ | Go-Live | Launch |
| 4 | Prizes & Benefits | `/prizes` | ⟦TBC⟧ | Go-Live | Launch |
| 5 | How to Enter | `/enter` | ⟦TBC⟧ | Go-Live | Launch |
| 6 | Key Dates | `/dates` | ⟦TBC⟧ | Go-Live | Launch |
| 7 | The Jury | `/jury` | ⟦TBC⟧ | Members 17 Feb 2027 ⟦DATE?⟧; chair 3 Mar 2027 ⟦DATE?⟧ | Scheduled |
| 8 | FAQ | `/faq` | ⟦TBC⟧ | Go-Live | Launch |
| 9 | About | `/about` | ⟦TBC⟧ | Go-Live | Launch |
| 10a | Official Rules | `/rules` | ⟦TBC⟧ | Go-Live | Launch |
| 10b | Privacy Policy | `/privacy` | ⟦TBC⟧ | Go-Live | Launch |
| 10c | Contact | `/contact` | ⟦TBC⟧ | Go-Live | Launch |
| 11 | Submit (login + form) | `/submit` | ⟦TBC⟧ | Open 15 Jan → close 15 Apr 2027, 23:59 GMT ⟦DATE?⟧ | Launch |
| 12 | Finalists | `/finalists` | ⟦TBC⟧ | 2 Jun 2027 ⟦DATE?⟧; 3 highlighted from 15 Jun 2027 ⟦DATE?⟧ | Scheduled |
| 13 | Winner | `/winner` | ⟦TBC⟧ | 12 Jul 2027 ⟦DATE?⟧ | Scheduled |
| — | Entrant platform screens (sign up, verify, sign in, reset, dashboard, 6-step form, confirmation, withdraw) | under `/submit` ⟦TBC: exact sub-routes⟧ | ⟦TBC⟧ | With /submit | Launch |

### 1.1 Site timeline (drives what the UI shows)

| Original date ⟦DATE?⟧ | UI change | Who |
| :-- | :-- | :-- |
| 15 Jan 2027 | Site live; submissions open | Developer + ACG |
| 17 Feb 2027 | Publish jury members | ACG, scheduled in CMS |
| 3 Mar 2027 | Publish jury chair | ACG, scheduled in CMS |
| 15 Apr 2027, 23:59 GMT | Close forms; persistent button + Submit page switch to closed state; countdown hidden | Automatic |
| 2 Jun 2027 | Publish /finalists; outcome emails; button → "See the finalists" | ACG |
| 15 Jun 2027 | Highlight 3 finalists | ACG |
| 12 Jul 2027 | Publish /winner; button → "See the winner" | ACG |

🎨 **Design implication:** every page has to be designed in **each lifecycle state** (pre-jury, open, closed, finalists, winner). Make the states a first-class part of the design file, as a variant per component.

---

## 2. Global components (on every page)

### 2.1 Header

| Element | Content (source) |
| :-- | :-- |
| Logo | Prize logo ⟦TBC: being designed⟧ (FD §03). FD also mentions *"ACG/APO Group branding"* in the header ⚠️ (B puts the ACG/APO logos in the footer only). |
| Navigation | The Prize · Challenges · Prizes · How to Enter · Jury · FAQ (B §4, C) |
| Language switch | EN / FR. Goes to **the same page** in the other language (B §3) |
| Log-in link | "login link" (B §4). Label text ⟦TBC⟧ |
| Persistent CTA | See 2.2 |

🎨 **Design**
- Desktop: logo left, 6 nav items centred or left-aligned, then the right cluster `EN | FR` · `Log in` · **[Submit your idea]**. Header height around 72px. Make it sticky with a condensed version on scroll.
- Mobile (primary audience, B §12): logo + persistent CTA + hamburger. Put the language switch and login *inside* the menu **and** keep the language switch visible at the top of the drawer. Do not hide the CTA inside the menu.
- Mark the active page with an underline/rule, not colour alone (WCAG 2.2 AA).

### 2.2 Persistent CTA button (state machine)

| State | Label | Target | When |
| :-- | :-- | :-- | :-- |
| Open | **Submit your idea** | `/submit` | Go-Live → close ⟦DATE?⟧ |
| Closed, pre-finalists | ⟦TBC⟧: B/FD do not define a label for the gap between close (15 Apr) and finalists (2 Jun) ⚠️ | ⟦TBC⟧ | close → 2 Jun ⟦DATE?⟧ |
| Finalists | **See the finalists** | `/finalists` | from 2 Jun 2027 ⟦DATE?⟧ |
| Winner | **See the winner** | `/winner` | from 12 Jul 2027 ⟦DATE?⟧ |

🎨 Use the single highest-contrast filled button on the site and reserve its colour for this CTA. On mobile, keep it in the header bar. Do **not** add a separate floating bottom bar on top of it (avoid duplicates; DS-02 warns against sticky CTAs obscuring content).

### 2.3 Countdown

> Submissions close in [X] days (15 April 2027).

- Target: closing date ⟦DATE?⟧, **23:59 GMT** (time is confirmed in FD). Hidden after the deadline.
- 🎨 Show days only (as specified, no ticking seconds, which also avoids artificial urgency per DS-02). Use tabular numerals and a large numeral with a small label. Put it in the Home hero, and optionally as a slim line in the header or under the CTA on inner pages ⟦TBC: B says "countdown" is a global component but places it only in the Home hero⟧ ⚠️. Use an `aria-live`-free static text, refreshed on load.

### 2.4 Footer

| Element | Content |
| :-- | :-- |
| Logos | ACG and APO Group (B §4, C) ⟦TBC: logo files from ACG⟧ |
| Links | Official Rules · Privacy Policy · Contact |
| Social | Social links ⟦TBC: which channels and URLs⟧ |
| Cookie settings | Link to reopen cookie preferences (FD §08: *"method to revisit cookie preferences"*). Label ⟦TBC⟧ |

🎨 Use a dark, quiet band with a partner-logo row (equal optical size, monochrome/reversed variants). Below it, a 3-column link block that collapses to stacked lists on mobile, plus social icons with accessible names.

### 2.5 Cookie banner

- Essential cookies always on; analytics (GA4) only after consent; the choice can be changed at any time (B §4, FD §08).
- Banner copy ⟦TBC⟧.
- 🎨 Use a bottom sheet on mobile and a bottom-left card on desktop. Give **Accept** and **Reject** equal visual weight, plus a "Manage" link to a toggle panel. It must not cover the persistent CTA or a form's submit buttons.

---

## 3. Public pages

### Page 1: Home `/`

**Purpose:** inspire, explain the opportunity in seconds, and route people to the **Submit** or **Challenges** pages.
**Assets needed (B):** hero image or video ⟦TBC⟧; 10 challenge icons ⟦TBC⟧.

| # | Section | Content (verbatim from C) | Links / CTAs |
| :-- | :-- | :-- | :-- |
| 1.1 | **Hero** | **Headline:** *Build the future of sport in Africa.*<br>**Subheadline:** *The Africa Sport Infrastructure Innovation Prize invites the world's boldest thinkers to solve 10 challenges facing sport and entertainment districts across Africa. Grand prize: USD ⟦TBC: amount⟧.*<br>**Countdown:** *Submissions close in [X] days (15 April 2027 ⟦DATE?⟧).* | **Submit your idea** → `/submit`<br>**Explore the challenges** → `/challenges` |
| 1.2 | **Why this prize** | *Africa's sports economy is projected to reach USD 20 billion by 2035. Yet the continent continues to build standalone stadiums used 25 days a year and empty for the remaining 340. The model has failed.*<br><br>*What Africa needs is integrated sport and entertainment districts designed to operate 365 days a year, financially self-sustaining, and capable of generating revenue, jobs, and lasting economic impact. The Africa Sport Infrastructure Innovation Prize exists to accelerate that transition.*<br><br>*The Africa Sport Infrastructure Innovation Prize invites entrepreneurs, architects, planners, technologists, academics and students anywhere in the world to bring the ideas that will make that happen.* | — |
| 1.3 | **A gateway to real projects** | *ACG is developing integrated sport and entertainment districts across Africa. The Prize is how we find the ideas, partners and talent to shape them. The winner, the finalists and other standout entrants may be invited to work with ACG on real projects.* | — |
| 1.4 | **10 challenges, one goal** | *Every challenge points to the same objective: sport and entertainment infrastructure in Africa that is financially sustainable.*<br>Grid of 10 category tiles (titles from Page 3) | Each tile → `/challenges#1` … `#10` |
| 1.5 | **What winners receive** | • *Grand prize of USD ⟦TBC: amount⟧*<br>• *One year of free press release distribution by APO Group for the winner*<br>• *A speaking invitation to World Football Summit Africa, all expenses paid*<br>• *Continental visibility through APO Group's network of more than 450,000 journalists across 54 African markets*<br>• *The opportunity to explore taking the idea forward with ACG on its projects* | (implied) → `/prizes` ⟦TBC: not specified⟧ |
| 1.6 | **Judged by an independent international jury** | *Entries are assessed by an independent international jury chaired by Fatma Samoura, Former Secretary General of FIFA (2016 to 2023) and Senate Member of the Fédération Internationale de l'Automobile (FIA). Jurors are drawn exclusively from ACG's Advisory Board and bring expertise from sport, government, finance, infrastructure, academia and business, in Africa and beyond.*<br>⚠️ *"The chair's name appears from 3 March 2027 ⟦DATE?⟧."* Copy for the pre-chair version ⟦TBC⟧. | Jury teaser → `/jury` |

**Lifecycle states:** countdown hidden after close; the hero CTA follows the persistent-button state machine ⟦TBC: whether the hero copy itself changes after close⟧.

🎨 **Design approach**
- **1.1 Hero:** 7/5 split on desktop. Large left-aligned headline (the biggest type on the site) with the subheadline under it. Primary filled button **Submit your idea**, secondary outline button **Explore the challenges**. Countdown as a large numeral block (`[X] days`) under the buttons. Image/video ⟦TBC⟧ fills the right 5–7 columns, or full-bleed with a gradient overlay that is checked for contrast. Video must have a poster fallback, be muted, and have a pause control (DS-05). On mobile, stack headline → sub → CTAs → countdown → image, so the **CTA appears before the first scroll**.
- **1.2 Why this prize:** an editorial "argument" section. Pull the three numbers from the copy into a **stat row**: `USD 20 billion · by 2035`, `25 days used`, `340 days empty`, with the body text beside it. A simple **25/365 visual** (a bar or a 365-dot grid with 25 filled) tells the "used 25 days a year" story without inventing data. Close the section on *"The model has failed."* as a large pull-line.
- **1.3 Gateway:** short band with one sentence emphasised. Optional ⟦TBC⟧ district render; FD and DS-01 say a render must be labelled as a concept, never shown as a built project.
- **1.4 Challenges grid:** 5×2 on desktop, 2-column on tablet and mobile (or a 1-column list on very small screens). Each tile: big index number `01`–`10`, icon ⟦TBC⟧, short title, arrow. The whole tile is the link target (44px+). Use consistent heights and no hover-only information.
- **1.5 What winners receive:** lead with the grand prize amount as a large figure (placeholder styled visibly until confirmed). The other 4 benefits go in an icon list or 2×2 benefit cards. "450,000 journalists · 54 markets" is a strong secondary figure.
- **1.6 Jury teaser:** portrait of the chair (after the chair is published) + quote-style text + "Meet the jury →". Before the chair date, use a typographic-only version with no portrait.

---

### Page 2: The Prize `/prize`

**Assets (B):** one supporting image ⟦TBC⟧.

| # | Section | Content (verbatim from C) | Links |
| :-- | :-- | :-- | :-- |
| 2.1 | **Page header / intro** | **Headline:** *A global competition for Africa's sport infrastructure*<br>*The Africa Sport Infrastructure Innovation Prize is an annual global competition organised by African Collaborations Group (ACG), with strategic partner APO Group.*<br>*Each year, ACG opens 10 challenge categories at the same time. Entrants respond to one or more challenges with a concept paper of up to 10 pages or a pitch deck of up to 20 slides. An independent jury selects 10 finalists, then 3 finalists, then the winner.* | — |
| 2.2 | **Who can enter** | *Anyone aged 18 or over, anywhere in the world, as an individual or in a team of up to 5. We especially welcome entries from Africa and the diaspora, from students and early-career professionals, and from companies with technologies or models ready to deploy.* | — |
| 2.3 | **What we are looking for** | *Ideas that are original, commercially realistic, and suited to African cities and climates. We value evidence, numbers and a clear path to implementation over polish.* | — |
| 2.4 | **Before you enter** | *Entering the Prize means stepping into the spotlight. Finalists and winners are showcased by APO Group to more than 450,000 journalists across 54 African markets, and the winner receives a year of free press release distribution. This is a public competition, so entries are not treated as confidential: submit ideas you are proud to see shared and talked about. You keep full ownership of your idea.* | **Official Rules** → `/rules` |
| 2.5 | **A gateway to real projects** | *The Prize does not end with an announcement. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects across Africa.* | — |

🎨 **Design approach**
- **2.1:** page hero with headline + intro, plus a **funnel diagram** made from the copy: `10 challenges → Entries → 10 finalists → 3 finalists → 1 winner` as a horizontal stepped bar (a vertical stack on mobile). Show the format facts as two chips: `Concept paper ≤ 10 pages` / `Pitch deck ≤ 20 slides`.
- **2.2–2.3:** two side-by-side columns on desktop, stacked on mobile. In "Who can enter", lift the eligibility facts into a scannable list (`18+`, `Worldwide`, `Individual or team of up to 5`). The paragraph stays verbatim below it.
- **2.4 Before you enter:** this is legally important (non-confidentiality), so make it a **highlighted callout box** with an information icon and a bordered tint. Do not style it as a warning-red alert, because the tone is positive ("stepping into the spotlight"). Include the Official Rules link button inside the box.
- **2.5:** closing band, visually echoing Home 1.3 for consistency, ending in the Submit CTA (the global button covers this).

---

### Page 3: The 10 Challenges `/challenges`

**Assets (B):** 10 challenge icons ⟦TBC⟧.

| # | Section | Content (verbatim from C) | Links |
| :-- | :-- | :-- | :-- |
| 3.0 | **Page header** | **Headline:** *10 challenges. One objective: financial sustainability.*<br>*You may respond to one challenge or several. Each response is a separate entry.* | — |
| 3.1 `#1` | **Revenue Innovation** | *How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?* | **Enter this challenge** → `/submit` (challenge 1 preselected) |
| 3.2 `#2` | **Technology & Smart Districts** | *How can technology make a sport district smarter, greener, and more profitable?* | Enter this challenge |
| 3.3 `#3` | **Entertainment Programming** | *What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?* | Enter this challenge |
| 3.4 `#4` | **Job Creation & Local Economy** | *How can a sport district create 5,000 permanent jobs in a city of one million people?* | Enter this challenge |
| 3.5 `#5` | **Financial Innovation** | *What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?* | Enter this challenge |
| 3.6 `#6` | **Hospitality & Tourism Integration** | *How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?* | Enter this challenge |
| 3.7 `#7` | **Youth & Talent Development** | *What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?* | Enter this challenge |
| 3.8 `#8` | **Broadcast, Media & Content** | *How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?* | Enter this challenge |
| 3.9 `#9` | **Sustainability & Climate Resilience** | *How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?* | Enter this challenge |
| 3.10 `#10` | **Naming Rights, Sponsorship & Brand Partnerships** | *What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?* | Enter this challenge |

- Anchors `#1`–`#10` are required (Home tiles deep-link here).
- Preselect mechanism: URL parameter format ⟦TBC⟧ (e.g. `/submit?challenge=3`). For a signed-in entrant who has already entered that challenge, the behaviour is ⟦TBC⟧ ⚠️ (D: *"Hide challenges this account has already entered"*).
- Closed state for the "Enter this challenge" buttons after the deadline ⟦TBC⟧ ⚠️ (hide them or swap for a disabled label).

🎨 **Design approach**
- **3.0:** headline + intro, plus a **sticky in-page index** (chips `01 … 10`) on desktop as a left rail, and on mobile as a horizontally scrollable chip row or a "Jump to challenge" select. This avoids a 10-block scroll with no orientation.
- **3.1–3.10:** a numbered **editorial index**. Each block has an oversized number (`01`), icon, title (H2), and the challenge question styled as a **large pull-quote**, because the question *is* the content. The full-width **Enter this challenge →** button goes on the right on desktop and at the bottom on mobile. Separate blocks with full-width horizontal rules (DS-01/DS-04 "project index" style) rather than boxed cards.
- Pick out the hard numbers in the questions (`365 days`, `15,000-seat`, `200 nights`, `5,000 jobs`, `one million people`, `net-zero`) with weight or accent. Do not add any numbers that are not there.
- When the page is reached via `#n`, scroll with an offset for the sticky header and briefly highlight the target block (respect reduced motion).

---

### Page 4: Prizes & Benefits `/prizes`

**Assets:** none (B).

| # | Section | Content (verbatim from C) | Links |
| :-- | :-- | :-- | :-- |
| 4.0 | **Page header** | **Headline:** *Recognition that travels across a continent* | — |
| 4.1 | **Prize table** | **Winner:** *USD ⟦TBC: amount⟧; one year of free press release distribution by APO Group; keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG; continental media coverage; the opportunity to explore taking the idea forward with ACG*<br>**3 finalists:** ⟦TBC: *"To be confirmed by ACG"*⟧<br>**10 finalists:** *Announcement through APO Group; the chance to present virtually to the jury; possible invitation to explore collaboration with ACG* | — |
| 4.2 | **Payment note** | *All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner's country are the winner's responsibility. See the Official Rules for details.* | **Official Rules** → `/rules#7` |

⚠️ Home 1.5 says *"A speaking invitation … all expenses paid"* while this page says *"keynote invitation … with flights, accommodation and registration paid by ACG"*. Both are verbatim; keep each as written unless ACG aligns them.

🎨 **Design approach**
- **4.1:** do **not** use a plain 2-column table on mobile. Use **three tier cards (podium hierarchy)**: Winner (largest, accent background, amount as a hero figure, benefits as a check-list), 3 finalists (medium, with a visible "To be confirmed" placeholder state), 10 finalists (medium). Desktop: Winner spans full width above the other two side by side, or 3 columns with the Winner card taller. Keep a semantic `<table>` or `<dl>` underneath for accessibility.
- **4.2:** small-print style note box with the Rules link. Tone is neutral, not a warning.

---

### Page 5: How to Enter `/enter`

**Assets:** none (B).

| # | Section | Content (verbatim from C) | Links |
| :-- | :-- | :-- | :-- |
| 5.0 | **Page header** | ⟦TBC: no headline supplied in C⟧ (page title "How to Enter") | — |
| 5.1 | **5 numbered steps** | 1. **Choose your challenge.** *Read the 10 challenges and pick one or more.*<br>2. **Prepare your entry.** *A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.*<br>3. **Create an account.** *Register on this site as an individual or team lead.*<br>4. **Accept the Official Rules.** *Read them, including the section on intellectual property and collaboration, and confirm your acceptance.*<br>5. **Submit before 15 April 2027 ⟦DATE?⟧, 23:59 GMT.** *You will receive an email confirmation with a timestamp.* | Step 1 → `/challenges` ⟦TBC⟧; Step 4 → `/rules` ⟦TBC⟧ |
| 5.2 | **Tips for a strong entry** | *answer the challenge question directly; show the numbers (revenue, costs, jobs, timelines); explain how it works in an African city specifically; and say what it would take to pilot.* | — |
| 5.3 | **Judging criteria** | Financial sustainability impact **30%** · Originality **20%** · Feasibility and readiness **20%** · Relevance to African contexts **15%** · Social and economic impact **15%** | — |
| 5.4 | **CTA** | — | **Submit your idea** → `/submit` |

🎨 **Design approach**
- **5.1:** **horizontal 5-step stepper** on desktop (number circles joined by a track line) and a **vertical timeline** on mobile. Each step: big number, bold title (verbatim), one-line body. In step 2, show the two format options as small "spec chips" (`PDF · ≤10 pages` / `PDF · ≤20 slides` / `EN or FR` / `≤20 MB`; the 20 MB limit comes from B §6 and D).
- **5.2 Tips:** 4-item checklist with icons, splitting the single sentence into 4 bullets **without rewording** (each clause stays exact).
- **5.3 Criteria:** a **100% stacked horizontal bar** (30/20/20/15/15) with direct labels, plus an accessible table beneath it. On mobile, use a list where each row has a proportional bar. These are the same criteria jurors see, so keep the visual reusable.
- **5.4:** full-width closing CTA band. In the closed state it switches per the state machine.

---

### Page 6: Key Dates `/dates`

**Assets:** none.

| # | Section | Content (verbatim from C, all dates ⟦DATE?⟧) |
| :-- | :-- | :-- |
| 6.0 | **Page header** | ⟦TBC: no headline supplied⟧ |
| 6.1 | **Timeline** | *15 January 2027*: Submissions open<br>*17 February 2027*: Jury announced<br>*3 March 2027*: Jury chair announced<br>*15 April 2027, 23:59 GMT*: Submissions close<br>*2 June 2027*: 10 finalists announced; virtual presentations to the jury<br>*15 June 2027*: 3 finalists announced<br>*12 July 2027*: Winner announced at the prize ceremony |

⚠️ This whole page depends on the revised ACG calendar (C1). Build it CMS-driven.

🎨 **Design approach**
- **Vertical timeline** (all breakpoints; it reads best on mobile). Date on the left in tabular numerals, milestone on the right, connected by a track line.
- **Auto status** per milestone: *past* (muted + check icon), *next / current* (accent, "Next" label, also expressed in text), *upcoming* (default). Never rely on colour alone.
- Optional "Add to calendar" for the closing date ⟦TBC: not in brief, so it would be a scope addition⟧.

---

### Page 7: The Jury `/jury` (scheduled)

**Assets (B):** photo of each juror ⟦TBC⟧.

| # | Section | Content (verbatim from C) | Interaction |
| :-- | :-- | :-- | :-- |
| 7.0 | **Page header / intro** | **Headline:** *An independent international jury*<br>*The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists.* | — |
| 7.1 | **Chair card** | **Jury Chair: Fatma Samoura**, *Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l'Automobile (FIA). Led FIFA's global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG's model originated.*<br>Published from 3 March 2027 ⟦DATE?⟧. Photo ⟦TBC⟧ | Opens full bio in a modal (B). Full-bio text ⟦TBC⟧ |
| 7.2 | **Member grid** | *"the ACG Advisory Board members who have agreed to serve on the jury. Each appears on a card with photo, name, role and full bio."*<br>Names, roles, photos, bios: all ⟦TBC⟧ (up to 26 cards per B) | Card → bio modal |

**Holding states (verbatim from C):**
- Before 17 Feb 2027 ⟦DATE?⟧: *"The jury will be announced on 17 February 2027."*
- 17 Feb → 3 Mar 2027 ⟦DATE?⟧, chair slot: *"Jury chair to be announced on 3 March 2027."*

🎨 **Design approach**
- **7.1 Chair:** a **feature card** spanning the full width: large portrait on the left (about 5 columns), name, "Jury Chair" label, the credentials as short lines, and a "Read full bio" button. On mobile, portrait on top. In the pre-publication state, use a typographic placeholder card with the holding text (no silhouette avatar, which looks broken).
- **7.2 Members:** grid of uniform portrait cards (4-col desktop / 3 tablet / 2 mobile). Each card: **consistent-crop photo** (same aspect ratio, e.g. 4:5), name, role, organisation. The whole card is a button that opens the modal.
- **Bio modal:** accessible dialog (focus trap, Esc to close, return focus to the card). On mobile it becomes a full-height bottom sheet. Content: photo, name, role, full bio. Add Prev/Next arrows to move between jurors.
- Pre-publication (whole page): intro paragraph + holding message in a large "announcement" style with the date, so the page doesn't look empty.

---

### Page 8: FAQ `/faq`

**12-question accordion** (B §5). Copy verbatim from C:

| # | Question | Answer |
| :-- | :-- | :-- |
| 8.1 | *Can I enter more than one challenge?* | *Yes. Each response is a separate entry. You may submit one entry per challenge.* |
| 8.2 | *Do I have to be African or based in Africa?* | *No. The Prize is open worldwide. Your idea must address sport infrastructure in Africa.* |
| 8.3 | *Can I enter as a team?* | *Yes, up to 5 people. The team lead submits and confirms that every member agrees to the Official Rules.* |
| 8.4 | *Can companies enter?* | *Yes, through a named individual who is authorised to accept the rules on the company's behalf.* |
| 8.5 | *What language can I use?* | *English or French.* |
| 8.6 | *Is there an entry fee?* | *No.* |
| 8.7 | *Who decides the winners?* | *An independent international jury drawn from ACG's Advisory Board and chaired by Fatma Samoura, using the published criteria.* |
| 8.8 | *What visibility will I get?* | *Visibility is one of the most valuable things the Prize offers. The 10 finalists, the 3 finalists and the winner are announced and profiled through APO Group, which reaches more than 450,000 journalists across 54 African markets. The winner also receives one year of free press release distribution by APO Group.* |
| 8.9 | *Is my submission confidential?* | *No. This is a public competition designed to put ideas and the people behind them in front of the world, so nothing submitted is treated as confidential. Enter ideas you are ready to see shared.* |
| 8.10 | *How will my personal data be used?* | *As described in our Privacy Policy.* → link `/privacy` |
| 8.11 | *What happens after the Prize?* | *The Prize is a gateway to real projects. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects.* |
| 8.12 | *Who owns my idea after I submit?* | *You do. You keep full ownership of your submission. ACG receives only a limited licence to review, judge and promote it, as set out in section 9 of the Official Rules. Ideas and concepts as such belong to no one, so ACG remains free to develop similar ideas; using your actual work would require an agreement with you.* → link `/rules#9` |

⚠️ 8.7 names the chair, but the chair is only published from 3 Mar 2027 ⟦DATE?⟧. Confirm whether the FAQ answer is gated too.
⚠️ The exact placement of the `/rules` links inside the answers (B: *"Links inside answers to /rules and /privacy"*) is ⟦TBC⟧. The suggested placements above are 8.3, 8.4, 8.12 → `/rules` and 8.10 → `/privacy`.

🎨 **Design approach**
- Single-column accordion with a max text width of about 720px. Use native `<details>/<summary>` or ARIA-compliant buttons, a plus/minus icon, the whole row clickable, and allow several panels open at once.
- Optional grouping for scanning (no new copy, just a visual order): *Eligibility* (8.2–8.4), *Entering* (8.1, 8.5, 8.6), *Judging & visibility* (8.7, 8.8), *IP, confidentiality & data* (8.9, 8.10, 8.12), *After the Prize* (8.11). Group labels ⟦TBC⟧ need ACG approval.
- Deep-link each question (`/faq#ip`) so support emails can point to it.

---

### Page 9: About `/about`

**Assets (B):** ACG and APO Group logos ⟦TBC⟧. Founder photo ⟦TBC: not listed in B⟧.

| # | Section | Content (verbatim from C) | Links |
| :-- | :-- | :-- | :-- |
| 9.1 | **African Collaborations Group (ACG)** | *African Collaborations Group (ACG) is a strategic project origination platform focused on bankable sport and entertainment district ecosystems across Africa.* ⟦TBC: *"Add approved boilerplate."*⟧ | ACG website ⟦TBC: URL⟧ |
| 9.2 | **APO Group, strategic partner** | *APO Group, strategic partner, is a pan-African communications consultancy trusted by leading sports organisations, including the NBA, BAL, NFL, Rugby Africa and PFL Africa. It has strategic partnerships with ANOCA and AIPS, served as FIFA's pan-African PR agency from 2020 to 2024, and collaborated with the IOC on the Dakar 2026 Youth Olympic Games. Through Africa Newsroom, it reaches more than 450,000 journalists across 54 African markets.* | APO Group website ⟦TBC: URL⟧ |
| 9.3 | **Founder: Nicolas Pompigne-Mognard** | Six paragraphs, verbatim from C §9:<br>(a) *Nicolas Pompigne-Mognard is a Franco-Gabonese entrepreneur and the founder of APO Group and African Collaborations Group (ACG). He has been recognised among the 100 Most Influential Africans in 2023 and again in 2024, and has been featured in international media including CNN, Forbes, Forbes Africa, and CNBC Africa.*<br><br>(b) *In 2022, Nicolas was appointed as a member of the FIFA Task Force for Infrastructure Development in Africa, created to support FIFA President Gianni Infantino’s vision of accelerating FIFA-standard sport infrastructure development across the continent. Through that process, he was personally mandated by President Infantino to develop an integrated sport and entertainment district concept for Africa. Building on that experience, he founded African Collaborations Group (ACG) to focus on originating bankable sport and entertainment district projects, moving beyond single-venue development models towards mixed-use, revenue-generating and financially sustainable district ecosystems.*<br><br>(c) *Nicolas holds advisory and governance roles across the wider sport, business, and Africa investment ecosystem. He serves as a Senior Advisory Board Member of the Canada-Africa Chamber of Business, Strategic Advisor to the Chief Executive Officer of the Royal African Society of the United Kingdom (RAS), and Strategic Advisor to the European Union-Africa Chamber of Commerce (EUACC). He is also a Member of the Africa Tech Festival/AfricaCom Leadership Council.*<br><br>(d) *He sits on the Advisory Boards of the African Energy Chamber (AEC), the Critical Minerals Africa Group (CMAG), the World Football Summit (WFS), the Future Hospitality Summit (FHS) (formerly the Africa Hotel Investment Forum, AHIF), and the Africa Women Innovation & Entrepreneurship Forum (AWIEF).*<br><br>(e) *He is a Member of the Pan-African Ubuntu Circle of The ONE Campaign, and an International Committee Member of the All Africa Music Awards (AFRIMA). He also serves as Special Advisor to the President of Rugby Africa, the governing body of rugby in Africa.*<br><br>(f) *Previously, Nicolas was an Advisory Board Member of the EurAfrican Forum (2019 to 2025), a Member of the Sports Africa Investment Summit (SAIS) Advisory Committee (2024 to 2025), and an Advisory Board Member of the Bloomberg New Economy Gateway Africa conference (2023). He also served as a semi-final judge of Africa’s Business Heroes (also known as the Jack Ma Prize for Africa) in 2020 and 2021.* | — |

⚠️ The founder section heading text is ⟦TBC⟧ (C gives no heading).

🎨 **Design approach**
- **9.1 / 9.2:** two **organisation panels** side by side on desktop (stacked on mobile). Each has the logo (equal visual weight), a description and an outbound "Visit website ↗" link. Highlight APO's reach figure (`450,000+ journalists · 54 markets`) as a stat, the same treatment as on Home.
- **9.3 Founder:** editorial profile layout: portrait ⟦TBC⟧ in a narrow column, bio in a readable column (around 65ch). The bio is long, so split it into scannable sub-blocks *without changing words*: (a) intro, (b) **FIFA Task Force / origin of ACG** as a highlighted pull block (it ties directly to the Prize's purpose), (c–e) **current roles** rendered as a tidy list of organisations, (f) **previous roles**. Mobile: show (a)+(b) and use a "Read more" disclosure for (c–f) to save scrolling.

---

### Page 10a: Official Rules `/rules`

| # | Section | Content |
| :-- | :-- | :-- |
| 10a.1 | **Header** | Title "Official Rules" (Terms & Conditions). Version number / effective date ⟦TBC⟧ (rules are versioned, B §6) |
| 10a.2 | **Download** | Downloadable Rules PDF ⟦TBC: file⟧ |
| 10a.3 | **Long-form text** | Full text ⟦TBC: *"to be provided as needed"*⟧, with anchors **`#1` – `#14`** and **`#partB`** |

Known anchor references from other pages: `#3` (eligibility, D declarations), `#7` (prize payment, Page 4), `#9` (licence / IP / non-confidentiality, D, FAQ). Section titles ⟦TBC⟧.

🎨 **Design approach**
- **Legal reading layout:** a sticky **table of contents** on the left (desktop), and on mobile a collapsible "Contents" dropdown at the top. Text column about 65–72ch, generous line height, numbered section headings matching the anchors, and a "Back to top" link.
- Put the **Download PDF** button in the header area, with file size and version shown.
- When the page is reached through a deep link (`/rules#9`), highlight the target section heading briefly.

### Page 10b: Privacy Policy `/privacy`

- Full text ⟦TBC: *"to be provided as needed"*⟧, with section anchors (count ⟦TBC⟧).
- 🎨 Same template as Rules (shared component), minus the PDF button unless ACG supplies one ⟦TBC⟧. Include the "Cookie settings" link inline where the cookie section appears.

### Page 10c: Contact `/contact`

| # | Section | Content (C) |
| :-- | :-- | :-- |
| 10c.1 | **General contact** | ⟦TBC: contact email⟧ (mailto link) |
| 10c.2 | **Media enquiries** | ⟦TBC: APO Group press contact⟧ (mailto link) |

🎨 Use a short page with two equal **contact cards** (icon, label, email as a large tappable `mailto:` link, plus a copy-to-clipboard button). No contact form, because none is specified. Add a link to the FAQ ("Have a question? Check the FAQ first") ⟦TBC: helper copy not supplied⟧.

---

### Page 12: Finalists `/finalists` (scheduled)

**Assets (B):** photo of each finalist ⟦TBC⟧.

| # | Section | Content |
| :-- | :-- | :-- |
| 12.0 | **Header** | **Headline:** *"Meet the 10 finalists."* |
| 12.1 | **Finalist cards ×10** | Per card: name, country, challenge, *50-word summary approved by the finalist*, photo (B). All values ⟦TBC⟧ |
| 12.2 | **3 finalists highlight** | From 15 June 2027 ⟦DATE?⟧, the 3 finalists are highlighted |

Pre-publication holding state copy ⟦TBC⟧ (FD: *"show pre-publication holding states"*).

🎨 **Design approach**
- Grid of 10 cards (3-col desktop / 2 tablet / 1 mobile): photo, name, flag-free **country label** (DS-03 warns against using flags as decoration), a **challenge tag with its number** (`#04 Job Creation & Local Economy`, linking back to the challenge anchor), and the 50-word summary. Filter by challenge if useful.
- **Highlight state (from 15 Jun):** move the 3 finalists into a featured row at the top with larger cards and a "Top 3 finalist" text badge. The other 7 remain below. Do not delete or hide them.

### Page 13: Winner `/winner` (scheduled)

**Assets (B):** winner photos ⟦TBC⟧; ceremony video link ⟦TBC⟧ (externally hosted, FD §11).

| # | Section | Content |
| :-- | :-- | :-- |
| 13.0 | **Header** | **Headline:** *"The 2027 winner."* |
| 13.1 | **Winner feature** | Winner name/photo ⟦TBC⟧ |
| 13.2 | **Jury citation** | Citation from the jury chair ⟦TBC⟧ |
| 13.3 | **Ceremony video** | Embedded ceremony replay ⟦TBC: link⟧ |

🎨 **Design approach**
- A celebratory hero: large winner photo, headline, name, entry title/challenge ⟦TBC: whether these are shown⟧.
- **13.2 Citation:** a large typographic quote block with the chair's attribution (and small portrait).
- **13.3 Video:** responsive 16:9 embed using a **click-to-load facade** (poster + play button). This keeps the page light on slow connections and avoids third-party cookies before consent.
- Optional link to `/finalists` to celebrate the others ⟦TBC⟧.

---

## 4. Entrant platform (Submit, account, form, dashboard)

### Page 11: Submit `/submit`: entry gateway

| State | Content |
| :-- | :-- |
| **Open, signed out** | Login or registration (B §5, C §11). Intro copy ⟦TBC⟧ |
| **Open, signed in** | Go to dashboard / continue draft / start new entry ⟦TBC: exact routing⟧ |
| **Arriving with a preselected challenge** | After sign-in or registration, open the form with that challenge selected in Step 4 |
| **Closed** (verbatim, C §11) | *"Submissions for 2027 are now closed. Finalists will be announced on 2 June 2027 ⟦DATE?⟧."* |
| **Before open** | ⟦TBC: no copy, only relevant if the site launches before submissions open⟧ ⚠️ |

🎨 **Design approach:** use a calm, motion-light **split screen** (DS-05: *"Keep registration … calm"*). Desktop: on the left, a short reassurance panel built from **existing copy** (≈10 minutes once your PDF is ready · free · PDF ≤ 20 MB · deadline), and on the right a tabbed card **Create account / Sign in**. Mobile: the form card first, the reassurance collapsed below it. Closed state: a centred message with a big date, plus links to `/dates` and `/faq`.

### 4.1 Auth screens

| Screen | Fields / behaviour (B §6, D Step 1, FD §04) | Copy |
| :-- | :-- | :-- |
| **Create account** (= Step 1: Account) | **Email address** (Email, required; *"Verified by one-time code before continuing"*) · **Password** (required; *"Minimum 10 characters"*) · **Preferred language** (Select: English, Français; required; *"Sets the language of the form and emails"*) · Optional: **Sign in with Google / LinkedIn** (linked to the same entrant account) | Labels verbatim (D). Helper/error texts ⟦TBC⟧ |
| **Verify email** | One-time code sent to the email | ⟦TBC⟧ |
| **Sign in** | Email + password; Google / LinkedIn | ⟦TBC⟧ |
| **Reset password** | Request → secure email link → set new password | ⟦TBC⟧ |

🎨 Use single-column forms with large inputs (≥ 48px tall) and visible labels (no placeholder-only labels). Show password with a show/hide toggle and a live "10+ characters" check. Use a **6-box OTP input** that accepts a paste ⟦TBC: code length⟧, with a resend link and a cooldown. Put the language select directly under the email field, because it changes the whole experience. Place Google/LinkedIn buttons under an "or" divider, in official button styles.

### 4.2 Entry form: 6 steps (D; *"takes about 10 minutes once the entry PDF is ready"*)

**Global form rules:** multi-step; **autosave drafts** (a draft is not an entry); no editing after submit; Submit disabled until all required declarations are ticked; the form closes automatically at the deadline ⟦DATE?⟧ 23:59 GMT.

🎨 **Form shell (applies to all steps)**
- A **progress stepper** at the top: `1 Account · 2 About you · 3 Team · 4 Your entry · 5 Declarations · 6 Review`. Desktop shows all labels. Mobile shows "Step 3 of 6: Team" with a thin progress bar.
- An **autosave indicator** ("Saved · 12:04") near the stepper. Its copy is ⟦TBC⟧.
- A sticky footer with **Back** / **Continue**. Use inline validation on blur, plus an error summary at the top of the step on submit, linked to each field (WCAG).
- Show the deadline reminder in the shell ("Closes ⟦DATE?⟧ 23:59 GMT") ⟦TBC copy⟧.
- Keep it to a single column and keep each step's content short. Do not use multi-column fields on mobile.

#### Step 1: Account
See 4.1 (handled at registration; skipped for signed-in users).

#### Step 2: About you (field labels verbatim, D)

| Field label | Type | Req. | Validation / notes |
| :-- | :-- | :-- | :-- |
| First name | Text | Yes | |
| Last name | Text | Yes | |
| Date of birth | Date | Yes | 18+ on eligibility date ⟦DATE?⟧ (D: 15 Jan 2027; FD: ACG-approved date). **Block** under-18s. Block message ⟦TBC⟧ |
| Country of residence | Select (all countries) | Yes | |
| Nationality | Select (all countries) | Yes | |
| City | Text | Yes | |
| Phone (with country code) | Phone | Yes | International format |
| Organisation (if any) | Text | No | |
| Role or title | Text | No | |
| Which best describes you? | Select: Entrepreneur, Architect or designer, Urban planner, Technologist, Sport business professional, Academic or researcher, Student, Other | Yes | |
| LinkedIn profile | URL | No | |
| How did you hear about the Prize? | Select: APO Group / news media, Social media, University or academic network, World Football Summit, Sport industry network, Colleague or friend, Other | Yes | For channel reporting (GA4 event) |

🎨 Group into 3 visual fieldsets: **Personal** (name, DOB), **Location & contact** (residence, nationality, city, phone), **Professional** (organisation, role, describes you, LinkedIn, how did you hear). Use searchable comboboxes for country lists and a phone input with a country-code picker defaulting to the country of residence. For DOB, use three fields (DD/MM/YYYY) rather than a calendar picker (better on mobile for birthdates). Mark optional fields with "(optional)" rather than marking every required field with an asterisk.

#### Step 3: Team

| Field label | Type | Req. | Notes |
| :-- | :-- | :-- | :-- |
| Are you entering as an individual or a team? | Radio: Individual, Team | Yes | Shows team fields if Team |
| Team name | Text | If team | |
| Team members (up to 4 besides you) | Repeating group: full name, email, country | If team | Max 4 rows |
| Entering on behalf of a company or organisation? | Radio: Yes, No | Yes | If Yes, show next field |
| I am authorised to accept the Official Rules on behalf of this organisation | Checkbox | If Yes above | |

🎨 Show the two radios as **large selectable cards** (Individual / Team, with icons). Team members: each member is a compact card with an **"+ Add member"** button that disables at 4 and shows a counter "2 of 4". Remove buttons are labelled with the member's name for screen readers. Conditional fields reveal smoothly (and instantly with reduced motion).

#### Step 4: Your entry

> *One form submission per challenge. To enter another challenge, the entrant starts a new entry from their dashboard; Steps 1 to 3 are prefilled.*

| Field label | Type | Req. | Validation / notes |
| :-- | :-- | :-- | :-- |
| Challenge | Select: the 10 challenges | Yes | Hide challenges this account has already entered; preselected when arriving from `/challenges` |
| Entry title | Text | Yes | Max 100 characters |
| Summary of your idea | Long text | Yes | Max 150 words; *may be used in finalist announcements* |
| Entry format | Radio: Concept paper (max 10 pages), Pitch deck (max 20 slides) | Yes | |
| Upload your entry | File | Yes | PDF only, max 20 MB; page count checked against format; reject if over; malware scan |
| Language of entry | Select: English, French | Yes | |
| Stage of development | Select: Idea or concept, Research completed, Prototype or pilot, Operating elsewhere | Yes | |
| Has this idea been implemented or piloted anywhere? If so, where? | Long text | No | Max 100 words |
| Supporting link (video, website, demo) | URL | No | |

**Warning shown above the upload field (verbatim, D):**
> Do not upload confidential information or trade secrets. Submissions are not treated as confidential. See section 9 of the Official Rules.

Upload error messages (wrong type, too big, too many pages/slides, malware) ⟦TBC copy⟧.

🎨
- **Challenge:** show it as a list of 10 radio cards (number + title, and the question on expand) rather than a bare dropdown. Entered challenges are hidden, per D.
- **Title / summary:** live counters (`64 / 100 characters`, `112 / 150 words`) that turn into an error state with text, not just red.
- **Format → upload coupling:** the selected format sets the page-limit hint shown on the dropzone ("PDF · max 20 MB · max 10 pages").
- **Upload:** a dropzone (tap to choose on mobile) with states: *empty → uploading (progress %) → scanning → valid* (file name, size, page count, Replace / Remove) or *error* (specific message). Place the **non-confidentiality warning** immediately above it as an amber info callout with a link to `/rules#9`.
- Group the optional fields (pilot, supporting link) under a subtle "Optional details" sub-heading.

#### Step 5: Declarations (each a separate, unticked checkbox; text verbatim, D)

A link to the full Official Rules is displayed **above** the boxes.

| # | Declaration | Required |
| :-- | :-- | :-- |
| 1 | I have read and accept the Official Rules of the Africa Sport Infrastructure Innovation Prize. | Yes |
| 2 | I understand that I keep ownership of my submission, that I grant ACG a limited licence to review, judge and promote it, and that ACG remains free to develop similar ideas and concepts, as set out in section 9. | Yes |
| 3 | I understand my submission is not treated as confidential, and I have not included confidential information or trade secrets. | Yes |
| 4 | This submission is my (or my team's) original work, I have the right to grant the licence, and it does not infringe anyone else's rights. | Yes |
| 5 | I am 18 or over and eligible under section 3 of the Official Rules. | Yes |
| 6 | I have read the Privacy Policy. | Yes |
| 7 | Optional: ACG may contact me about partnership, collaboration, investment or job opportunities. | No |
| 8 | Optional: I would like to receive news about the Prize and future editions. | No |

🎨 Show two clearly separated groups: **Required declarations (6)** and **Optional (2)**. Each checkbox sits in its own bordered row with a full-row click target (≥ 44px). Links (Rules §9, §3, Privacy) open in a **new tab or side sheet** so the draft is not lost. Add a counter "4 of 6 required confirmed". **Never pre-tick, and never offer a "select all"** (each consent is recorded with its own timestamp, which is legal evidence).

#### Step 6: Review and submit

- Read-only summary of all answers with **"Edit"** links per step.
- Button: **Submit my entry** (disabled until all required declarations are ticked).
- Entries cannot be edited after submission. Withdrawal is possible from the dashboard before the deadline ⟦DATE?⟧.

🎨 Use one summary card per step (heading + Edit link, then a key/value list). The uploaded file appears as a file chip (name · size · pages) with a **Preview** link. Right above the button, a final note says that **submitted entries cannot be edited** ⟦TBC: exact copy; the fact itself is from D⟧. The button is large, full-width on mobile, and shows a loading state to prevent double submission.

#### Submission success screen
- Copy ⟦TBC⟧. It should mirror the confirmation email facts: entry reference, challenge, title, submitted time (GMT), Rules version.
- 🎨 A success state with a check icon, the **entry reference displayed prominently** (with a copy button), buttons **Download receipt (PDF)** · **Go to dashboard** · **Enter another challenge**.

### 4.3 Entrant dashboard

| Element | Content (B §6, FD §04) |
| :-- | :-- |
| Entries list | Per entry: **challenge**, **title**, **status** (Submitted · Withdrawn · Finalist · Not selected), **submission time (UTC)** |
| Drafts | In-progress drafts (autosaved) with "Continue" ⟦TBC: draft display not explicitly specified⟧ |
| New entry | Start a new entry for a challenge **not yet entered**; profile and team prefill |
| Downloads | **PDF receipt** + **the version of the Official Rules accepted** |
| Withdraw | Withdraw an entry until the deadline ⟦DATE?⟧; it is removed from judging. Confirmation dialog copy ⟦TBC⟧ |
| Profile | Prefilled profile/team (FD) ⟦TBC: whether editable between entries⟧ |
| Closed state | After the deadline: no new entries, no withdraw ⟦TBC copy⟧ |

🎨 **Design approach**
- Header: "Your entries" ⟦TBC copy⟧ + a deadline chip + a primary **Start a new entry** button (hidden once all 10 are entered or after close).
- **Entry cards** (not a table on mobile): challenge number + name, title, **status badge with text and icon** (Submitted ✓ / Withdrawn ⦸ / Finalist ★ / Not selected; never colour alone), the timestamp "Submitted 14 Mar 2027, 10:42 UTC", and an actions menu (Download receipt, Download Rules, Withdraw).
- **Drafts** come first with a progress hint ("Step 4 of 6") and **Continue**.
- **Withdraw:** a destructive-confirmation dialog that states the consequence (*removed from judging*) and requires an explicit confirm button. Do not use a swipe action.
- A "Challenges you can still enter" strip showing the remaining challenge numbers as chips.

### 4.4 Entrant emails (in the entrant's chosen language; editable in back-office)

| Trigger | Content |
| :-- | :-- |
| Registration | Verification code ⟦TBC copy⟧ |
| Entry submitted (entrant + team members as copy; Rules PDF attached) | **Verbatim from D** (below) |
| Entry withdrawn | Confirmation of withdrawal ⟦TBC copy⟧ |
| 7 days and 24 hours before deadline (users with unsubmitted drafts) | Reminder to submit ⟦TBC copy⟧ |
| Finalist selected | Congratulations and next steps ⟦TBC: *"text by ACG"*⟧ |
| Not selected | Thank-you message ⟦TBC: *"text by ACG"*⟧ |

**Confirmation email (verbatim, D):**

> **Subject:** Your entry to the Africa Sport Infrastructure Innovation Prize is confirmed
>
> Dear [First name],
>
> Thank you for entering the Africa Sport Infrastructure Innovation Prize.
>
> - Entry reference: [ID]
> - Challenge: [Challenge name]
> - Entry title: [Title]
> - Submitted: [date and time, GMT]
> - Official Rules accepted: version [number], [date and time, GMT]
>
> A copy of the Official Rules you accepted is attached. The 10 finalists will be announced on 2 June 2027 ⟦DATE?⟧. All entrants will be notified of the outcome by email.
>
> The Africa Sport Infrastructure Innovation Prize team

🎨 Use a single-column, 600px, table-based HTML email with the Prize logo ⟦TBC⟧ header. Put the entry facts in a bordered key/value block (the "receipt"). Use a plain-text alternative, and no images required to read the content.

---

## 5. Visual direction: which design directive to use

The `desgin/` folder has five candidate directives. They are **visual languages only**. Their "project context" (paid sporting challenges, entry fees, payment, impact ledgers, leaderboards) **does not match** this Prize (⚠️ C5). Ignore those modules.

| Directive | Fit for this site | Where it shines | Risk here |
| :-- | :-- | :-- | :-- |
| 01 Architectural Editorial | ★★★★ | Infrastructure credibility, institutional tone (ACG/FIFA/jury), "district" vision | Can feel cold; no real architectural imagery yet ⟦TBC⟧ |
| 02 Sports Editorial | ★★★ | Energy, conversion, bold headlines | Reads as "sport event" more than "ideas prize for professionals" |
| 03 Contemporary Pan-African | ★★★ | Identity and cultural confidence | Depends on approved identity, local research and commissioned art ⟦TBC⟧. High risk of cliché without them |
| 04 Swiss Athletic Typography | ★★★★★ | Numbered challenges `#1–#10`, criteria weights, timelines, long-form rules, 6-step form; type-led means **light pages for low bandwidth** (B §12) and works before imagery exists | Needs human photography (jury, finalists) so it does not feel sterile |
| 05 Cinematic Sports | ★★ | Launch storytelling | Heavy media conflicts with *"mobile-first … slower connections … keep pages light"* (B §12) |

**Recommendation (decision for the team ⚠️):** use **04 Swiss Athletic Typography** as the governing system. The content is mostly numbers, numbered lists, tables, timelines, legal text and a long form, and very little photography is confirmed. Final colours and type should come from the **Prize logo / visual identity deliverable** ⟦TBC⟧ (FD §03), not the directives' suggested tokens. The directives themselves say not to blend styles unless explicitly requested. If the team wants more institutional weight, 01 is the closest alternative.

### 5.1 Cross-page visual rules (whichever direction is chosen)

- **Mobile-first, low-bandwidth:** type-led layouts, compressed responsive images, no autoplay video by default, click-to-load embeds (B §12, FD §08).
- **One accent colour reserved for "Submit your idea"** and the active state.
- **A numbering system as the brand device:** `01–10` for challenges, `1–5` for steps, `1–6` for form steps, `#1–#14` for Rules. Use one consistent numeral style across all of them.
- **Recurring stat treatment** for the figures that already exist in the copy: `USD 20 billion by 2035`, `25 / 340 days`, `450,000+ journalists · 54 markets`, `30/20/20/15/15 %`, `USD ⟦TBC⟧`. Do not invent new figures.
- **Placeholder styling for ⟦TBC⟧ content** in prototypes: a visible dashed outline and a "TBC" tag, so nobody mistakes it for final content (DS-*: *"Use clearly marked placeholders in prototypes"*).
- **Bilingual resilience:** French runs about 15–25% longer than English. Buttons, nav and tiles need flexible widths. Test nav labels in FR before locking the header ⟦FR copy TBC⟧.
- **Accessibility:** WCAG 2.2 AA, visible focus, ≥ 44px targets, state never shown by colour alone, reduced-motion respected, every modal and accordion keyboard-operable.
- **Lifecycle states designed up front:** pre-jury · open · closed · finalists · top-3 · winner, for the header CTA, countdown, Home hero, Challenges buttons, Submit, Jury, Finalists and Dates.

---

## 6. Open items checklist (everything marked ⟦TBC⟧ / ⟦DATE?⟧ / ⚠️)

**Dates:** revised calendar for go-live, open, jury, chair, close, finalists, top 3, winner; age eligibility date.
**Copy:** grand prize amount; 3-finalist prize; ACG boilerplate; contact email; APO press contact; Rules text + PDF + section titles; Privacy text; cookie banner; How to Enter / Key Dates / Founder headings; Submit intro and pre-open state; auth helper/error texts; upload errors; autosave indicator; success screen; dashboard; withdraw dialog; non-confirmation emails; finalist/winner holding states; button label between close and finalists; all French copy and slugs; all SEO text.
**Assets:** Prize logo (supplier deliverable); ACG/APO logos; hero image/video; 10 challenge icons; Prize page image; jury photos + bios; founder photo; finalist photos + 50-word summaries; winner photos; ceremony video link; social channel URLs; partner website URLs.
**Decisions:** C1–C6 above; challenge preselect URL format; behaviour of the "Enter this challenge" buttons after close and for already-entered challenges; whether FAQ 8.7 is gated before the chair is published; countdown on inner pages; choice of design directive.
