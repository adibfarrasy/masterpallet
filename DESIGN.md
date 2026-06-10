# Master Pallet — Industrial Packaging Solution — Style Reference
> Signal red on raw steel — industrial heat, hard edges, warehouse-built confidence

**Theme:** light (white canvas, black structure, red authority — **red dominant**)

Master Pallet is rendered as a heavy-industry brand: a stark white field cut by full-bleed
photography, structured in near-black, and driven by a single saturated **signal red** that owns
every action, accent, and emphasis in the system. There is no second color — black and white are
the neutrals, red is the only chroma, and it dominates: red heroes, red CTAs, red section flags,
red hover wipes. Typography is **Archivo**, set heavy and uppercase at display sizes (weight
800–900, tight tracking) for a stamped-on-steel feel, opening to a calm 400 for body. Geometry is
crisp and mechanical — small radii, hard offsets, and an optional red/black **hazard-stripe** motif
borrowed from the warehouse floor. Depth comes from contrast and full-bleed imagery, not from soft
shadows. The result feels engineered, not decorated: confident, legible, built to carry load.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Signal Red | `#bd202e` | `--color-signal-red` | **Primary / dominant.** CTA fills, hero bands, section flags, active nav, hover wipes — the sole color authority |
| Ember | `#e2231a` | `--color-ember` | Brighter red for hover/active states on Signal Red surfaces and interactive emphasis |
| Oxide | `#8c1620` | `--color-oxide` | Deep red for pressed states, red-on-red depth, and the dark stop of red duotone overlays |
| Ink | `#111111` | `--color-ink` | Near-black: primary text, dark structural bands (header underlay, footer), photo overlays |
| Carbon | `#1c1c1c` | `--color-carbon` | Raised dark surface inside Ink sections (cards on black, input fields) |
| Paper | `#ffffff` | `--color-paper` | Primary canvas — the white field most sections sit on, and text on red/black |
| Concrete | `#f4f4f4` | `--color-concrete` | Light grey alternate surface — product grids, quiet section bands |
| Steel | `#5a5a5a` | `--color-steel` | Secondary muted text, captions, supporting copy on white |
| Slate | `#9a9a9a` | `--color-slate` | Tertiary text, disabled states, hairline dividers on white |
| Hairline | `rgba(17,17,17,0.10)` | `--color-hairline` | Low-alpha black for card outlines and dividers on light surfaces |

> **Discipline:** red is the *only* color. Never introduce a green/blue/amber accent — status,
> success, and emphasis are all expressed through red, ink, weight, and white space.

## Tokens — Typography

### Archivo — Sole typeface. A grotesque industrial sans built for high-impact, machine-precise display. Weight 800–900 carries headlines, set UPPERCASE with tight tracking (-0.02em) so the type reads stamped and dense. Weight 600–700 for nav, buttons, eyebrows. Weight 400–500 for body. Eyebrow kickers use wide positive tracking (+0.12em) uppercase — the industrial label voice. The single-family approach keeps the system spare; weight, case, and tracking do all the work. · `--font-archivo`
- **Substitute:** Archivo Expanded, Inter, Helvetica Neue, or Arial
- **Weights:** 400, 500, 600, 700, 800, 900
- **Sizes:** 12, 13, 14, 16, 18, 20, 24, 32, 44, 68, 96
- **Line height:** 0.95–1.6
- **Letter spacing:** -0.02em at 44–96px (display); 0 at 24–32px (subheads); +0.01em at 16–18px (body); +0.12em at 12–14px UPPERCASE (eyebrow / kicker / button label)
- **Role:** Sole typeface. Heavy uppercase headlines, semibold mechanical labels, regular body. Case and weight carry the industrial tone — no second family, no serifs.

### Type Scale

| Role | Size | Line Height | Letter Spacing | Weight | Token |
|------|------|-------------|----------------|--------|-------|
| caption | 12px | 1.5 | +0.12em (upper) | 600 | `--text-caption` |
| eyebrow | 13px | 1.4 | +0.12em (upper) | 700 | `--text-eyebrow` |
| body-sm | 14px | 1.6 | +0.01em | 400 | `--text-body-sm` |
| body | 16px | 1.6 | +0.01em | 400 | `--text-body` |
| subheading | 20px | 1.4 | 0 | 600 | `--text-subheading` |
| heading-sm | 24px | 1.3 | 0 | 700 | `--text-heading-sm` |
| heading | 32px | 1.15 | -0.01em | 800 | `--text-heading` |
| heading-lg | 44px | 1.05 | -0.02em | 800 | `--text-heading-lg` |
| display | 68px | 0.98 | -0.02em | 900 | `--text-display` |
| hero | 96px | 0.95 | -0.02em | 900 | `--text-hero` |

## Tokens — Spacing & Shapes

**Base unit:** 8px

**Density:** comfortable, with heavy structural rhythm (generous section padding, dense type blocks)

### Spacing Scale

| Name | Value | Token |
|------|-------|-------|
| 4 | 4px | `--spacing-4` |
| 8 | 8px | `--spacing-8` |
| 16 | 16px | `--spacing-16` |
| 24 | 24px | `--spacing-24` |
| 32 | 32px | `--spacing-32` |
| 48 | 48px | `--spacing-48` |
| 64 | 64px | `--spacing-64` |
| 96 | 96px | `--spacing-96` |
| 128 | 128px | `--spacing-128` |

### Border Radius

| Element | Value |
|---------|-------|
| buttons | 4px |
| cards | 8px |
| inputs | 4px |
| pills / badges | 999px |
| media (hero, photos) | 0 (full-bleed, hard edge) |

### Layout

- **Page max-width:** 1280px
- **Section padding (block):** 96px desktop / 56px mobile
- **Card padding:** 24px
- **Element gap:** 16px
- **Grid gutter:** 24px

## Components

### Logo Mark
**Role:** Brand identity in header
Master Pallet wordmark/logo. On white (header): full-color `logo.png`. On Ink/red surfaces
(footer, dark bands): white `logo-minimal.png`. Height ~44px header, ~40px footer. No effects.

### Utility Top Bar
**Role:** Thin pre-header strip
Full-width Ink (`#111`) strip, ~12–14px Archivo 600. Left: email. Right: phone numbers with line
icons. The only dark element above the fold — frames the white header beneath it.

### Nav Text Link
**Role:** Header navigation (BERANDA, PRODUK, ARTIKEL, KONTAK)
Archivo 700, 14px, UPPERCASE, tracking +0.04em, color Ink at rest → Signal Red on hover/current.
A 2px Signal Red underline animates in on hover. No background.

### Primary Action Button
**Role:** Filled CTA — "LIHAT SEMUA PRODUK", "HUBUNGI KAMI"
Background Signal Red, text Paper white, Archivo 700, 13px UPPERCASE, tracking +0.08em, padding
14px 28px, radius 4px. Hover → Ember (`#e2231a`) with a 2px upward shift. The dominant interactive
surface — wherever the user should act, it is red.

### Outline Action Button
**Role:** Secondary CTA, used on red or photographic hero backgrounds
Transparent fill, 2px Paper-white border, white text, same type as Primary. On hover the fill
floods white and text inverts to Ink. Pairs beside the Primary button in the hero (red + ghost).

### Display Headline
**Role:** Hero and section headlines
Archivo 900, 68–96px, UPPERCASE, line-height 0.95, tracking -0.02em, color Ink (on white) or Paper
(on red/photo). Lines break short and hard — each line a blunt statement ("SUPPLIER PALET / PLASTIK
& KAYU"). The weight is the signature; never set headlines below 800.

### Eyebrow Kicker
**Role:** Pre-headline label
Archivo 700, 13px, UPPERCASE, tracking +0.12em, color Signal Red (on white) or Paper (on red).
Often preceded by a short 24px Signal Red rule. Sits above the headline as an industrial tag
("INDUSTRIAL PACKAGING SOLUTION", "PRODUK KAMI").

### Body Paragraph
**Role:** Descriptive copy
Archivo 400, 16px, line-height 1.6, tracking +0.01em, color Steel (`#5a5a5a`) on white or
rgba(255,255,255,0.8) on dark. Max measure ~64ch.

### Product Card
**Role:** Category tile (Pallet Kayu, Pallet Plastik Baru, …)
Tall portrait, image aspect ~4:5, full-bleed to the card edge (no inner padding on the photo).
Below or overlaid: a two-digit index ("01") in Signal Red Archivo 800, then the category name in
Ink Archivo 700, 20px. On hover: a Signal Red bar wipes up from the bottom and the image scales
1.05 — the card commits to red on interaction. Radius 8px, 1px Hairline border, hard offset shadow
(no blur) optional.

### Section Header
**Role:** Intro block above each section grid
Left-aligned: eyebrow kicker → display/heading → one-line body, with a Primary or text "Browse All"
action pinned right (desktop). A heading + description + CTA rhythm.

### Hazard Stripe
**Role:** Signature industrial accent / divider
A thin band of 45° Signal Red and Ink diagonal stripes (caution-tape motif), 6–10px tall. Used as a
section divider, under the eyebrow rule, or framing the hero edge. The one piece of "decoration" the
system permits — and it still reads as function, not flourish.

### Trust / Stat Badge
**Role:** Credibility marker in hero
Pill or inline cluster: a metric ("SEJAK 2011", "GoogleReviews 4.7★") in Archivo 700 caption, white
or Ink. A credibility / rating badge. Red star/icon accent.

### Article Card
**Role:** Latest-article tile
Landscape image (16:10), red UPPERCASE date eyebrow, Ink 700 title. Hover lifts and reddens the
date. Three across on desktop.

### Footer
**Role:** Site footer
Ink (`#111`) ground. White `logo-minimal` + tagline, UPPERCASE nav column, two address blocks
(Jakarta Area, Jawa Timur Area), contact lines, a white **Google Maps card**, and a Signal Red
"HUBUNGI KAMI" pill. No copyright bar.

### Floating WhatsApp
**Role:** Persistent contact affordance
Round 56px fixed button, bottom-right, WhatsApp green `#25d366`, white glyph, icon only. The single
permitted non-system color (third-party brand mark) — kept circular and isolated so it never reads
as part of the red system.

## Do's and Don'ts

### Do
- Make Signal Red (`#bd202e`) the only filled action color — every CTA, every emphasis, every hover commit is red
- Set headlines in Archivo 800–900, UPPERCASE, tracking -0.02em — heaviness is the brand voice
- Use full-bleed photography with hard edges; apply a red→Oxide duotone or Ink scrim when text sits over it
- Alternate Paper (white) and Concrete (grey) sections, punctuated by Ink or Signal-Red full-bleed bands for rhythm
- Use the hazard-stripe motif sparingly as a divider or hero frame — one industrial signature, not wallpaper
- Pair a red Primary button with a white-outline Ghost button on hero/dark backgrounds
- Keep radii small (≤8px) and corners crisp — this is steel, not glass

### Don't
- Never introduce a fourth color — no blue links, no green "success", no amber. Status is red, ink, or weight
- Never set a headline below weight 800 or in sentence case at hero scale — it breaks the stamped-steel feel
- Never use soft, diffuse drop shadows for elevation — prefer hard offsets, red borders, or a band of contrast
- Never put light red text on a white background (low contrast) — red is for fills and bold marks, not fine body text
- Never round buttons into full pills (except small badges) — squared 4px corners keep the industrial geometry
- Never let photography float as a small framed thumbnail in the hero — hero imagery is full-bleed or not present
- Never dilute red by using it everywhere at low opacity — it must stay saturated to keep its authority

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | Paper | `#ffffff` | Base canvas — most content sits on white |
| 1 | Concrete | `#f4f4f4` | Alternate light band — product/article grids |
| 2 | Ink | `#111111` | Dark full-bleed band — header underlay, footer, high-drama sections; white text |
| 2 | Carbon | `#1c1c1c` | Raised surface within Ink bands — cards, inputs on black |
| — | Signal Red | `#bd202e` | Brand band — hero, CTA strips, accent sections; white text, dominant presence |

## Elevation

Minimal and mechanical. No soft ambient shadows. Depth is built from: (1) **contrast bands** —
white → grey → ink → red stacked full-bleed; (2) **hard offset shadows** — a solid 6–8px offset in
Ink or Signal Red with zero blur on cards/buttons when lift is needed; (3) **borders** — 1–2px
Hairline or Signal Red outlines. A "card" is an outlined or offset block on the surface, never a
floating panel. Keep it flat, crisp, and load-bearing.

## Imagery

Real photography of pallets, forklifts, and warehouse operations — high-contrast, confident, shot
or cropped tight on the product. Treatments: full-bleed heroes with a **red→Oxide duotone** or an
Ink scrim (60–80%) so white display type stays legible; product cards use clean catalogue photos on
white. No stock-y soft imagery, no rounded thumbnails, no illustration. Optional hazard-stripe or a
thin Signal-Red keyline framing key images. Imagery is dominant and edge-to-edge — it carries the
"built for industry" message; the type rides on top of it.

## Layout

Full-bleed industrial canvas inside a 1280px max content width. **Hero:** full-viewport, red or
red-duotone photographic band — eyebrow + heavy UPPERCASE display headline (max-width ~620px) +
body + dual CTA (red Primary + white Ghost) + a trust badge, with a scroll cue at the base.
**Sections** stack on a 96px vertical rhythm, alternating Paper and Concrete, broken by occasional
Ink or Signal-Red full-bleed bands. The **carousel + "Mengapa Kami"** sit in one row (text left,
slideshow right). **Products** are a 3-up grid of tall portrait cards. **Articles** are a 3-up
landscape grid. **Footer** is an Ink ground with a white map card. Section headers are left-aligned
(eyebrow → heading → "Browse All" right). The hazard stripe and red rules mark transitions.

## Agent Prompt Guide

Quick Color Reference:
- background: #ffffff (Paper) / #f4f4f4 (Concrete) / #111111 (Ink)
- text (primary): #111111 on light, #ffffff on dark/red
- text (muted): #5a5a5a (Steel) / #9a9a9a (Slate)
- border (hairline): rgba(17,17,17,0.10)
- accent / brand: #bd202e (Signal Red) — **dominant, only chroma**
- primary action: #bd202e filled → #e2231a (Ember) hover

Example Component Prompts:

1. **Hero block:** Full-bleed photographic band with a red→Oxide duotone (#bd202e → #8c1620) over a
   warehouse pallet photo, plus a 70% Ink scrim. Eyebrow "INDUSTRIAL PACKAGING SOLUTION" in Archivo
   700, 13px, uppercase, tracking 0.12em, color #ffffff, preceded by a 24px red rule. Display
   headline "SUPPLIER PALET PLASTIK & KAYU" in Archivo 900, 96px, uppercase, line-height 0.95,
   tracking -0.02em, color #ffffff. Body 16px Archivo 400 at 80% white. Primary CTA: bg #bd202e,
   white text, Archivo 700, 13px uppercase, tracking 0.08em, radius 4px, padding 14px 28px; beside
   it a white-outline Ghost button. Trust badge "SEJAK 2011 · 4.7★" bottom-left.

2. **Product card:** Tall portrait (aspect 4:5), full-bleed catalogue photo on white, radius 8px,
   1px hairline border. Index "01" in #bd202e Archivo 800; name "PALLET KAYU" in #111 Archivo 700,
   20px. On hover: red bar wipes up from bottom, image scales 1.05.

3. **Section header:** Left-aligned. Red 24px rule + eyebrow "PRODUK KAMI" (#bd202e, Archivo 700,
   uppercase, 0.12em) → heading "Pilih kategori palet Anda" Archivo 800, 32px, #111 → one-line body
   in #5a5a5a. "LIHAT SEMUA PRODUK" red Primary button pinned right on desktop.

4. **Eyebrow kicker:** Archivo 700, 13px, uppercase, letter-spacing 0.12em, color #bd202e, with a
   24px-wide 2px #bd202e rule to its left and 16px margin-bottom from the headline.

## Similar Brands

- **Caterpillar / CAT** — Black-and-yellow industrial heritage; here the accent is swapped to red, but the same heavy uppercase display type and machine-built tone apply
- **Toyota Material Handling** — Bold red brand authority on white, strong product photography, clean catalogue grids, single-accent discipline
- **Hyster-Yale / Crown Equipment** — Industrial forklift brands: dark structural bands, full-bleed equipment imagery, confident sans display, utilitarian layout

## Quick Start

### CSS Custom Properties

```css
:root {
  /* Colors — red is the only chroma */
  --color-signal-red: #bd202e;
  --color-ember: #e2231a;
  --color-oxide: #8c1620;
  --color-ink: #111111;
  --color-carbon: #1c1c1c;
  --color-paper: #ffffff;
  --color-concrete: #f4f4f4;
  --color-steel: #5a5a5a;
  --color-slate: #9a9a9a;
  --color-hairline: rgba(17, 17, 17, 0.1);

  /* Typography — Font Family */
  --font-archivo: 'Archivo', 'Archivo Expanded', 'Helvetica Neue', Arial, sans-serif;

  /* Typography — Scale */
  --text-caption: 12px;     --leading-caption: 1.5;     --tracking-caption: 0.12em;
  --text-eyebrow: 13px;     --leading-eyebrow: 1.4;     --tracking-eyebrow: 0.12em;
  --text-body-sm: 14px;     --leading-body-sm: 1.6;     --tracking-body-sm: 0.01em;
  --text-body: 16px;        --leading-body: 1.6;        --tracking-body: 0.01em;
  --text-subheading: 20px;  --leading-subheading: 1.4;  --tracking-subheading: 0;
  --text-heading-sm: 24px;  --leading-heading-sm: 1.3;  --tracking-heading-sm: 0;
  --text-heading: 32px;     --leading-heading: 1.15;    --tracking-heading: -0.01em;
  --text-heading-lg: 44px;  --leading-heading-lg: 1.05; --tracking-heading-lg: -0.02em;
  --text-display: 68px;     --leading-display: 0.98;    --tracking-display: -0.02em;
  --text-hero: 96px;        --leading-hero: 0.95;       --tracking-hero: -0.02em;

  /* Typography — Weights */
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extrabold: 800;
  --font-weight-black: 900;

  /* Spacing (8px base) */
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-16: 16px;
  --spacing-24: 24px;
  --spacing-32: 32px;
  --spacing-48: 48px;
  --spacing-64: 64px;
  --spacing-96: 96px;
  --spacing-128: 128px;

  /* Layout */
  --page-max-width: 1280px;
  --section-pad: 96px;
  --card-padding: 24px;
  --element-gap: 16px;
  --grid-gutter: 24px;

  /* Border Radius */
  --radius-button: 4px;
  --radius-card: 8px;
  --radius-input: 4px;
  --radius-pill: 999px;

  /* Signature gradient + motif */
  --duotone-red: linear-gradient(180deg, #bd202e 0%, #8c1620 100%);
  --hazard-stripe: repeating-linear-gradient(45deg, #bd202e 0 12px, #111111 12px 24px);
}
```

### Tailwind v4

```css
@theme {
  /* Colors */
  --color-signal-red: #bd202e;
  --color-ember: #e2231a;
  --color-oxide: #8c1620;
  --color-ink: #111111;
  --color-carbon: #1c1c1c;
  --color-paper: #ffffff;
  --color-concrete: #f4f4f4;
  --color-steel: #5a5a5a;
  --color-slate: #9a9a9a;

  /* Typography */
  --font-archivo: 'Archivo', 'Archivo Expanded', 'Helvetica Neue', Arial, sans-serif;

  /* Typography — Scale */
  --text-caption: 12px;
  --text-eyebrow: 13px;
  --text-body-sm: 14px;
  --text-body: 16px;
  --text-subheading: 20px;
  --text-heading-sm: 24px;
  --text-heading: 32px;
  --text-heading-lg: 44px;
  --text-display: 68px;
  --text-hero: 96px;

  /* Spacing */
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-16: 16px;
  --spacing-24: 24px;
  --spacing-32: 32px;
  --spacing-48: 48px;
  --spacing-64: 64px;
  --spacing-96: 96px;
  --spacing-128: 128px;

  /* Border Radius */
  --radius-button: 4px;
  --radius-card: 8px;
}
```
