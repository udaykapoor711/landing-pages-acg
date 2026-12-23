# Design evaluations: summary

Six mockups (`mockups/`) evaluated against the client brief (Client Final Demand, Attachments B–D). Each file covers:
- a scorecard
- what to keep and change
- a recommended Next.js UI stack
- verified images from acgafrica.com and Unsplash

**No person photos are used** in any direction (decision, 21 Dec 2026).

| # | Direction | Score / 50 | Strongest at | Biggest risk | File |
| :-- | :-- | :-: | :-- | :-- | :-- |
| 01 | Architectural Editorial | 37 | Institutional credibility, captioned imagery | Depends on large photography ACG doesn't have | [01](01-architectural-editorial.md) |
| 02 | Sports Editorial | 33 | CTA energy and conversion | Built on athlete action photos, which are ruled out | [02](02-sports-editorial.md) |
| 03 | Contemporary Pan-African | 37 | Audience and identity fit; ownable track motif | Terracotta contrast; needs cultural review | [03](03-contemporary-pan-african.md) |
| 04 | Swiss Athletic Typography | 42 | Data-heavy pages, accessibility, lowest bandwidth | Can feel austere | [04](04-swiss-athletic-typography.md) |
| 05 | Cinematic Sports | 27 | Launch-moment drama | Fails low-bandwidth; no footage available | [05](05-cinematic-sports.md) |
| 06 | Recommended "365" | 45* | Hero is the client's own argument; no imagery dependency | Less sport energy; must stay data-true | [06](06-recommended-365.md) |

\* 06 is the author's own proposal, so weigh its score accordingly.

## Common recommendations (all directions)
- **UI stack:**
  - Next.js App Router, **Tailwind CSS v4 + shadcn/ui (Radix)**
  - React Hook Form + Zod
  - next-intl (EN at `/`, FR at `/fr/`)
  - next/font, next/image, lucide-react
  - react-dropzone (UI only; scans stay server-side)
  - react-phone-number-input
  - GA4 via `@next/third-parties`, loaded only after consent
  - **React Aria Components** is the fallback for the DOB and country fields
  - **Avoid** MUI, Chakra, HeroUI and DaisyUI. Their pre-styled looks fight every direction, and they add weight.
- **From acgafrica.com:** only the **ACG logo** is used (request vectors). The site has no venue photography. The **Prize logo** is a separate supplier deliverable ⟦TBC⟧.
- **Stock:** 9 verified free Unsplash photos of real African venues and cities:
  - Mbombela (×2)
  - Teslim Balogun, Lagos
  - Stade Félix Éboué
  - Kigali Arena (×2)
  - DHL Stadium, Cape Town (wide crowd shot)
  - Lagos (×2)
- **Image rules:**
  - All stock photos are proposals for ACG approval.
  - Captions must state they are existing venues, not ACG projects.
  - Self-host the files and credit the photographers.
- **Gaps:** no free North African venue image; no stadium video; 10 challenge icons ⟦TBC⟧.
