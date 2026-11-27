---
name: "Equator Editorial — sanchitalekh.in"
description: "Chromatic four-band editorial design system for Sanchit Alekh's personal site, translating The Equator Company's Studio Cronica visual language with DM Sans (400/500), warm Deep Earth ink, rising double-hemisphere interactive cards, generative halftone matrices, and Sanchit's geometric Devanagari 'सं' monogram."
---

# Design System Specification — `sanchitalekh.in` (Equator Theme)

## Overview

`sanchitalekh.in` is an **editorial personal monograph** for **Sanchit Alekh** — Customer Engineer (AI/ML) at Google Cloud in Munich, former Cloud Solution Architect at Microsoft, distributed systems & AI trading engineer, published researcher, and trained Hindustani classical vocalist (*Cloud · AI · Music · Mountains*).

The design adapts **The Equator Company** (`equatorcompany.com`, designed by Studio Cronica) with disciplined chromatic restraint and architectural warmth:

- **Brand Personality**: Architectural, grounded, lucid, quietly confident, culturally rooted. Guided by Leonardo da Vinci's *"Simplicity is the ultimate sophistication"* (from Sanchit's CV) and Rumi's expansive field.
- **Visual Style**: Chromatic Swiss-editorial flat modernism. Rather than sterile dark-mode developer templates, neon gradients, frosted glass, or shadowed cards, every page unfolds as a sequence of **four tactile full-bleed color bands** (*Coral, Oat, Lime, Deep Earth*), unified by **one warm grotesque typeface in two weights only (`400` and `500`)**, **zero box-shadows**, **zero card borders**, and **three signature graphic motifs**:
  1. **Architectural "सं" (*Saṁ*) Monogram**: Sanchit's existing geometric Devanagari mark rendered as crisp inline SVG (`fill="currentColor"`) — Deep Earth on Coral in the splash intro, compact mark + wordmark in the sticky header, and monumental Lime on Deep Earth in the footer.
  2. **Rising Semicircle & Double-Hemisphere Cards**: Interactive cards reveal a rising `120×60px` (`60×30px` mobile) semicircular `+` half-pill (`border-radius: 60px 60px 0 0`) that opens into a full tonal flood (Coral or Lime) with two stacked translucent half-domes in the bottom-right corner.
  3. **Algorithmic Dot-and-Line Halftone Matrix**: Generative geometric dot/slash/bar matrix graphics (`mix-blend-mode: screen` in crisp white on Coral hero; `mix-blend-mode: multiply` in warm Coral over Oat CTA; faint ghost halftone portrait silhouette on the Coral Chapters stage).

---

## Colors

Pure `#000000` black is **strictly forbidden** in UI typography, icons, underlines, and dark bands. All primary ink and dark anchors use **Deep Earth (`#3E2002`)** — a roasted espresso-umber that bonds warm Coral (`#FF9D69`), creamy Oat (`#FCF8F0`), and luminous Lime (`#C8FDAB`) into a cohesive print-ink palette.

### Exact Equator Token Matrix

| Semantic Role | CSS Variable | Exact Value | Usage & Contrast |
| :--- | :--- | :--- | :--- |
| **Coral** | `--color-coral` | `#FF9D69` | Splash, Hero, Chapters interactive stage, expanded Capability card fill, Capability hover half-pill, mobile fixed header & nav drawer (`#3E2002` ink = **6.95:1** AA/AAA-large) |
| **Oat** | `--color-oat` | `#FCF8F0` | Story manifesto, Capabilities band, Featured Work/Speaking band, Music/Beyond band, CTA multiply overlay & default buttons, Team/Chapter link pill, dark-photo headlines, Footer wordmark (`#3E2002` ink = **13.7:1** AAA) |
| **Lime** | `--color-lime` | `#C8FDAB` | 5-slide sticky Pillars deck, expanded Work/Speaking card fill, Work hover half-pill, Chapter role pill badge, Link pill hover state, monumental Footer `सं` emblem (`#3E2002` ink = **12.6:1** AAA) |
| **Deep Earth** | `--color-earth` | `#3E2002` | Sole primary ink across all bright bands, hero & pill circle dots, active CTA hover fill, dark footer/subfooter canvas (`#FCF8F0` ink = **13.7:1**; `#C8FDAB` = **12.6:1**) |
| **Earth Light (Muted)** | `--color-earth-light` | `#3E2002B3` (`rgba(62,32,2,0.70)`) | Section intro subtitles, secondary metadata, essay dates/reading time, muted prose annotations (**~5.6:1** blended on Oat `#FCF8F0`, solid equiv `#755D44`) |
| **Pure White** | `--color-white` | `#FFFFFF` | Closed Capability/Experience cards on Oat `#FCF8F0` (pure tonal separation — zero borders, zero shadows), pure white geometric pillar icons on Lime `#C8FDAB`, CTA base layer beneath multiply Oat |
| **Coral Double-Dome** | `--color-coral-dome` | `#FEB891` | Stacked double-hemisphere motif revealed bottom-right inside expanded Coral cards |
| **Lime Double-Dome** | `--color-lime-dome` | `#C1F2A3` | Stacked double-hemisphere motif revealed bottom-right inside expanded Lime cards |
| **Footer Secondary** | `--color-footer-muted` | `#9D8C79` | Warm stone-taupe bio copy, location, email, social links, copyright on `#3E2002` Earth (**4.65:1** AA) |
| **Footer Tertiary** | `--color-footer-legal` | `#6D543C` | Quiet umber-brown colophon, RSS/archive links, credits on `#3E2002` Earth |
| **Photo Top Scrim** | `--scrim-photo-top` | `linear-gradient(#000000B3, #0000 46.78%)` | Soft top-half gradient strictly behind `#FCF8F0` Oat titles laid over photography |

```yaml
colors:
  coral: "#FF9D69"
  on-coral: "#3E2002"
  coral-dome: "#FEB891"
  oat: "#FCF8F0"
  on-oat: "#3E2002"
  lime: "#C8FDAB"
  on-lime: "#3E2002"
  lime-dome: "#C1F2A3"
  earth: "#3E2002"
  on-earth: "#FCF8F0"
  earth-muted: "#755D44"
  surface-card: "#FFFFFF"
  on-surface-card: "#3E2002"
  footer-muted: "#9D8C79"
  footer-legal: "#6D543C"
  primary: "#3E2002"
  on-primary: "#FCF8F0"
  surface: "#FCF8F0"
  on-surface: "#3E2002"
```

### Chromatic Band Cadence Rule

Never stack two identical saturated bands back-to-back. Always alternate **Warm Saturated (`#FF9D69`) → Neutral Paper (`#FCF8F0`) → Cool Saturated (`#C8FDAB`) → Neutral Paper (`#FCF8F0`) → Warm Saturated (`#FF9D69`) → Quiet Breathing Canvas (`#FCF8F0`) → Grounding Dark Anchor (`#3E2002`)**.

---

## Typography

### Font Family & Google Fonts Substitution

The Equator Company uses Klim Type Foundry's commercial **National 2** strictly in weights `400` and `500`. Because National 2 is commercially licensed and unavailable on Google Fonts, `sanchitalekh.in` substitutes **`DM Sans`** (`opsz,wght@9..40,400..500`, strictly weights **`400` Regular** and **`500` Medium** ONLY — zero `600`, zero `700`, zero `900`, zero `300`, zero serif secondary font, plus `JetBrains Mono` `400` reserved exclusively for fenced `<pre><code>` blocks inside technical blog essays).

Google Fonts embed:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..500;1,9..40,400..500&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
```

### Typographic Discipline

- **Sentence-Case Editorial Everywhere**: ZERO `text-transform: uppercase` labels, eyebrow chips, or shouting headers. Hierarchy comes exclusively from **dramatic scale jumps** (`96px → 72px → 60px → 36px → 24px → 21px → 18px → 16px`), **ultra-tight negative tracking** (`-0.02em` to `-0.04em`), **tight display leading** (`0.98–1.1`), **`text-wrap: balance`** on every multi-line headline, and the subtle **`400` vs `500` weight distinction**.
- **Anti-aliasing**: `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;`.
- **Numbers**: `font-variant-numeric: tabular-nums` on slide counters (`1/5`), resume dates, citation counts, and reading times.

### Complete Computed Type Scale (Desktop `>768px` → Mobile `<=768px`)

| Token Class | Desktop Size | Mobile Size | Weight | Line Height | Letter Spacing | Editorial Role |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `.t-h1` | `96px` (`6rem`) | `52px` (`3.25rem`) | `500` | `0.98` | `-0.03em` | Hero H1, Lime Pillars H2s, subpage hero H1s, mobile CTA H2 |
| `.t-h2` | `72px` (`4.5rem`) | `36px` (`2.25rem`) | `400` | `1.10` | `-0.04em` | Story manifesto paragraphs (`500` on closing signature phrase), mobile drawer nav |
| `.t-h2-med` | `72px` (`4.5rem`) | `36px` (`2.25rem`) | `500` | `1.10` | `-0.04em` | Major band headings (Capabilities, Featured Work, Chapters, Beyond Engineering, Desktop CTA) |
| `.t-h3` | `60px` (`3.75rem`) | `32px` (`2rem`) | `400` | `1.00` | `-0.03em` | Right-aligned interactive Chapters roster (`opacity: 0.4` → `1.0`), Essay Detail H1 (`48px` → `32px` option for long titles) |
| `.t-h4` | `36px` (`2.25rem`) | `24px` (`1.5rem`) | `500` | `1.10` | `-0.02em` | Splash wordmark (scales to `~24px` in sticky header), Capability card titles (`30px` at `769–1180px`), Work carousel slide titles, Footer stacked wordmark |
| `.t-body-l` | `24px` (`1.5rem`) | `21px` (`1.3125rem`) | `400` | `1.20` | `-0.03em` | Hero subtitle (paired with `20px` Earth dot), section intro subtitles (`#3E2002B3`), marquee eyebrow, essay lead paragraph |
| `.t-body-m` | `21px` (`1.3125rem`) | `16px` (`1rem`) | `400` | `1.25` *(1.55 in long-form essay prose)* | `-0.02em` | Pillars 2-col body, expanded Capability & Work copy, Footer bio (`21px` preserved on mobile footer), long-form blog prose |
| `.t-body-s` | `18px` (`1.125rem`) | `18px` (`1.125rem`) | `400` (`500` primary CTA) | `1.18` | `-0.02em` | Desktop nav links, Splash *Scroll to explore*, Pillars `1/5` counter, primary ticket CTA (`500`), Footer contact list & copyright |
| `.t-caption` | `16px` (`1rem`) | `16px` (`1rem`) | `400` | `1.15` | `-0.03em` | Chapter Lime role pill, Oat→Lime external link pill, secondary ticket CTA, metadata tags |
| `.t-credits` | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `400` | `1.00` | `0em` | Footer tertiary colophon, RSS link, legal credits |

```yaml
typography:
  headline-1:
    fontFamily: "DM Sans"
    fontSize: 96px
    fontWeight: 500
    lineHeight: 94px
    letterSpacing: -2.88px
  headline-1-mobile:
    fontFamily: "DM Sans"
    fontSize: 52px
    fontWeight: 500
    lineHeight: 51px
    letterSpacing: -1.56px
  headline-2:
    fontFamily: "DM Sans"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 79px
    letterSpacing: -2.88px
  headline-2-mobile:
    fontFamily: "DM Sans"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -1.44px
  headline-2-medium:
    fontFamily: "DM Sans"
    fontSize: 72px
    fontWeight: 500
    lineHeight: 79px
    letterSpacing: -2.88px
  headline-2-medium-mobile:
    fontFamily: "DM Sans"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: -1.44px
  headline-3:
    fontFamily: "DM Sans"
    fontSize: 60px
    fontWeight: 400
    lineHeight: 60px
    letterSpacing: -1.8px
  headline-3-mobile:
    fontFamily: "DM Sans"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: -0.96px
  headline-4:
    fontFamily: "DM Sans"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: -0.72px
  headline-4-mobile:
    fontFamily: "DM Sans"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: -0.48px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 29px
    letterSpacing: -0.72px
  body-lg-mobile:
    fontFamily: "DM Sans"
    fontSize: 21px
    fontWeight: 400
    lineHeight: 25px
    letterSpacing: -0.63px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 21px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: -0.42px
  body-md-mobile:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: -0.32px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: -0.36px
  caption:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: -0.48px
  credits:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0px
```

---

## Layout & Spacing

### Responsive Page Gutter & Breakpoints

- `--margin-page`:
  - **`50px`** on desktop (`> 1180px`) — `1340px` live content span inside a `1440px` viewport.
  - **`30px`** on tablet (`<= 1180px`).
  - **`20px`** on mobile (`<= 768px`).
- **Key Breakpoints**:
  - `1366px`: Footer grid reflows from 2-column to 3-column proportion.
  - `1180px`: `--margin-page` steps to `30px`; manifesto indent reduces from `160px` → `80px`; Capability card title `36px` → `30px`.
  - `1024px`: Story indent collapses to `0`; Footer stacks vertically (info top, emblem + wordmark bottom).
  - `920px`: Lime Pillars 2-column body collapses to 1 column.
  - `768px`: Mobile type scale activates; sticky transparent header becomes fixed `68px` solid `#FF9D69` Coral bar with hamburger drawer; card semicircle `+` half-pills remain permanently visible (`60×30px`); Work carousel cards switch from landscape `66/50` to portrait `31/38` (`310px` wide).
  - `620px`: Capabilities 2-column card grid collapses to 1 column.
- **Full-Bleed Band Philosophy**: Every band spans `100vw` edge-to-edge with `padding-inline: var(--margin-page)`. Exceptions:
  - **Story Manifesto**: centered column `max-width: 1100px`, alternating flush-left and `margin-left: 160px` indented paragraphs.
  - **Essay Detail Prose (`/blog/[slug]/`)**: comfortable editorial reading measure `max-width: 740px` anchored inside a 12-column grid alongside sticky Table of Contents / metadata rail on desktop.

```yaml
spacing:
  page-desktop: 50px
  page-tablet: 30px
  page-mobile: 20px
  gutter-sm: 8px
  gutter-md: 20px
  gutter-lg: 40px
  gutter-xl: 60px
  header-height: 68px
  story-indent: 160px
  section-y-desktop: 150px
  section-y-mobile: 75px
  section-y-generous: 250px
```

---

## Elevation & Depth

**Zero box-shadows (`box-shadow: none`) and zero card borders (`border: none`) across the entire design system.** Do not add drop shadows, ambient glows, frosted glass `backdrop-blur`, gradient outlines, or hover elevation lifts.

Depth and separation are created strictly through **clean tonal surface stepping**:
- Pure `#FFFFFF` cards resting flat against warm `#FCF8F0` Oat.
- Expanded cards flooding completely into `#FF9D69` Coral (with `#FEB891` double-dome geometry) or `#C8FDAB` Lime (with `#C1F2A3` double-dome geometry).
- Full-bleed documentary photography topped with a gentle `linear-gradient(#000000B3, #0000 46.78%)` scrim only behind `#FCF8F0` Oat headlines.
- Full-bleed color band transitions creating unmistakable macro-rhythm without divider rules (hairlines `1px solid rgba(62,32,2,0.14)` are used sparingly only inside structured tabular rows on `/resume/` and `/publications/`).

---

## Shapes

Four intentional geometric radii define the tactile character of the site:

- **`0px` (Razor-Sharp Editorial Tickets)**: Primary and secondary CTA buttons (`height: 40px`, crisp rectangular corners — never pill-shaped!).
- **`5px` (Architectural Cards & Badges)**: All Capability cards, Work/Speaking carousel slides, Portrait frames, Essay cards, and corner pills (Lime role pill, Oat→Lime link pill).
- **`60px 60px 0 0` (`30px 30px 0 0` mobile)**: Signature rising semicircle `+` half-pills (`120×60px` desktop, `60×30px` mobile) that stack vertically into the **double-hemisphere** brand motif (`#FEB891` on Coral / `#C1F2A3` on Lime) when a card expands.
- **`9999px` (`50%` Solid Earth Dots)**: `20px` Earth circle bullet leading the Hero subtitle; `14px` Earth circle dot inside Lime status/role badges.

```yaml
rounded:
  ticket: 0px
  card: 5px
  half-pill-mobile: 30px
  half-pill: 60px
  dot: 9999px
```

---

## Motion & Micro-interaction

Motion is crisp, editorial, and strictly functional. Every animation respects `@media (prefers-reduced-motion: reduce)` by snapping directly to final opacity/state. Only `transform`, `opacity`, `background-color`, and `color` animate freely (plus the intentional `width` reveal on the sharp ticket CTA button).

1. **Splash-to-Header Wordmark Morph (Homepage Desktop)**: At `y = 0`, the `सं` mark + *"Sanchit Alekh"* sits at `50svh` left while the oversized Deep Earth `सं` emblem anchors center screen and *"Scroll to explore"* sits bottom-center. Scrolling past the splash settles the wordmark cleanly into the `68px` transparent sticky header (`scale(0.6666)` → `~24px` visual size).
2. **Header Navigation Underline Wipe**: `0.06em` Deep Earth underline scales horizontally from left (`transform-origin: 0 100%; transform: scaleX(0) → scaleX(1)`) over `120ms ease-out` on hover and holds steady for the active route/section.
3. **Story Word-by-Word Scroll Reveal**: Manifesto paragraphs softly illuminate (`opacity: 0.18 → 1`, `250ms ease-in-out`) as the reader scrolls through `#story` (defaults to `opacity: 1` when reduced-motion is enabled or JS disabled).
4. **Rising Semicircle & Double-Hemisphere Card Expansion**:
   - Closed Capability (`#FFFFFF`) or Work (`photo`) card: hovering on desktop slides the `120×60px` semicircle `+` tab up from `translateY(100%) → translateY(0)` in `120ms ease-out` (`#FF9D69` Coral on Capabilities; `#C8FDAB` Lime on Work). Always visible at `60×30px` on `<=768px` mobile.
   - Clicking expands the card, floods background to `#FF9D69` or `#C8FDAB`, reveals `textBodyM` copy (`padding-right: 170px` on desktop to clear the bottom-right graphic), rotates `+` → `×` (or slides in the **two stacked half-domes** `#FEB891` / `#C1F2A3` at bottom-right).
5. **Width-Expanding Sharp Ticket CTA Buttons**:
   - `40px` tall, `0px` radius, `#FCF8F0` Oat fill, `#3E2002` Earth ink.
   - On desktop hover: inverts to `#3E2002` Earth fill with `#FCF8F0` Oat ink and **expands `+25px` wider** over `120ms ease-out`, smoothly uncovering a crisp `→` arrow SVG positioned at the right edge.
   - On mobile (`<=768px`): primary ticket CTA renders solid `#3E2002` Earth with `#FCF8F0` Oat text by default.
6. **Centerline Interactive Chapters Stage (Coral Band)**:
   - Right-aligned `60px` chapter titles (`opacity: 0.4` inactive → `1.0` active) update the centered `450px` (`3:4`) portrait/media card + left-half giant pale halftone silhouette automatically on scroll (centerline `IntersectionObserver`) or click/hover.
   - Bottom-left `#C8FDAB` Lime role pill (`● Customer Engineer, AI/ML`) + bottom-right `#FCF8F0` Oat link pill (`LinkedIn ↗` / `Explore ↗`) that widens `+24px` and shifts to `#C8FDAB` Lime on hover.

```yaml
motion:
  micro-hover:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  word-reveal:
    duration: 250ms
    delay: 0ms
    timingFunction: ease-in-out
  card-expand:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  stage-crossfade:
    duration: 280ms
    delay: 0ms
    timingFunction: ease-out
```

---

## Signature Graphic Systems: `सं` Monogram & Algorithmic Halftone

### 1. Geometric Devanagari `सं` (*Saṁ*) Monogram
- Derived faithfully from `public/images/logo-black.png` as a pure geometric inline SVG (`fill="currentColor"`): thick flat *shirorekha* top bar, crisp circular *bindu* perched above the right vertical stem, architectural rounded-corner stem curves.
- **Splash Intro**: Centered monumental `220px–280px` Deep Earth `#3E2002` on `#FF9D69` Coral.
- **Sticky Masthead**: Compact `24px` Deep Earth `#3E2002` mark paired beside `Sanchit Alekh` (`DM Sans 500`).
- **Monumental Footer**: Giant `280px–345px` Luminous Lime `#C8FDAB` on Deep Earth `#3E2002` opposite the stacked `#FCF8F0` Oat wordmark (`Sanchit / Alekh`).
- **Favicon (`favicon.svg`)**: `#3E2002` `सं` centered on a `#FF9D69` Coral square (or adaptive dark-mode Lime on Earth).

### 2. Algorithmic Dot-and-Line Halftone Matrix
Equator's visual soul comes from its generative white/coral pixel-geometric primitives (circular dots, `45°` diagonal slashes, horizontal dashes) rendered cleanly via deterministic inline SVG or lightweight `<canvas>` (zero external video/WASM dependencies!):
- **Coral Hero Right Composition**: A rising flock/mountain-ridge/neural-constellation halftone matrix in crisp `#FFFFFF` (`mix-blend-mode: screen` / `opacity: 0.92`) floating across the right half of the `#FF9D69` Coral hero, subtly breathing with gentle pointer parallax or calm sine-wave dot pulse (`prefers-reduced-motion` static fallback).
- **Coral Chapters Stage Left Ghost**: A monumental low-contrast pale-cream dot-matrix silhouette (`opacity: 0.24`, left 50% of viewport anchored bottom-left) framing the centered sharp `3:4` editorial portrait of Sanchit (`portrait-editorial.png`).
- **Oat Breathing CTA Backdrop**: A floating generative `#FF9D69` Coral halftone cloud/Alpine ridge behind the centered `72px` CTA headline on `#FCF8F0` Oat (`mix-blend-mode: multiply`), keeping contrast crisp while echoing Equator's iconic cloud CTA.

---

## Photography & Nano Banana Editorial Image Pack

All editorial photography is unified in warm European monograph film lighting (`Oat #F6EFE3`, `Coral-Amber`, `Muted Sage`, `Deep Earth #3E2002`) stored in `public/images/generated/`:

| File | Aspect | Role & Placement | Likeness / Swap-In Rule |
| :--- | :--- | :--- | :--- |
| `portrait-editorial.png` | `3:4` | Primary portrait on Homepage Coral Chapters Stage & `/resume/` header. Warm sunlit Oat `#F6EFE3` studio sweep with mid-chest extension. | **Pixel-exact unaltered original face from `profile.jpg`** verified by `face-nitpicker`. Automatic build override if Sanchit later adds `public/images/portrait-featured.jpg` (for `NIC_6608.jpg`). |
| `music-stage-editorial.png` | `16:9` | Full-bleed / framed centerpiece for **Beyond Engineering — Hindustani Classical Music** band (*Theater Aachen — Indischer Abend*). | **Pixel-exact unaltered original foreground (face, kurta, mic) from `dig2.jpg`** composited onto seamless velvety Deep Earth `#3E2002` / roasted-amber backdrop (clone seams removed). |
| `work-graph-rag.png` | `4:3` | Featured Work & Speaking carousel slide 1 (*Google Cloud Summit DACH 2026 — Production Graph RAG with Spanner Graph*). Travertine stone, brass latticework & amber glass nodes. | Pure editorial still life, zero text. |
| `work-agentic-ai.png` | `4:3` | Featured Work carousel slide 2 (*SWE in the Age of AI & Managed ADK/A2UI Agents*). Interlocking Oat ceramic, Coral clay & Lime glass refraction. | Pure editorial still life, zero text. |
| `work-research-ontology.png` | `4:3` | Featured Work / Publications visual (*Semantic Web Ontologies, Privacy & Computational Musicology*). Sculpted walnut wood, cotton-rag paper, brass dividers & tuning fork. | Pure editorial still life, zero text. |
| `work-mountains-dach.png` | `4:3` | Featured Work / Munich DACH & *Cloud · AI · Music · Mountains* visual (*3 Minutes of AI IRL — Munich*). Bavarian Alpine peaks in warm alpenglow above morning mist. | Pure editorial landscape, zero text. |

---

## Complete Route-by-Route Band Cadence

All 5 routes share the **exact same global header shell** (`सं Sanchit Alekh` left; `Story`, `Work`, `Resume`, `Publications`, `Writing` + Mail & LinkedIn SVG icons right; mobile fixed `68px` `#FF9D69` Coral bar + full-screen Coral drawer) and **exact same monumental Deep Earth `#3E2002` footer** (giant `#C8FDAB` Lime `सं` + stacked `#FCF8F0` Oat wordmark + `#9D8C79` bio & public links + `#6D543C` colophon).

### 1. Homepage (`/`) — Full Equator Chromatic Monograph
1. **Splash + Hero (`#FF9D69` Coral)**:
   - Splash fold (`min-height: 92svh` / smooth scroll into Hero): Centered monumental Deep Earth `सं` emblem + left-anchored `Sanchit Alekh` + bottom *"Scroll to explore"*.
   - Hero fold (`min-height: 92svh`): 3-row editorial grid (`120px 1fr 120px`), `96px` H1 *"Building intelligent systems made to endure"* (left 60%), generative white halftone constellation (`screen` blend, right 50%), bottom-left `20px` Earth dot + `24px` subtitle *"Customer Engineer, AI/ML at Google Cloud in Munich — uniting enterprise AI architecture, open research, and classical craft."*
2. **Story Manifesto (`#FCF8F0` Oat)**:
   - Centered `max-width: 1100px`, `72px` alternating-indent paragraphs tracing IIIT Allahabad → RWTH Aachen → AUDI AG → Data Reply → Rubinstein & Schmiedel → Microsoft → Google Cloud, with an indented monochrome milestone strip (`Google · Microsoft · AUDI AG · RWTH Aachen · IIIT Allahabad`, `mix-blend-mode: multiply`), closing in `500`-weight signature *"Simplicity is the ultimate sophistication."*
3. **Five Pillars Sticky Deck (`#C8FDAB` Lime)**:
   - 12-col grid with sticky `1/5`–`5/5` counter bottom-left, crisp pure `#FFFFFF` geometric SVG emblems (cols 1–3), `96px` headline (cols 4–12), and 2-column `21px` body (cols 4–11):
     1. *Enterprise AI, built to endure*
     2. *Graph RAG & trustworthy agents*
     3. *Research rigor meets production*
     4. *Open knowledge & community*
     5. *Cloud, AI, music & mountains*
4. **Capabilities & Focus Areas (`#FCF8F0` Oat)**:
   - `72px` heading *"Where architecture meets impact"* + `#3E2002B3` `24px` subtitle.
   - 2-column grid (`gap: 20px`) of 8 `#FFFFFF` `5px`-radius cards (Generative AI & Agentic Systems, Production Graph RAG & Spanner, Cloud Architecture on GCP & Azure, LLM Evaluation & Monitoring, Semantic Web & Knowledge Graphs, High-Frequency & Distributed Systems, Technical Advisory & Workshops, Computational Musicology) with rising `#FF9D69` Coral semicircle `+` half-pills expanding into full Coral with `#FEB891` double half-domes.
5. **Featured Work, Speaking & Open Source Carousel (`#FCF8F0` Oat)**:
   - `72px` heading *"Talks, open source & research"* + bare `← →` arrows (`30×30px`, disabled `opacity: 0.2`).
   - Overflow-visible horizontal track of `66/50` landscape cards (`work-graph-rag.png`, `work-agentic-ai.png`, `work-mountains-dach.png`, `work-research-ontology.png`, plus additional project cards) with top scrim + `#FCF8F0` Oat titles; rising `#C8FDAB` Lime `+` half-pills expand each card into full `#C8FDAB` Lime detail view with `#3E2002` Earth narrative, verified GitHub/event link, and `#C1F2A3` double half-domes.
   - Followed by subtle monochrome continuous marquee (*"Organizations, venues & publications"*): Google Cloud, Microsoft, AUDI AG, RWTH Aachen, IIIT Allahabad, TU Delft, Springer, IEEE.
6. **Interactive Chapters Stage (`#FF9D69` Coral)**:
   - `72px` heading *"Chapters across cloud, code & stage"* + `#3E2002B3` subtitle.
   - Left-half giant pale halftone portrait silhouette + centered `450px` (`3:4`) framed portrait (`portrait-editorial.png`, switching cleanly to `music-stage-editorial.png` on the Music chapter!) with bottom-left `#C8FDAB` Lime role pill (`● Customer Engineer, AI/ML`) and bottom-right `#FCF8F0` Oat→Lime action pill (`LinkedIn ↗` / `View Resume ↗`) + right-aligned `60px` interactive chapter roster (`Google`, `Microsoft`, `Rubinstein & Schmiedel`, `Data Reply`, `AUDI AG`, `RWTH Aachen`, `IIIT Allahabad`, `Theater Aachen`) at `opacity: 0.4 → 1.0`.
7. **Beyond Engineering & Curated Writing (`#FCF8F0` Oat)**:
   - **Music Spotlight**: Full-width `16:9` editorial frame of `music-stage-editorial.png` (`5px` radius) paired with *Hindustani Classical Vocal · Theater Aachen*, `Cloud · AI · Music · Mountains`, and Rumi/Da Vinci editorial note.
   - **Selected Essays Preview**: Clean 3-card editorial row of curated essays (fixed dates, real excerpts) linking cleanly to `/blog/`.
8. **Halftone Breathing CTA (`#FCF8F0` Oat)**:
   - Centered `72px` *"Let's build intelligent systems together"* overlaid on a generative `#FF9D69` Coral halftone ridge/cloud (`mix-blend-mode: multiply`), flanked by two crisp `0px`-radius width-expanding ticket buttons (`Download Resume PDF` + `Connect on LinkedIn`).
9. **Monumental Footer (`#3E2002` Deep Earth)**.

### 2. Resume & Career (`/resume/`)
- **Band 1 (`#FF9D69` Coral)**: Editorial Resume Header — `96px` H1 *"Curriculum vitae"*, right-aligned `3:4` framed `portrait-editorial.png` (`5px` radius) with `#C8FDAB` Lime location pill (`● Munich, Germany`), sharp `0px`-radius ticket button (`Download Resume PDF` → `/documents/sanchit-resume.pdf`).
- **Band 2 (`#FCF8F0` Oat)**: Structured Experience Timeline (all 6 roles: Google, Microsoft, Rubinstein & Schmiedel Sr SWE & SWE, Data Reply, AUDI AG) rendered as full-width expandable white cards (`#FFFFFF` → `#FF9D69` Coral / or open editorial rows with crisp tech stack pills & impact highlights).
- **Band 3 (`#C8FDAB` Lime)**: Education & Academic Honours (RWTH Aachen M.Sc. `1.3`, IIIT Allahabad B.Tech Hons `9.08`, DPS Patna `93.6%`, plus IDEA League Best Presentation Award & GoI Merit Scholarship) in Equator's 12-col editorial grid.
- **Band 4 (`#FCF8F0` Oat)**: Skills & Certifications 2-col white card grid (Key Competencies, Cloud & DevOps, Development, Data & AI, 5 Cloud/Agile Certifications, Languages, Volunteering & Classical Music).
- **Band 5 (`#3E2002` Deep Earth)**: Monumental Footer.
- **STRICT PRIVACY**: Zero street address, zero personal phone number, zero personal reference contacts anywhere in HTML.

### 3. Publications & Research (`/publications/`)
- **Band 1 (`#C8FDAB` Lime)**: Scholarly Hero — `96px` H1 *"Research & publications"*, `#3E2002B3` subtitle, key scholar summary metrics (`7` peer-reviewed & archival papers · `41+` citations · `Springer · IEEE · ISWC · arXiv` in `tabular-nums`), sharp `0px` ticket CTA (`Google Scholar ↗`).
- **Band 2 (`#FCF8F0` Oat)**: Curated Filterable/Expandable Archive of all 7 papers (2015–2018) with clean complete editorial synopses (typos fixed, zero truncated `...`), authors, venue pill (`#C8FDAB` Lime for peer-reviewed, `#FF9D69` Coral for arXiv), citation count, external publisher link, and restored local PDF links where available.
- **Band 3 (`#FF9D69` Coral)**: Research Themes & Talks spotlight (`work-research-ontology.png` + *Automatic Raga Recognition*, *Semantic Patent Ontologies*, *Privacy & GDPR*).
- **Band 4 (`#3E2002` Deep Earth)**: Monumental Footer.

### 4. Writing Index (`/blog/`)
- **Band 1 (`#FF9D69` Coral)**: Editorial Writing Hero — `96px` H1 *"Writing on AI, ethics & craft"*, `#3E2002B3` subtitle, essay count (`9 essays · 2014–2018`) and subtle topic filter pills (`All`, `AI & Robotics`, `Privacy & Law`, `Music & Optimization`).
- **Band 2 (`#FCF8F0` Oat)**: Featured Lead Essay (`#FFFFFF` full-width split card with rising Coral `+` half-pill) followed by a clean 2-column grid (`gap: 20px`) of all 9 essays showing timezone-accurate dates (`May 27, 2018`, never off-by-one!), reading time, title (`36px` `t-h4`), crisp real excerpt, and rising `#FF9D69` Coral half-pill hover affordance.
- **Band 3 (`#3E2002` Deep Earth)**: Monumental Footer.

### 5. Essay Detail (`/blog/[slug]/`)
- **Band 1 (`#FCF8F0` Oat, preceded by slim Coral header accent or transparent sticky header)**: Back link (`← All writing`), publication date & reading time (`tabular-nums`), `60px` (`t-h3`) balanced headline, optional single subtle `2px` Deep Earth top reading-progress bar (NEVER duplicate rainbow bars!).
- **Editorial AI Synopsis Box**: Replaces the clashing neon purple-pink widget with a calm, borderless **`#C8FDAB` Lime** `5px`-radius callout box (`● Editorial Synopsis · Gemini`) with `#3E2002` Earth prose — 100% native to the Equator palette.
- **Article Body**: `max-width: 740px` `DM Sans 400` (`21px` desktop / `18px` mobile, generous `line-height: 1.62`), `#3E2002` Earth ink on `#FCF8F0` Oat, subtle `#FF9D69` left quote bars for `<blockquote>`, restored `/images/idealeague.jpg` with clean `<figcaption>`, restored `/documents/*.pdf` sharp ticket download buttons, and Previous/Next essay navigation cards at bottom.
- **Monumental Footer (`#3E2002` Deep Earth)**.

---

## Voice & Content Strategy

- **Tone**: Lucid, architectural, warm, substantive. Write like an experienced systems architect and classical musician — concrete verbs, real outcomes, zero hype buzzwords (*never* "Reimagine", "Synergize", "Seamlessly elevate", "Rockstar", "Ninja").
- **Capitalisation**: Sentence case across all display headlines, section titles, navigation links, card headings, and buttons (proper nouns like *Google Cloud*, *Spanner Graph*, *Hindustani*, *RWTH Aachen* retain natural casing).
- **Action Labels**: Specific verb + noun (`Download Resume PDF`, `Read Essay`, `View on GitHub`, `Explore Spanner Graph RAG`) — never vague `Click here`, `Submit`, or `Learn more`.
- **Dates & Numbers**: Full human-readable dates parsed strictly timezone-safe (`May 27, 2018`, `Aug 2025 – Present`), `tabular-nums` for metrics and counters.

---

## Mandatory Do's and Don'ts Checklist

### DO
- Use **ONLY** the Equator chromatic palette (`#FF9D69`, `#FCF8F0`, `#C8FDAB`, `#3E2002`, `#FFFFFF`, `#FEB891`, `#C1F2A3`, `#9D8C79`, `#6D543C`).
- Use **ONLY `DM Sans`** in weights **`400` and `500`** (plus `JetBrains Mono 400` strictly inside `<pre><code>`).
- Keep **zero box-shadows**, **zero card borders**, **`5px` card radii**, **`0px` sharp ticket CTA buttons**, and **rising `60px 60px 0 0` semicircle `+` half-pills** that reveal stacked double-hemispheres on expand.
- Preserve Sanchit's exact likeness with **100% unaltered original facial pixels** in every portrait (`portrait-editorial.png`, `music-stage-editorial.png`).
- Keep `/documents/sanchit-resume.pdf` downloadable while ensuring **zero private street address, phone number, or reference PII** appears in any HTML/JSON.

### DON'T
- **NEVER** use pure `#000000` for text, icons, or footer surfaces.
- **NEVER** use neon/purple/indigo/cyan gradients, `backdrop-blur` glassmorphism, `rounded-3xl` bubble cards, glowing `SpotlightCard` hover halos, or custom cursor rings.
- **NEVER** use `font-weight: 700` or `900`, `text-transform: uppercase` eyebrow pills, or decorative `01 / 02 / 03` badge clutter.
- **NEVER** render duplicate progress bars, broken relative links (`../documents/...`, `../images/...`), empty blog excerpts, or UTC off-by-one blog dates.
