# ITS Design System

The visual rules for intacsolution.com. Direction: calm, premium, restrained
U.S. B2B. Based on the owner's approved mockups and briefs (Nov 2026), not on
a comparison with other websites.

Tokens live in `tailwind.config.ts` under `its-*`. Use the names, not raw hex.
Shared building blocks are in `src/components/site/primitives.tsx`.

## Color

The palette is **Steel Navy**, approved Nov 25 2026. It replaced a navy-and-
coral scheme: coral, periwinkle and the green-grey mint are gone, and the
accent is a steel blue. Section backgrounds are cool greys, never warm.

| Token | Value | Role |
|---|---|---|
| `its-navy` | `#13243F` | Headings, primary buttons, the dark block on a page |
| `its-slate-ink` | `#566173` | Body copy (5.3:1 on `its-cool`) |
| `its-slate` | `#8A94A3` | Dividers, icons, large supporting type only (3.1:1) |
| `its-offwhite` | `#F5F6F8` | Quiet surface on inner pages |
| `its-cool` | `#EAEDF2` | Section bands and proof cards |
| white | `#FFFFFF` | Alternating sections, cards |
| `its-line` | `#E2E5EA` | Card and section borders |
| `its-dusty` | `#A5B5C5` | Icon strokes, illustration lines |
| `its-dusty-soft` | `#EDF1F5` | Icon tiles, chips |
| `its-accent` | `#2B5FB4` | The one highlight per section; white text on it is 6.2:1 |
| `its-accent-ink` | `#2B5FB4` | Accent text and numbered eyebrows (6.2:1 on white) |
| `its-accent-soft` | `#E8EFFA` | Highlighted card background |
| `its-mint` | `#8FA3BE` | Decorative rules and dots only, never text |
| `its-mint-ink` | `#3D5578` | Secondary eyebrow text (7.0:1 on off-white) |
| `its-charcoal` | `#1C2430` | One dark section mid-page, dark tiles |
| `its-warm` | `#E5E8ED` | Mid-tone grey bands and tiles |
| `its-soft-slate` | `#A3AEBE` | Lines, icons and secondary text on dark |

The accent carries both roles, so `its-accent` and `its-accent-ink` hold the
same value. They are kept apart because fills and text may diverge later.

Rules:
- Primary buttons are navy. The accent is a highlight, not a surface.
- One accent moment per section: a numbered eyebrow, one emphasised card, or
  a key phrase. Keep it under about 3% of the page.
- No bright blue, no coral, no beige, no loud gradients.
- Text reaches 4.5:1. `its-slate` is below that: dividers, icons and large
  supporting type only, never small body copy.
- No two adjacent `<main > section>` elements share a background. Check with
  `[...document.querySelectorAll('main > section')].map(x => getComputedStyle(x).backgroundColor)`.
- Status colours are not brand colours and stay as they are: green for
  success, amber for warning, red for error.

### Icon tile accents

`src/components/site/accents.ts` holds four tints for small icon tiles,
chips and category marks. All four foregrounds pass 4.5:1 on their own
background. Tiles only, never buttons or large surfaces.

| Role | Background | Foreground | Used for |
|---|---|---|---|
| `dusty` | `#E9EFF5` | `#4F6883` | Technology, engineering, equipment |
| `teal` | `#E3E9EE` | `#3F5E70` | Quality, verification, process |
| `slate` | `#E9ECF5` | `#4E5F88` | Operations, management, logistics |
| `accent` | `#E8EFFA` | `#2555A6` | People, talent, the one highlight |

`accentAt(index)` cycles them for a list.

### Footer

The footer is the one full-width dark surface on every page.

| Element | Value | Contrast |
|---|---|---|
| Surface | `#1A2838` | — |
| Headline and statement | `#FFFFFF` | 14.9:1 |
| Links | `#C6CFDB` | 9.6:1 |
| Column labels, copyright | `#9AA7B8` | 5.6:1 |
| Paragraph | `#A3AEBE` | 6.7:1 |
| Dividers | `rgba(255,255,255,0.12)` | — |

The oversized `INTAC SOLUTION` wordmark is silver, not grey: a vertical
gradient clipped to the glyphs, from `rgba(233,239,246,0.62)` at the top to
transparent before the baseline. No blur. It scales with the viewport and
must never overflow horizontally.

## Typography

- Family: Pretendard (variable, self-hosted in `src/app/fonts`). The Latin
  subset is preloaded; Korean glyphs load only when a page uses them.
- Headings: weight 600, tracking -0.03em to -0.04em, navy.
- Body: 16 to 17px, line height 1.65 to 1.75, `its-slate-ink`.
- Two-tone headlines are the house device: the key phrase in `its-accent`,
  the rest in navy. One per section.

| Use | Size | Line height |
|---|---|---|
| Page H1 | clamp(2.2rem, 4.6vw, 3.6rem) | 1.06 |
| Section title (`.section-title`) | clamp(30px, 5.8vw, 52px) | 1.08 |
| Compact H2 | clamp(1.5rem, 2.4vw, 2rem) | 1.15 |
| Card title | 17 to 19px | 1.25 |
| Body | 16 to 17px | 1.7 |
| Small body | 14.5px | 1.6 |
| Eyebrow | 11 to 12px, uppercase, tracking 0.16em to 0.18em | |

## Spacing and layout

- Container: `.layout-container`, 1280px, 1340px from 1440px wide. Home is
  narrower at 1120px (`.home-page .layout-container`).
- Section padding: `py-12 md:py-16`; `.section-shell` is
  `py-12 md:py-16 lg:py-20`. Compact strips `py-11 md:py-14`.
- Page heroes start at `pt-28 md:pt-36` to clear the floating header.
- Card gaps 12 to 20px; text columns stay under about 620px wide.
- Alternate cool and white sections instead of adding dividers.
- Do not wrap a section in `overflow-hidden`: it disables `position: sticky`
  for everything inside, which is how the sticky photo on The ITS Difference
  was broken once already.

## Shape and depth

- Radius: cards 16 to 24px, large panels 24 to 32px, buttons and chips full.
- Borders do the work: 1px `its-line`. Shadows are rare and soft
  (`0 14px 34px rgba(19,36,63,0.07)`), used on floating illustration cards.

## Components

- Buttons: `navyButtonClassName` (primary), `outlineButtonClassName`
  (secondary), `lightButtonClassName` (on navy). Min height 48px. All have a
  visible focus outline.
- Text link: `ArrowLink`.
- `Eyebrow`: accent label, optional index number and trailing rule.
- `StatementBand`: navy band, one sentence, key phrase in `#9CBDF0`.
- `IconTile`, `SectionTitle`, `PageHero`, `CtaBanner`.
- `ScopeTable` and `ScopeRail` both read `src/content/scope.ts`, so the
  engagement models can never drift between pages. `ScopeRail` draws one
  model as two panels — what ITS manages, what the client directs — with a
  hairline rail through each and the handover marked where they meet.
- Header: floating white pill; `NavDropdown` for Solutions and Resources.
- Cards: white or off-white, 1px border, no heavy shadow, icon in a small
  tinted tile (icon 18 to 24px, stroke 1.4 to 1.6).
- Motion: `Reveal` fade-up once on first view. Everything stops under
  `prefers-reduced-motion`.

### Sections with their own motion

These carry slide, stack, marquee or sticky behaviour the owner approved.
Change their colour and copy, but leave their structure and motion alone:
Home case studies (stacking), Home service gallery, the two logo marquees,
`HoverServicesSlider`, `ServicesMosaic`, `FieldOperationsGallery`,
`AboutCoreStrengths` and `HomeItsDifference` (both sticky photo columns).
(`CapabilityMarquee` was on this list until Nov 2026, when the Industries
rebuild removed it: it repeated the same keywords without adding a fact.)

The ITS Difference is a sticky photo on the left and five cards in ordinary
vertical flow on the right. It is not a stacking section, and the owner's
content plan says it must not become one.

## Imagery and icons

- Icons: lucide-react only, blue-grey strokes. No emoji.
- Photos: real ITS media only. No stock or AI images shown as ITS people,
  equipment or sites.
- Direct Placement, Careers and Insights use original shape-based
  illustrations, not photos of people and not refurbishment imagery.
- Refurbishment photos belong to Managed Operations, Automation and the
  mobile refurbishment case study.
- Section photographs are supporting, not the whole section: a hero image
  tops out around 400px tall, a card's image band around 140px.

## Content rules

- Service labels, in order: Managed Operations; Staffing & Workforce
  Management; Direct Placement; U.S. Market Entry; Automation Solutions.
  "Direct Hire" appears only as a descriptive search term in body copy, and
  as a Paycor department value in `src/lib/paycor/config.ts`.
- No unverified numbers, client names, quotes, jobs, articles or dates.
  Placeholders are labelled "Sample" and kept out of search indexing.
- Service scope: staffing covers warehouse and logistics labor; automation
  means refurbishment-process equipment and AMR robots in the ITS facility,
  never general warehouse automation. NEMO is internal, not a product.
- Industries lists only sectors ITS actually works in. Five today:
  electronics and IT, logistics and supply chain, manufacturing and
  refurbishment, automation and engineering, semiconductor and advanced
  manufacturing.
- Page copy sits in content files (`homeContent.ts`, `src/content/*`) so the
  owner can edit wording without touching layout.

## Awaiting owner approval

Not to be published until the owner confirms the figures:

- Home "Who We Are": 10+ years, 500+ employees, 5 solutions, 5 industries.
  The page still shows a visible placeholder notice.
- Home case card: 730K cumulative repairs, 0.0003% incoming defect rate,
  99.997% good-unit rate. Sourced to the Samsung proposal. The 36+ months
  quality-KPI run is approved.
- Staffing logo cloud: CLIENT ONE / TWO / THREE placeholders still sit
  beside the Samsung and Verizon marks.
- Industries dark band: qualitative lines stand in for figures.
