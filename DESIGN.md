---
name: CarloFrinolli
version: 1.0.0
updated: 2026-10-23
author: Carlo Frinolli
license: A gift to Carlo Frinolli (every right his); MIT for everyone else. See LICENSE
canonical: https://carlofrinolli.it/
last_synced: 2026-10-23
deploy_targets: [html, figma]
colors:
  primary: "#FF4500"
  neutral: "#011D22"
  secondary: "#02D2A6"
  tertiary: "#145189"
  success: "#02D2A6"
  warning: "#FFAB00"
  danger: "#FF2817"
  vermilion-100: "#FFAB00"
  vermilion-300: "#FF7800"
  vermilion-500: "#FF4500"
  vermilion-700: "#FF1200"
  vermilion-900: "#FF0021"
  abyss-100: "#56DCF0"
  abyss-300: "#0CA5C0"
  abyss-500: "#011D22"
  abyss-700: "#010A0F"
  abyss-900: "#000507"
  bone-100: "#FFFFFF"
  bone-300: "#FFFFFF"
  bone-500: "#FCFCFC"
  bone-700: "#BCBCBC"
  bone-900: "#7C7C7C"
  mint-100: "#81FFFF"
  mint-300: "#42FFE6"
  mint-500: "#02D2A6"
  mint-700: "#015442"
  mint-900: "#000000"
  cobalt-100: "#E4F0FB"
  cobalt-300: "#82BAED"
  cobalt-500: "#145189"
  cobalt-700: "#103F6B"
  cobalt-900: "#071D31"
  gray-500: "#6B7280"
typography:
  font-display: "Space Mono, sans-serif"
  font-body: "Open Sans, sans-serif"
  font-serif: "Cormorant Garamond, sans-serif"
  font-mono: "Fira Code, sans-serif"
  t-h1: "41.8px / 72.24px / 104.02px"
  t-h2: "41.8px"
  t-h3: "20.16px / 24.19px / 29.03px"
  t-eyebrow: "20.16px / 29.03px"
  t-quote: "41.8px / 86.68px / 104.02px"
  t-lead: "16.8px / 16.8px / 24.19px"
  t-body: "14px"
  t-small: "11.67px"
  t-caption: "11.67px"
  t-micro: "10px"
spacing:
  s-0: "0"
  s-0-5: "0.125rem"
  s-1: "0.25rem"
  s-2: "0.5rem"
  s-3: "0.75rem"
  s-4: "1rem"
  s-5: "1.25rem"
  s-6: "1.5rem"
  s-8: "2rem"
  s-10: "2.5rem"
  s-12: "3rem"
  s-16: "4rem"
  s-20: "5rem"
  s-24: "6rem"
  s-28: "7rem"
  s-32: "8rem"
rounded:
  r-none: "0"
  r-xs: "2px"
  r-sm: "4px"
  r-md: "6px"
  r-lg: "8px"
  r-xl: "12px"
  r-2xl: "16px"
  r-full: "9999px"
---

# CARLOFRINOLLI DESIGN SYSTEM — `design.md`

> **Version** 1.0.0 — 2026.10.19
> **Author** Carlo Frinolli
> **Audience** AI coding assistants and humans pairing with them inside an IDE.
> **Purpose** Single-file context. Every token and every evidenced component here is traced to the stylesheet of carlofrinolli.it as captured on 2026-10-19 (75 `:root` custom properties, a 5 197-rule component sheet deduped by family / part / state). Components the site does not evidence are built from those tokens and marked **derived**. Nothing is stated that the stylesheet or the tokens cannot support; what neither can support is listed in § GAPS rather than filled.

---

## Overview

**CarloFrinolli** is a dark-ground, accent-forward system: a near-black teal page, near-white text, one vermilion accent that carries eyebrows and every button edge, and a mint second accent that appears under the finger (`:active`), on the current section and on the success alert's edge. Four typefaces, each with one job. Buttons are square and uppercase; fields are square too. The grid separates and the surface rarely does: most cards draw nothing, the work tile carries a wash, the stacked and timeline cards an edge. Interaction moves on one pair, 150 ms on a standard ease-in-out, applied to `all`; a few motions keep their own (the bookmark's widening, the menu's fade) and the page has three of its own (the reveal, the rotator, the crawler).

This is a **specification + a contract**. The CSS of the site is the evidence; `tokens.css` is the token layer read off it; `components.css` is the component layer. Where this file and `components.css` disagree, this file wins and the CSS is corrected. Each scale carries its measurement (how many distinct values the source uses, how many times).

Every part carries an **origin**, as in the DS manager. Four name the **source** (canonical, arbitrated, mentioned, derived); **authored** is an **overstate**, a decision of the author laid on top of a source, never alone. **Evidenced**, in the rest of this file, means canonical or arbitrated: read off the site. The DS manager's fifth chip, *deprecated*, is left out: nothing here is or will be deprecated.

| Origin | Meaning | In `components.css` |
|---|---|---|
| **canonical** | Measured from the site, one reading: the component sheet and the rendered page agree | `src:` naming the selector and its `n=` weight |
| **arbitrated** | Measured from the site, two readings that disagree (the component sheet and the rendered page); the system follows the rendered page and records the sheet's value | `src:` + the value that lost, in the same comment |
| **mentioned** | Named in the component sheet, on no page measured: one reading, the other absent. Kept only when the author ratifies it (`mentioned · authored`); the rest is listed under § Mentioned | `src:` naming the sheet's selector; the registry carries the chip |
| **authored** | A decision of the author over the evidence: an accessibility fix, a version, a rule. Rides on top of another origin, never alone | `AUTHORED:` or the date of the decision |
| **derived** | No rule of the site draws it. Built from the tokens and the grammar the evidenced set shows; introduces no value | `/* DERIVED: no source component — built from the tokens */` |

### For the human

Keep this file at repo root. v1.0.0 ratifies the token layer, the evidenced components and the derived set as one system. Sections marked **[INFERRED]** are a reading of the evidence and are the first things to confirm or strike.

### The mark

The symbol of carlofrinolli.it: an F drawn as a path of nodes, one loose node at its foot; vermilion on the ground, bone beside the name. It arrives as liquid: droplets already turning slow to rest and compose the F, once, in 2 × `--d-pulse` on `--ease-standard` (`assets/brand-mark.svg`, bone: `assets/brand-mark-ink.svg`, 2026-10-22, decision: the owner). Under reduced motion a page shows `assets/mark.svg` instead, through a `<picture>`. The same droplets, looping, are the Loader. All six files come from `lab/bake-assets.js`.

```html
<picture><source srcset="assets/mark.svg" media="(prefers-reduced-motion: reduce)"><img src="assets/brand-mark.svg" alt="CarloFrinolli"></picture>
```

### Install

Three files, in this order. No build step.

```html
<link rel="stylesheet" href="styles/tokens.css">
<link rel="stylesheet" href="styles/theme.css">
<link rel="stylesheet" href="styles/components.css">
```

`tokens.css` declares the variables; `theme.css` is the base layer (element rules, the ground, selection, the focus ring, the reduced-motion fallback); `components.css` is every class in § Components. The fonts load from Google Fonts: Space Mono 400 and 700, Open Sans 300 to 700, Cormorant Garamond 300 to 500, Fira Code 400.

### Quick reference · cheat sheet for prompts

```
Color:    --ground (#011d22) · --ink (#fcfcfc) · --accent (#ff4500) for eyebrows, button edges · --accent-2 (#02d2a6) on press and success.
Type:     Space Mono = display, headings, buttons, labels (uppercase on buttons). Open Sans = body, captions, inputs.
          Cormorant Garamond = quotes. Fira Code = mono eyebrows and captions.
          Ramp --font-xs … --font-14xl, ratio ≈ 1.2, redeclared per width: base 14px / ≥700 15px / ≥1024 16px.
Spacing:  rem on the 4px grid: --s-0-5 (2) … --s-72 (288). Defaults: gap --s-2, button pad --s-2 --s-6, section pad --s-6 --s-4.
Radius:   --r-none on every surface at rest. Fields --r-none, the textarea included (authored). Gallery hover --r-lg → --r-xl. --r-full circles. Buttons square; data-shape="pill" on <html> rounds them all.
Border:   --bw-2 accent on every bordered button and the stacked card. --bw-1 on inputs and hairlines.
Motion:   --d-quick (150ms) · --ease-standard cubic-bezier(.4,0,.2,1), on `all`. Hover opens the icon gap --s-2 → --s-6.
Focus:    :focus-visible outline --focus-width (2px) --focus-ring (accent) offset --focus-offset (2px), on every focusable element.
Buttons:  types .btn-primary (outline square) · .btn-filled (accent fill, drains on hover) · .btn-ghost (text, the icon optional). Sizes, one scale for every type: .btn-sm · md (.btn) · .btn-lg. Shape: square, one per page; <html data-shape="pill"> rounds every button with a box, never one alone. Icons: .btn-round (round, the site) · .btn-icon (square, derived).
A11y:     ink/ground 17.06 : 1 · accent/ground 5.09 : 1 · accent-2/ground 8.98 : 1 · ink-on-accent/accent 5.09 : 1.
```

## Colors

All tokens live in `styles/tokens.css`. **Reference by name, never copy the value.** The primitives are the site's five `--color-N` ramps renamed by hue; the role aliases are measured from what the component sheet does with each step (declaration counts in the deduped sheet). Evidenced unless marked derived.

### Color · neutrals (Abyss and Bone)

| Token | Hex | Use |
|---|---|---|
| `--abyss-500` | `#011D22` | **Page ground** (`html{background-color}`), section wrappers (48 base + 29 mq), header bar at 80 % |
| `--abyss-700` | `#010A0F` | Declared (`--color-1-700`), 0 component uses |
| `--abyss-900` | `#000507` | Declared, 0 uses |
| `--abyss-300` | `#0CA5C0` | Declared, 0 uses |
| `--abyss-100` | `#56DCF0` | Declared, 0 uses |
| `--bone-500` | `#FCFCFC` | **Primary text** (654 rules) · hairline borders (78) · the 5 % and 10 % washes |
| `--bone-700` | `#BCBCBC` | Secondary text: case-study body, numerals paragraph, after-title (42) · captions (applied fix, § Accessibility) |
| `--bone-900` | `#7C7C7C` | Top rules (`border-top-color`, 8) · the hairline of the derived set |
| `--bone-100` `--bone-300` | `#FFF` | Declared, same value, 0 uses |
| `--black` | `#000` | The source's caption colour (144 rules); kept as a primitive, no role in v1.0.0 |

### Color · semantic

Role aliases on the ramps; no new values.

| Token | Resolves to | Role | Provenance |
|---|---|---|---|
| `--ground` | `--abyss-500` | The page and every section | evidenced |
| `--ground-bar` | `--abyss-500` at `--tint-bar` (0.8) | The header bar, under `--blur-bar` (12px) | evidenced |
| `--ground-bar-mobile` | `--abyss-500` at 0.9 | The mobile top bar, under 16px blur | evidenced |
| `--ink` | `--bone-500` | Text, hairlines | evidenced |
| `--ink-muted` | `--bone-700` | Secondary text, captions | evidenced |
| `--ink-faint` | `--bone-900` | A top rule; the divider, the tab rail, table rows | evidenced (role widened by the derived set) |
| `--ink-on-accent` | `--abyss-500` | Text on an accent or mint fill (button focus, filled button, timeline disc, notice bar) | evidenced |
| `--border` | `--bone-500` | 1px edges: article card, accordion row, chip; 2px on the stacked card on a phone | evidenced |
| `--border-accent` | `--vermilion-500` | The 2px edge of every bordered button (105 rules); 1px on inputs and the timeline card | evidenced |
| `--border-accent-2` | `--mint-500` | The pressed edge | evidenced |
| `--border-soft` | `--bone-500` at `--tint-edge` (0.3) | The round button's 1px edge | evidenced (rendered) |
| `--float-fill-hover` | black at 0.4 | The back-to-top button on hover | evidenced (rendered) |
| `--surface-wash` | `--bone-500` at 0.05 | The image well; the alert; a hovered table row | evidenced |
| `--surface-raised` | `--bone-500` at 0.1 | The avatar, skeleton and progress track; a pressed chip | evidenced |
| `--success` | `--mint-500` | The success alert's edge (was also the form banner's success pill) | evidenced |
| `--danger` | `#ff2817` | Error text and edge. The source's one error line (`.bannerform-error_message`, catalog only, never rendered) uses the accent; an error must not be the brand colour, so the system takes the ramp's 700 step lightened by the least that reaches 4.5 : 1 on every surface the token is used on: 4.64 : 1 on the ground, the toast and the field, 4.51 : 1 on the alert's accent wash (owner approval 2026-12-02; it was `--vermilion-700`, `#ff1200`, 4.45 : 1) | derived · authored |
| `--warning` | `--vermilion-100` | A warning: the amber step of the accent's ramp, 9.23 : 1 on the ground. The source has no warning hue | derived |
| `--placeholder-ink` | `--gray-500` | The placeholder of every field, as the site renders it (Tailwind's gray-500). 3.62 : 1 on the ground: kept and flagged, § Flagged warnings | evidenced, flagged |
| `--caption-ink` | `--ink-muted` | Image captions. The source paints `--black` (1.20 : 1); the alias is the applied fix, § Accessibility | evidenced, fixed |
| `--scrim` | `--abyss-500` at `--tint-bar` | The page behind a modal: the bar material reused as a veil | derived |
| `--opacity-disabled` | `--tint-text-dim` (0.4) | Every disabled control | derived |
| `--slider-fill` | 0% | The slider's filled share; the page sets it on the input from the value | derived · component |

### Color · brand (Vermilion accent)

| Token | Hex | Use |
|---|---|---|
| `--vermilion-100` | `#FFAB00` | Declared, 0 uses |
| `--vermilion-300` | `#FF7800` | One gradient start (a single card title) |
| `--vermilion-500` | `#FF4500` | **The accent**: eyebrows, after-titles, labels, the accent lede, button edges and focus fill, numerals, timeline discs, footer icons, error text (654 text + 164 fill + 83 border rules) |
| `--vermilion-700` | `#FF1200` | Text in 3 rules (`--accent-deep`) |
| `--vermilion-900` | `#FF0021` | The gradient end |

### Color · supporting

| Token | Hex | Role |
|---|---|---|
| `--mint-500` (`--accent-2`) | `#02D2A6` | The press colour: text and edge on `:active` of every button (90 text + 22 border rules); the mint filled button; the success message fill |
| `--mint-700` | `#015442` | Declared, 0 uses |
| `--cobalt-300` | `#82BAED` | Declared, 0 uses in the source |
| `--cobalt-500` | `#145189` | Declared, 0 uses — the family has no role in the source |

**The surface budget.** Measured on the sheet's fills: `background-color: transparent` 3 581 declarations, `--ground` 121, `--accent` 164, `--ink` 50, `--mint` 12. The accent fills are buttons (97 rules), the data-viz wrappers (24) and the timeline discs; everything else is transparent on the ground. The ratio the site runs: ground and transparent surfaces ≈ 95 %, accent fills ≈ 4 %, mint < 1 %. Text inverts that on headings: eyebrows, labels and the lede are the accent, so the accent is a **type** colour first and a **fill** colour second. The derived set keeps the ratio: its fills are the wash, the raised wash and the ground; the accent is an edge or a label, and a fill only on `.badge-filled` and the current page of a pagination.

## Typography

Four typefaces, each with a role measured from the rules that name it.

| Token | Family | Rules | Role |
|---|---|---|---|
| `--font-display` | Space Mono | 722 | Display, headings, eyebrows, after-titles, every button, labels, the footer legal line, `body` default. 700 in 315 rules, uppercase in 249 |
| `--font-body` | Open Sans | 562 | Body, lede, card paragraphs, captions, inputs, help text. 400 in 251 rules, 300 in 58; uppercase only on the select and the radio row |
| `--font-serif` | Cormorant Garamond | 36 | Quotes (`.quote`, `.pull-quote`), the serif paragraph of a list card. 300 in 21 rules, 500 in 6 |
| `--font-mono` | Fira Code | 24 | Mono eyebrows and captions in the case-study family, the form banner's before-title, the long-form table of contents, the desktop nav sublink; in the derived set the tooltip, the breadcrumb and the divider label |

The source's fallback after every family is `sans-serif`, serif and mono included. Kept verbatim.

**Usage**

*Use it when*
- A heading, a button or a label → Space Mono, uppercase on buttons and after-titles, sentence case on headings.
- Running text → Open Sans, 400 (300 for the lighter paragraph and the input).
- A quotation → Cormorant Garamond, centred when it stands alone.
- A mono annotation (tooltip, breadcrumb, caption) → Fira Code.

*Use something else when*
- A mono label in the case-study register → Fira Code, not Space Mono: the two monos are distinct roles.

### Size ramp

Verbatim from `:root`, ratio ≈ 1.2. **The ramp is responsive**: the same twenty names are redeclared at ≥700px (base 15) and ≥1024px (base 16), so a role written once (`--t-h1-lg: var(--font-12xl)`) lands on the width's own value. The two blocks sit in an inline `<style>` of the site, outside the component sheet, and were added to `tokens.css` from the second evidence (2026-10-20). 20 steps declared; **16 used** by a component rule; 16xl–24xl unused (and 20xl–24xl cap at 200px).

| Token | base | ≥700 | ≥1024 | Used | Typical use |
|---|---|---|---|---|---|
| `--font-xs` | 10px | 10.42px | 11.11px | 7 | Mono captions (base), the small avatar |
| `--font-sm` | 11.67px | 12.5px | 13.33px | 330 | **Card paragraphs, captions, small buttons, footer**, badges, chips, tabs |
| `--font-base` | 14px | 15px | 16px | 145 | Body paragraph, inputs, select, options, table cells |
| `--font-md` | 16.8px | 18px | 19.2px | 112 | Lede (base), ghost buttons, text input, nav sublink |
| `--font-lg` | 20.16px | 21.6px | 23.04px | 127 | **Button label**, eyebrow, card title (list size) |
| `--font-xl` | 24.19px | 25.92px | 27.65px | 190 | Card title ≥700px, after-title, labels, lede ≥1024px, quotes (base), modal title |
| `--font-2xl` | 29.03px | 31.1px | 33.18px | 127 | Card title ≥1024px, eyebrow ≥700px, footer icons |
| `--font-3xl` | 34.84px | 37.32px | 39.81px | 72 | Numerals, pull quote ≥700px, accordion icon, KPI value |
| `--font-4xl` | 41.8px | 44.79px | 47.78px | 50 | Card feature title, quote base, article title ≥700px |
| `--font-5xl` | 50.16px | 53.75px | 57.33px | 16 | **H1 base** (the rendered hero), serif content title ≥1024px |
| `--font-6xl` | 60.2px | 64.5px | 68.8px | 15 | Display, ≥1024px |
| `--font-8xl` | 72.24px | 77.4px | 82.56px | 29 | **H1 ≥700px** |
| `--font-10xl` | 86.68px | 92.88px | 99.07px | 22 | Quote ≥700px |
| `--font-12xl` | 104.02px | 111.45px | 118.88px | 22 | **H1 ≥1024px**, quote ≥1024px, feature card title ≥1024px |
| `--font-14xl` | 124.83px | 133.74px | 142.66px | 7 | Display ≥1024px |

**Off-ramp literals.** 24 distinct raw px sizes (14, 16, 18, 24, 28, 32, 40, 72, 84 …) in 139 declarations in the source — the data-viz family and a handful of bespoke titles. They are divergences (§ GAPS), not steps. Where `components.css` needs a size for such a part it declares the nearest ramp step and records the source value at the rule.

### Type roles

Responsive triplets base / ≥700 / ≥1024, read off the canonical selector.

| Role | Token(s) | base / md / lg | Source |
|---|---|---|---|
| H1 | `--t-h1` `--t-h1-md` `--t-h1-lg` | 5xl / 8xl / 12xl · 700 · `--tr-tight` → `--tr-caps-neg` · lh 1.25 → 1.313 → 0.909 | the rendered hero (home, 2026-10-20); the sheet's default `.headings-main` (n=36) is 4xl, 600, `--tr-display` |
| H2 (feature card title) | `--t-h2` `--t-h2-lg` | 4xl / — / 12xl · 700 | cards `*-title` modal (28 of 134 base; 10 of 82 at ≥1024, tied with xl) |
| H3 (list card title) | `--t-h3` `--t-h3-md` `--t-h3-lg` | lg / xl / 2xl · 700 | Space Mono × xl ≥700 is the single most frequent heading pair (57) |
| Eyebrow | `--t-eyebrow` `--t-eyebrow-lg` | lg / 2xl / 2xl · 400 · accent | `*-before_title` (41 Space Mono, 41 accent, 47 weight 400) |
| Kicker (after-title) | `--t-h3-md` | xl · 700 · uppercase · accent | `*-after_title` (26 uppercase, 37 accent) |
| Quote | `--t-quote` `--t-quote-md` `--t-quote-lg` | 4xl / 10xl / 12xl · 400 serif · centred | `.quotes---centered-main` |
| Pull quote · article deck | `--t-pull` `--t-pull-md` | xl / 3xl / 3xl · 500 serif · lh 1 → 1.125 | `.cs-pull-quote-main` (home and article) |
| Lede | `--t-lead` `--t-lead-lg` | md / md / lg · 500 → 300 · lh 1.556 → 1.5 · **ink**, `.is-accent` for the accent | `.paragraph-main`: colour, weight, line-height and the lg step from the rendered hero lede; the sheet's default is the accent (n=13 accent, n=6 ink) |
| Body | `--t-body` | base · 300 · ink | `.contentimage-left-paragraph` |
| Small | `--t-small` | sm · 400 · `--tr-snug` · lh 1.714 | cards `*-paragraph` modal |
| Caption | `--t-caption` | sm · 400 · lh 1.714 · `--caption-ink` | `*-image_caption` |
| Micro | `--t-micro` | xs · Fira Code | `.cs-caption-mono-main` |
| Button | `--t-btn` `--t-btn-sm` `--t-btn-ghost` | lg · sm · md · 700 · uppercase | `.button-main` · small · no-borders |
| Label | `--t-label` `--t-label-sm` | xl · lg · 600 · accent | input / checkbox / radio labels · textarea label |
| Serif paragraph | `--t-h3-md` `--t-h3-lg` | xl / xl / 2xl · 300 serif · `--lh-label` | `.cardslist-right-cards-paragraph` (n=5) |
| Figure (`.kpi-value` `.stats-value`) | `--t-pull-md` | 3xl · 700 · `--lh-snug` · accent | `data-viz_*` value: 28px and 32px in the source, the nearest ramp step |
| Figure label (`.stats-label` `.kpi-comparison` `.stats-icon`) | `--t-body` | base · Open Sans · accent | `data-viz_*` label: 12px, 14px and 24px in the source |
| Trend (`.kpi-trend`) | `--t-body` | base · Open Sans · ink | `data-viz_kpi` trend (14px) |

| Line height | Value | Uses | Use |
|---|---|---|---|
| `--lh-display` | 0.909 | 16 | H1 and quote at ≥1024px |
| `--lh-tight` | 1.05 | 16 | Article title ≥1024px (the sheet's H1 base) |
| `--lh-heading` | 1.125 | 20 | Pull quote ≥700px, article title ≥700px |
| `--lh-snug` | 1.2 | 75 | Card titles, quote base, the modal title |
| `--lh-label` | 1.25 | 40 | H1 base, labels, serif paragraph, article title base |
| `--lh-compact` | 1.286 | 30 | Notice title |
| `--lh-btn` | 1.4 | 27 | The square button |
| `--lh-normal` | 1.5 | 441 | **Default** (`body`) |
| `--lh-ghost` | 1.556 | 39 | Ghost buttons, help text |
| `--lh-wide` | 1.6 | 36 | Open Sans paragraphs (no component reads it in v1.0.0) |
| `--lh-lead` | 1.667 | 23 | The sheet's lede default; the rendered lede is `--lh-ghost` |
| `--lh-loose` | 1.714 | 279 | **Small text and captions**, the chip |
| `--lh-btn-sm` | 2 | 25 | Small buttons, tabs, the byline date |
| `--lh-title` | 1.313 | rendered | H1 ≥700px (the hero's instance rule) |

59 distinct line-height values exist in the sheet; the 13 above cover 1 236 of 1 400 declarations. The other 46 (1.333 on inputs, 2.667 on the timeline disc, 2.143 on the footer, px and rem values on hover rows) are divergences.

| Tracking | Value | Uses | Use |
|---|---|---|---|
| `--tr-normal` | 0 | 593 | Default |
| `--tr-snug` | −0.03125rem | 400 | Every button, Open Sans small text |
| `--tr-tight` | −0.0625rem | 70 | H1 base |
| `--tr-display` | −0.25rem | 12 | The sheet's H1 at ≥1024px; the rendered hero is `--tr-caps-neg` |
| `--tr-wide` | 0.0625rem | 44 | Labels, select, table heads, the breadcrumb |
| `--tr-caps` | 0.1875rem | 25 | Uppercase after-titles, the divider label |
| `--tr-caps-wide` | 0.375rem | 33 | Numerals, spaced card titles |
| `--tr-caps-neg` | −0.1875rem | 23 | H1 ≥700px, tight card titles |

**Rules:**
- One H1 per page [INFERRED — the sheet has one `.headings-main` key with n=36].
- Buttons are uppercase Space Mono 700 with `--tr-snug`, without exception in the sheet (68 of 69 button keys).
- Never use a font-size outside the ramp. The 24 raw px sizes in the source are listed as divergences, not licensed.
- Running text is `--t-body` (14px) or larger. `--t-small` (11.67px) and `--t-caption` are for captions, metadata, badges, chips and small buttons; `--t-micro` (10px) only for a Fira Code annotation. See § Accessibility, known issue 5.

#### Roles in markup

Text is a role, not a component (the owner, 2026-10-23): a heading, a paragraph, a quote or a figure gives text its voice and nothing else. It has no page, no anatomy and no states of its own; it sits inside a component or a container, and the album shows it on the Typography page (§ 02.2, § 02.7). The registry lists the classes in one `role` row.

```html
<h1 class="h1">Title</h1>
<p class="eyebrow">Before the title</p>
<p class="eyebrow-mono">Case study 04</p>
<p class="kicker">After the title</p>
<p class="lead">The lede, the first claim of a block.</p>
<p class="lead is-accent">The lede in the accent.</p>
<p class="text">Running text in Open Sans 300.</p>
<p class="text-small text-muted">Metadata.</p>
<figcaption class="caption">A caption.</figcaption>
<blockquote class="quote">A centred serif quotation.</blockquote>
<p class="serif">The serif paragraph of a list card.</p>
<p class="kpi-value">12 400</p>
<p class="kpi-trend">+8 % this month</p>
```

**Rules.**
- `.h1` is the hero as the site renders it: 5xl → 8xl → 12xl, weight 700, tracking `--tr-tight` then `--tr-caps-neg` from 700px, line-height 1.25 → 1.313 → 0.909. The component sheet's default for `.headings-main` (4xl, 600, `--tr-display` at desktop) is overridden on the page and recorded at the rule. It repaints to the accent on hover (n=2 — a linked title) and draws a 1px accent edge on focus. `overflow-wrap: anywhere` is derived so a 104px word breaks on a phone.
- `.lead` is the opening claim of a block: Open Sans `--t-lead`, **in ink** as the rendered hero shows it; `.lead.is-accent` is the component sheet's default, the accent (n=13). Weight 500 at base, 300 from 700px; `--tr-snug` and `--t-lead-lg` (lg) at desktop.
- **No single-word last line** (authored, the owner, 2026-12-02): `.h1` `.h2` `.h3` `.kicker` and `.rotator` set `text-wrap: balance`, so a heading's lines even out; `.lead` sets `text-wrap: pretty`, as `.text` does, so a lede avoids a one-word last line. No value, a browser behaviour.
- `.eyebrow` precedes a title: Space Mono `--t-eyebrow`, 400, accent, sentence case. `.eyebrow-mono` is the Fira Code uppercase eyebrow of the case-study register. `.kicker` follows the title: Space Mono xl, 700, accent, **uppercase**.
- `.caption` is `--caption-ink` (the applied fix: `--ink-muted`), Open Sans `--t-caption`.
- `.kpi-value` and `.stats-value` are the figure of a data block: Space Mono 3xl, 700, accent; `.stats-label`, `.kpi-comparison` and `.stats-icon` its accent label, `.kpi-trend` its ink trend, all Open Sans `--t-body`. The block that holds them (`.kpi`, `.stats`) is a container rule (§ Layout · Containers).
- `.quote` is Cormorant Garamond, centred, 4xl → 10xl → 12xl; `.pull-quote` is the case-study size and the article deck (xl → 3xl, 500, line-height 1.125 from 700px); `.serif` is the serif paragraph of a list card.

## Layout

### Spacing — 4px grid, in rem

The sheet writes every margin, padding and gap in rem; 28 positive atoms and one negative occur, all multiples of 2px (`html` has no font-size rule, so 1rem = 16px [INFERRED]). Name = px ÷ 4.

Read off seven rendered pages at 375, 768 and 1440px (2026-10-21): every atom renders. The page adds one step the sheet lacks, 72px, written inline on section wrappers: it enters as `--s-18`. Eight more values render on one or two instances each (18, 34, 52, 60, 264, −40, −4, −1px) and stay off the scale.

| Token | rem (px) | Uses | Common use |
|---|---|---|---|
| `--s-0` | 0 | 8 232 | Reset |
| `--s-0-5` | 0.125 (2) | 16 | Small button block padding; the badge; the focus offset |
| `--s-1` | 0.25 (4) | 120 | Card button block padding, field gap, the chip |
| `--s-1-5` | 0.375 (6) | 9 | Wrapper gap ≥1024px |
| `--s-2` | 0.5 (8) | 976 | **Default gap** (button icon gap, nav gap), button block padding, the tab |
| `--s-2-5` | 0.625 (10) | 15 | |
| `--s-3` | 0.75 (12) | 205 | Timeline card padding, footer icon gap, stacked card margin, table cells |
| `--s-3-5` | 0.875 (14) | 4 | Small button inline padding |
| `--s-4` | 1 (16) | 787 | Grid padding, input padding, card padding on hover, the alert, the toast |
| `--s-5` | 1.25 (20) | 33 | Stacked card padding |
| `--s-6` | 1.5 (24) | 614 | **Button inline padding**, actions gap, section block padding, hover gap, modal padding, the divider's margin |
| `--s-7` | 1.75 (28) | 3 | Mobile bar block padding |
| `--s-8` | 2 (32) | 432 | Grid column gap, section block padding, actions top margin, the progress track height, the small avatar |
| `--s-9` | 2.25 (36) | 6 | |
| `--s-10` | 2.5 (40) | 166 | Tall section padding, header padding ≥700px, filled button focus gap, the avatar, the timeline disc |
| `--s-11` | 2.75 (44) | 16 | |
| `--s-12` | 3 (48) | 110 | Hero padding-top; the toast region's inset |
| `--s-14` | 3.5 (56) | 90 | |
| `--s-16` | 4 (64) | 85 | Grid row gap, section padding ≥1024px, language item inline padding, the large avatar |
| `--s-18` | 4.5 (72) | rendered | Section block padding ≥1024px on the case study (inline on the instance); the form banner at 768px. No component uses it yet |
| `--s-20` | 5 (80) | 59 | Section block padding ≥1024px |
| `--s-24` | 6 (96) | 47 | Section bottom margin ≥1024px, TOC inline margin |
| `--s-28` | 7 (112) | 37 | Section inline padding ≥1024px |
| `--s-32` | 8 (128) | 22 | The skeleton block |
| `--s-40` `--s-48` `--s-56` `--s-64` `--s-72` | 10 · 12 · 14 · 16 · 18 (160–288) | 10 · 6 · 6 · 5 · 5 | Hero paddings ≥1024px |
| `--s-neg-6` | −1.5 (−24) | 8 | Actions row bottom margin (pulls the next block up); rendered on the slider |

**Rule:** every margin, padding, gap is a token. The scale has no step below 2px and no step between the listed ones.

### Layout

| Token | Value | Uses | Use |
|---|---|---|---|
| `--content-max` | 1320px | 11 | Section max width |
| `--content-max-wide` | 80rem | 8 | Wide section |
| `--content-max-text` | 1180px | 6 | |
| `--content-max-read` | 860px | 5 | Reading column |
| `--content-max-narrow` | 760px | 3 | Half of it: the toast region's width |
| `--content-max-form` | 700px | 1 | The modal's width (the source's form banner) |
| `--col-11` | 91.6667% | 106 | Text container and image width (11 of 12 columns) |
| `--bp-md` | 700px | 1 752 | Breakpoint: tablet |
| `--bp-lg` | 1024px | 1 763 | Breakpoint: desktop |
| `--nav-size` | 44px | 1 | The source's `--swiper-navigation-size`; in the derived set the touch target of the modal close, the toast dismiss and the pagination link |

**Breakpoints.** Two, and every `@media` in the sheet is one of them (3 515 queries, all `min-width`, mobile-first). Media queries cannot read `var()`: the literal `700px` or `1024px` in `components.css` is the token's value, and the gate (check a) excludes a media prelude from the literal count. The grid is 12-column: 91.6667, 83.3333, 75, 66.6667, 50, 33.3333, 25, 16.6667, 8.33333 % all occur as widths.

### Containers — layout rules

A container places components and draws nothing of its own, so it is a rule of the contract, not a component: no specimen, no states, no anatomy. The class is used as written. The album lists the rules on the Layout page (§ 08.3) and shows no container among the components (ratified 2026-10-22).

| Class | Rule | Source |
|---|---|---|
| `.section` · `.section-ground` · `.section-tall` · `.section-hero` · `.is-centered` | The wrapper of every block: a centred column, padding `--s-6 --s-4`, `--s-20 --s-16` from 1024px. Tall and hero blocks take the deeper paddings (§ Section shell); ground fills the block with the ground; `.is-centered` centres the text of the section and of its direct children (only `.h1` sets its own start alignment) | `*-wrapper`, 352 rules |
| `.media-well` | A content image sits on the ink wash at 5 %, padding `--s-16 --s-6`; its corners soften to `--r-xs` under the pointer | `contentimage-*-image_container` |
| `.card-gallery-grid` | Work tiles sit one column, two from 700px, still two at desktop, on `--s-4` (rendered on the home) | `cardsgallery-*-cards_container` |
| `.card-grid` | Cards sit in a grid: one column, two from 700px, three from 1024px; from 1024px a list card (`.card-ruled`) takes a hairline on its end and bottom | `*-cards_container` |
| `.card-actions` | A card's actions sit in one wrapping row, the primary first | `*-buttons_container` |
| `.btn-round-row` | Round buttons side by side wrap on `--s-2` | `.toc-share` |
| `.avatar-group` | Avatars side by side sit on `--s-2`: no overlap, no stroke, no mask | derived |
| `.toast-region` | Toasts arrive at the end corner, `--s-6` from the edges, on `--z-overlay`, at most half of `--content-max-narrow` wide; the newest last | derived |
| `.skeleton-stack` | The parts of a skeleton stack on `--s-2`, with `role="status"` and `aria-busy` on the stack | derived |
| `.table-scroll` | A table scrolls inside its own wrapper; the page never scrolls sideways | derived |
| `.kpi` · `.stats` · `.kpi-title` · `.stats-title` | A titled block of figures: the transparent wrapper, padding `--s-8` block, the accent title (`--t-h3-md`, uppercase; `.stats-title` centred, `.stats-title.is-ink` the ink one at `--t-h3-lg`). The figures inside are type roles. **Applied fix**: the source fills the wrapper with the accent under an accent title (accent on accent); transparent, the accent reads on the ground at 5.09 : 1 | `data-viz_kpi` · `data-viz_statistics` (a generator default, raw px) |
| `.notice-layer` | The notice bar's layer: fixed over the page on `--z-top`, a column that sets the bar at its bottom over its scrim | `.fixed.inset-0.z-[1001]` (the cookie bar) |
| `.kpi-grid` · `.stats-grid` | KPIs stack in one column; statistics sit two across, on `--s-4` | data-viz containers |
| `.progress-block` · `.progress-title` | A progress bar under its own section title: the transparent wrapper, padding `--s-8` block, the accent title | Progress |

**A container changes size in motion (L11).** When a container's width or height changes (a tab shows a panel of another size, a frame takes another width), it moves from the old size to the new one on `--d-quick` · `--ease-standard`, the button's hover; under reduced motion it jumps.

**Text is a role.** A heading, a paragraph, a quote or a figure is a type role (§ Typography · Roles in markup), not a component: it has no parts and no states, and the album shows it on the Typography page. A block of figures with its title (`.kpi`, `.stats`) is therefore a rule, not an organism (the owner, 2026-10-23, reverses 2026-10-22).

**Organisms stay components.** Header, footer and the notice bar are composed of other components, but each is one recognisable piece with its own parts and states: organisms, kept in the component registry.

### Stacking

Three values in the component sheet (9 `z-index` declarations); the rendered page (2026-10-20) adds five more, set by the platform on media, the fixed header and floating controls. The derived overlays share `--z-overlay`.

| Token | Value | Layer |
|---|---|---|
| `--z-sticky` | 40 | Sticky content (the long-form TOC) |
| `--z-bar` | 50 | The header bar |
| `--z-overlay` | 100 | Overlay: the modal, the toast region, the tooltip, the popover; the article TOC at ≥1024px |
| `--z-raise` | 20 | The header logo link (rendered) |
| `--z-media` | 30 | Every content image container; the byline avatar (rendered) |
| `--z-float` | 850 | The back-to-top button (rendered) |
| `--z-header` | 1000 | The fixed `<header>` (rendered) |
| `--z-top` | 1050 | A `shadow-lg` layer on the article page (rendered; element not identified) |

## Elevation & Depth

### Shadow

Three values, 8 uses in 5 197 rules: shadow is not a material of this system.

| Token | Value | Use |
|---|---|---|
| `--sh-hard` | `6px 6px 0 rgb(var(--ink-rgb))` | The article slider card — a hard ink offset, the only visible shadow. The derived toast and modal wear it |
| `--sh-inset` | `inset 0 2px 4px 0 black/0.05` | 2 uses (generator default); no component reads it |
| `--sh-lift` | `0 10px 15px -3px black/0.1, 0 4px 6px -4px black/0.1` | 1 use (generator default); no component reads it |
| `--blur-bar` | 12px | The open menu (`.navbar`) and the top bar from 1024px (`.navbar-mobile-top`), the byline, the table of contents from 700px (15 uses); the modal backdrop (derived) |
| `--blur-bar-mobile` | 16px | The top bar below 1024px (`.navbar-mobile-top`) |
| `--blur-deep` | 24px | Declared by the sheet (2 uses); no component reads it |

**Materials.** A translucent ground always blurs what it covers, and fill and blur travel together. One family, the **bar**, in four uses; there is no glass.

| Material | Fill | Blur | For | Origin |
|---|---|---|---|---|
| Bar | `--ground-bar` (`--ground` at `--tint-bar`, 0.8) | `--blur-bar` | The open menu `.navbar`; the bookmark `.bookmark-panel` from 700px | canonical |
| Top bar | `--ground-bar-mobile` (`--ground` at `--tint-bar-deep`, 0.85) | `--blur-bar-mobile` below 1024px, `--blur-bar` from 1024px | The top bar `.navbar-mobile-top`, at every width | arbitrated (the sheet 0.9, the page 0.85) |
| Deep bar | `--ground` at `--tint-bar-deep` (0.85) | `--blur-bar` | The source's author bar; no component reads it since the article left the system (2026-10-23) | canonical |
| Veil | `--scrim` (the bar's fill) | `--blur-bar` | The page behind a `.modal` | derived |

**Rules.**
- A fill without its blur, a blur without its fill, or a fill and a blur from two rows is off-system.
- The bar sits on `--z-bar`; it is the one surface that stays on top while the page scrolls.
- `--blur-deep` is declared by the sheet and read by no component: do not use it until a component needs it.
- The docs site prints the values from the tokens, never typed: the tiles of § Shadow read them as the page loads.

## Shapes

### Radius

Eight values, all in the sheet, all but one seen on the page. **The site is square.** Rounding appears in four places only: circles (people, the timeline disc, round icon buttons), form fields (softer as the screen grows), interaction feedback (a gallery card or an image under the pointer), and the loading skeleton. Measured on seven pages at 1440 and 375px (2026-10-20); on the home 479 instance rules set `border-radius: 0 !important`, so a component sheet's radius is not evidence that it renders.

| Token | Px | Rules | Rendered (2026-10-20) | In the sheet only |
|---|---|---|---|---|
| `--r-none` | 0 | 3 469 | **Every surface at rest**: buttons, cards, images, the timeline card | — |
| `--r-xs` | 2 | 48 | The image on focus and press | The language dropdown on focus (the switch never renders) |
| `--r-sm` | 4 | 6 | The loading skeleton | H1 focus edge |
| `--r-md` | 6 | 28 | **Every field** below 1024px | — |
| `--r-lg` | 8 | 38 | The gallery card in hover below 700px; the site's textarea from 700px (the system squares it) | Timeline card |
| `--r-xl` | 12 | 29 | The gallery card in hover from 700px; input and select from 1024px | — |
| `--r-2xl` | 16 | 7 | The site's textarea from 1024px (the system squares it; allow-listed) | Timeline card ≥1024px |
| `--r-full` | 9999 | 175 | The avatar, the timeline disc, the share and back-to-top buttons; the chip (derived) | The buttons under `data-shape="pill"` (the sheet draws `.basic-main`, `.basicfull-main`, `.accentfull-main` as pills; the page renders them square), success message, progress track |

### Tints and opacity

Every alpha the sheet applies.

| Token | Value | Use |
|---|---|---|
| `--tint-faint` | 0.05 | Image well, stacked card hover; the alert's wash |
| `--tint-fill` | 0.1 | Stacked card pressed; the raised wash |
| `--tint-text-dim` | 0.4 | 1 text; `--opacity-disabled` |
| `--tint-text-soft` | 0.6 | Card media at rest (`opacity: 0.6`, 15), 2 texts |
| `--tint-bar` | 0.8 | Header bar, TOC panel; the scrim |
| `--tint-bar-deep` | 0.85 | The byline bar |
| `--tint-idle` | 0.7 | TOC entries not in view (article page) |
| `--tint-edge` | 0.3 | The round button's edge (`--border-soft`, rendered) |
| `--tint-veil` | 0.2 | The back-to-top fill, black at 0.2 (`--float-fill`, rendered) |
| `--tint-bar-solid` | 0.9 | Mobile top bar |

### Border width

| Token | Px | Uses | Use |
|---|---|---|---|
| `--bw-1` | 1 | 51 | Inputs, article card, accordion row, timeline card (base); every hairline of the derived set |
| `--bw-2` | 2 | 111 | **Every bordered button**, the stacked card, timeline card ≥1024px; the focus ring; the error edge |
| `--bw-4` | 4 | 3 | The stacked card at rest; the alert's start edge |

### Focus

Derived. The source has no `outline`, `outline-offset` or ring on any element; `:focus` on a button inverts the fill and nothing marks focus on a field (§ Accessibility, known issue 3). `theme.css` draws one ring on every focusable element, on `:focus-visible` only:

| Token | Resolves to | Use |
|---|---|---|
| `--focus-width` | `--bw-2` | The ring's width — the button edge's |
| `--focus-offset` | `--s-0-5` | 2px off the box |
| `--focus-ring` | `--accent` | 5.09 : 1 on the ground |

The pointer keeps the source's own treatment (`:focus` inverts the button). The ring is global, so no component restates it.

### Size

No icon or width token exists in the source: the sheet has no `svg` or `.icon` rule. `--nav-size` (44px) is the one target size and the derived set uses it as the touch floor of a dismiss, a close and a pagination link. Component boxes are content-sized; fixed heights are the progress track (`--s-8`), the avatar (`--s-8` · `--s-10` · `--s-16`), the timeline disc (`--s-10`) and the skeleton parts.

#### Size index

| Component | Box | Padding | Type | Radius | Border |
|---|---|---|---|---|---|
| `.btn` `.btn-primary` | content | `--s-2 --s-6` | `--t-btn` 700 | `--r-none` | `--bw-2` accent |
| `.btn-filled` | content | `--s-2 --s-4 --s-2 --s-6` | `--t-btn` 700 | `--r-full` | `--bw-2` accent |
| `.btn-sm` | content | `--s-0-5 --s-3-5` (the ghost keeps its own) | `--t-btn-sm` 700 · `--lh-btn-sm` | the type's | the type's |
| `.btn-lg` | content | md below 700px · `--s-2 --s-8 --s-2 --s-10` · `--s-2 --s-10 --s-2 --s-12` ≥1024 (the ghost keeps its own) | md · `--font-xl` 700 ≥700 · `--font-2xl` 600 ≥1024 | the type's | the type's |
| `.btn-ghost` | content | `--s-2 0` | the size's | `--r-none` | none |
| `.input` | width 100 % | `--s-4` | `--t-lead` 300 (`--font-md` 400 ≥1024) | `--r-md` (`--r-xl` ≥1024) | `--bw-1` accent (`--bw-2` ≥1024) |
| `.textarea` `.select` | width 100 % | `--s-2` · select `--s-4 --s-12 --s-4 --s-5` | `--t-lead` 400 · `--t-body` 400 | `--r-none` (authored; the site's 6 · 8 · 16px on record) | `--bw-1` accent |
| `.card` | content | `0` (`--s-2` ≥1024) | — | `--r-none` | none |
| `.card-timeline` | content | `--s-3 --s-3 --s-2` (`--s-6 --s-8` ≥1024) | — | `--r-none` (rendered; the sheet's 8 / 16px never show) | `--bw-1` (`--bw-2` ≥1024) accent |
| `.card-stacked` | content | `--s-4` (`--s-2` ≥700 · `--s-4` ≥1024) | — | `--r-lg` (`--r-none` ≥1024) | `--bw-2` bone (accent ≥700) |
| `.card-article` | content | `--s-4` | — | `--r-none` | `--bw-1` ink + `--sh-hard` |
| `.navbar` | width 100 % | `0 --s-2` (`--s-10 --s-2` ≥700) | — | `--r-none` | none |
| `.section` | width 100 % | `--s-6 --s-4` (`--s-20 --s-16` ≥1024) | — | — | — |
| `.progress-track` | height `--s-8` | — | — | `--r-full` | — |
| `.badge` | content | `--s-0-5 --s-2` | `--t-small` 700 | `--r-none` | `--bw-1` accent |
| `.chip` | content | `--s-1 --s-3` (with the dismiss `--s-1 --s-2 --s-1 --s-3`, gap `--s-2`) | `--t-btn-sm` 700 mono uppercase | `--r-full` | `--bw-1` ink |
| `.alert` | width 100 % | `--s-4 --s-6` | `--t-body` 300 | `--r-none` | `--bw-1` ink, `--bw-4` start |
| `.toast` | ≤ `--content-max-narrow` / 2 | `--s-4 --s-4 --s-4 --s-6` | `--t-body` | `--r-none` | `--bw-2` ink + `--sh-hard` |
| `.modal` | ≤ `--content-max-form` | `--s-6` per part | `--t-body` 300 | `--r-none` | `--bw-2` accent + `--sh-hard` |
| `.tooltip` | content | `--s-1 --s-2` | `--t-small` mono | `--r-none` | none |
| `.popover` | content, ≤ `--s-72` | `--s-4` | `--t-small` 400 | `--r-none` | `--bw-1` accent, no shadow |
| `.tab` | content | `--s-2 --s-4` | `--t-btn-sm` 700 | `--r-none` | `--bw-2` bottom |
| `.avatar` | `--s-10` (`--s-8` · `--s-16`) | — | `--t-small` 700 | `--r-full` | none; in a group each is cut where the next sits, `--bw-2` gap, no stroke |
| `.btn-round` | 38px circle (`.is-float` `--s-10`) | `0` | icon `--s-5` | `--r-full` | `--bw-1 --border-soft` (`.is-float` none) |
| `.btn-icon` | `--nav-size` | `0` | icon `--s-5` | `--r-none` | `--bw-2` accent |
| `.pagination-link` | ≥ `--nav-size` | `--s-1 --s-2` | `--t-btn-sm` 700 | `--r-none` | `--bw-2` transparent |

## Components

Every component maps 1:1 to a class in `styles/components.css`. **Reuse classes; do not reinvent components.** The registry is the closed list: a class not in it is a part of a listed component or does not exist.

### § 3.0 Component registry

| State | Meaning |
|---|---|
| `specified` | Spec in this file; measured from a rule with a clear modal value, or built from the tokens with its states declared |
| `css-only` | Shipped in `components.css` from a thin source rule (n=1, or a generator default); use as-is, do not extend |
| `role` | A type role: a class that gives text its voice (face, size, weight, colour). Placed by markup inside a component or a container; no page, no anatomy, no states of its own (§ Typography · Type roles) |
| `rule` | A container: places components and draws nothing (§ Layout · Containers) |
| `off-system` | Does not exist. Stop and ask |

| Component | Classes | State | Origin | Source family |
|---|---|---|---|---|
| Button | `.btn` · `.btn-primary` `.btn-filled` `.btn-ghost` · `.btn-sm` `.btn-lg` · `.on-accent` | specified | arbitrated · authored (one shape per page; one text type) | `button-main` (n=28) · `basic-main` · `basicfull-main` · `accentfull-main` · `no-borders---negative-main` · `basic---orange-icon-main` · `basic---small---white-main` · cards `*-buttonsecondary` |
| Type roles | `.h1` `.h2` `.h3` `.eyebrow` `.eyebrow-mono` `.kicker` · `.lead` `.is-accent` `.text` `.text-small` `.text-muted` `.caption` `.caption-mono` · `.quote` `.pull-quote` `.serif` · `.kpi-value` `.stats-value` `.kpi-trend` `.kpi-comparison` `.stats-label` `.stats-icon` | role | arbitrated (headings, lede) · canonical (quote) · mentioned · authored (the figures, fix 2) | `headings-main` (n=36) · cards `*-title` `*-before_title` `*-after_title` · `cs-eyebrow-mono-accent-main` · `paragraph-main` (n=13) · `*-paragraph` · `*-image_caption` · `cs-caption-mono-main` · `quotes---centered-main` · `cs-pull-quote-main` · `cardslist-right-cards-paragraph` · `data-viz_*` values and labels · § Typography · Type roles |
| Link | `.link` | specified | canonical | `basic-white---full` `a` (the article body) |
| Bookmark | `.bookmark` `.bookmark-panel` `.bookmark-title` `.bookmark-list` `.bookmark-item` `.is-sub` `.bookmark-link` | specified | canonical (rendered 2026-10-23) · arbitrated (the widening's duration, the current rule's colour, the hover seen by the owner) | `contentlong-form-toc_*` · `.toc-share` |
| Avatar | `.avatar` `.avatar-sm` `.avatar-lg` `.avatar-img` | specified | canonical (round, the byline image) · derived (sizes, ink initials, group) | `contentauthor-information-*-image` |
| Breadcrumb | `.breadcrumb` `.breadcrumb-sep` | specified | canonical | article page `main` trail |
| Rotator | `.rotator` `.rotator-list` `.is-2` `.is-3` `.is-4` `.is-5` `.is-6` `.is-7` `.is-8` | specified · a11y warning | canonical · authored (reduced motion, L9) | `.animate-text-slide-N` (N = 2 … 8) |
| Button · round (Icon only) | `.btn-round` `.is-float` `.is-filled` | specified | canonical | article TOC `[data-toc-share-button]` · the back-to-top button (rendered) |
| Button · icon (Icon only) | `.btn-icon` | specified | derived | — (the square sibling of the round button, built from `.btn-primary`) |
| Card | `.card` `.card-eyebrow` `.card-title` `.card-kicker` `.card-body` `.card-media` `.card-caption` `.card-heading` `.card-text` · `.card-ruled` | specified | canonical | `cards-*` `cardslist-*` (1 348 + 996 rules) |
| Timeline | `.card-timeline` `.card-timeline-num` | specified | arbitrated (square as rendered) | `cardstimeline-*` |
| Card · numerals | `.card-numeral-num` | specified | canonical | `cardsnumerals-*` |
| Card · stacked | `.card-stacked` | specified | canonical | `cardsstacked-*` |
| Card · gallery | `.card-gallery` `.card-gallery-media` `.card-gallery-text` `.card-gallery-lead` `.card-gallery-title` | specified | arbitrated (as rendered on the home: title by its utilities, hover radius) | `cardsgallery-*` |
| Card · article | `.card-article` | css-only (n=1) | canonical | `cardsarticles-slider-cards-card` |
| Accordion | `.card-accordion` `.card-accordion-icon` | css-only (n=1) | canonical (the `<details>` behaviour is derived) | `cardsaccordion-*` |
| Input · textarea · select | `.field` `.label` `.label-sm` `.help` `.is-error` `.input` `.input-strong` `.textarea` `.textarea-wrap` `.textarea-count` `.is-full` `.textarea-status` `.select` `.select-label` `.select-help` | specified | authored (input and select radius 0: visual coherence) · arbitrated (textarea radius as rendered) · derived (error, disabled) · authored (the textarea: no grip, grows, optional count) | `input-text-basic-*` · `basic-input-text-*` · `textarea-basic-*` · `basic-select-*` |
| Select · listbox | `.select-wrap` `.select-trigger` `.select-value` `.select-menu` `.select-option` `.select-check` `.is-active` | specified | authored over the arbitrated select (visual coherence, the owner, 2026-10-23): the source opens the browser's native list | `.basic-select-input` |
| Text input · search | `.search-field` `.search-icon` `.search-input` | specified | derived (the album's own search bar, shown as a variant; the owner, 2026-10-23) | — |
| Checkbox · Radio | `.check` `.radio` `.check-option` `.radio-option` `.check-help` `.radio-help` | css-only (native glyph, `accent-color` derived) | canonical | `checkbox-basic-*` · `radio-basic-*` |
| Header / Nav | `.navbar-mobile-top` `.nav-brand` `.nav-end` `.nav-lang` `.nav-lang-chevron` `.nav-lang-group` `.nav-lang-menu` `.nav-lang-item` `.nav-toggle` · `.navbar` `.nav-link` `.navbar-mobile-menu` | specified | canonical · derived (the brand set as text) | `header-*` |
| Footer | `.footer` `.footer-top` `.footer-start` `.footer-brand` `.footer-brand-lead` `.footer-brand-name` `.footer-brand-tag` `.footer-find` `.footer-nav` `.footer-link` `.footer-bottom` `.footer-social` `.footer-social-link` `.footer-legal` | specified | canonical (rendered 2026-10-23, three widths) | `footer-*` · the lockup `carlofrinolli-logo-footer.svg` set as text |
| Notice bar | `.notice` `.notice-text` `.notice-title` `.notice-body` `.notice-actions` `.notice-scrim` `.notice-reopen` | specified | canonical (rendered 2026-10-23) | `cookie_banner-*` (injected with the bar) · `cookie-banner-title---dark-main` |
| Crawler | `.crawler` `.crawler-track` `.crawler-text` `.crawler-hover` `.crawler-links` `.crawler-link` `.crawler-social` `.crawler-social-link` | specified · a11y warning | canonical (rendered 2026-10-23) · authored (pause under the pointer) | `banner-*` (the home's strip) · `ekm-loop` |
| Progress | `.progress` `.progress-track` `.progress-fill` `.progress-label` `.progress-value` | css-only (generator default, raw px; applied fix § Accessibility) | mentioned · authored (fix 2) | `data-viz_progress` |
| Containers (rules) | `.section` `.section-ground` `.section-tall` `.section-hero` `.is-centered` `.media-well` · `.card-grid` `.card-gallery-grid` `.card-actions` · `.btn-round-row` · `.avatar-group` · `.toast-region` · `.skeleton-stack` · `.table-scroll` · `.kpi` `.stats` `.kpi-title` `.stats-title` `.is-ink` `.kpi-grid` `.stats-grid` · `.progress-block` `.progress-title` · `.notice-layer` | rule | as the family they place | § Layout · Containers |
| Badge | `.badge` `.badge-filled` `.badge-accent` `.badge-muted` | specified | derived | — |
| Chip | `.chip` `.chip-dismiss` | specified | derived (the pressed chip inverts) | — |
| Alert | `.alert` `.alert-title` `.alert-body` `.alert-success` `.alert-danger` `.alert-warning` | specified | derived | — |
| Toast | `.toast` `.toast-body` `.toast-dismiss` `.toast-success` `.toast-danger` | specified | derived | — |
| Modal | `.modal` `.modal-head` `.modal-title` `.modal-body` `.modal-foot` `.modal-close` | specified | derived | — |
| Drawer | `.drawer` | specified | derived (the modal anchored to the end side; owner approval 2026-12-02) | — |
| Tooltip | `.tooltip-wrap` `.tooltip` | specified | derived | — |
| Popover | `.popover` `.popover-title` `.popover-body` | specified | derived | — |
| Switch | `.switch` | specified | derived · authored (the owner asked; the album's slot 13) | — |
| Slider | `.slider` `.slider-head` `.slider-value` `.slider-input` `.slider-scale` | specified | derived · authored (the owner asked; the album's slot 14) | — |
| Swatch | `.swatch` `.swatch-tile` `.is-row` `.swatch-tile-fill` `.swatch-tile-meta` `.swatch-tile-name` `.swatch-tile-hex` | specified | derived | — |
| Tabs | `.tabs` `.tab` `.tab-panel` | specified | derived | — |
| Table | `.table` `.is-num` | specified | derived | — |
| Skeleton | `.skeleton-line` `.is-short` `.skeleton-circle` `.skeleton-block` | specified | canonical (shape, pulse) · authored (fill, L10) | — |
| Loader | `.loader` `.loader-mark` `.loader-label` `.loader-lg` `.loader-xl` | specified | derived · authored (the owner asked; the album's slot 24) | — |
| Divider | `.divider` `.divider-vertical` `.divider-label` | specified | derived | — |
| Pagination | `.pagination` `.pagination-list` `.pagination-link` `.pagination-gap` | specified | derived | — |
| Date picker | — | specified | derived (the native date field in `.input`, a composition with no class of its own; owner approval 2026-12-02) | — |
| Empty state | — | specified | derived (`.section.is-centered` + `.h3` + `.text` + one button, a composition with no class of its own; owner approval 2026-12-02) | — |
| Stepper · File upload | — | off-system | — | Not in the source, not derived in v1.0.0; postponed by the owner 2026-12-02 until a flow needs them |

**Counts.** 25 evidenced families (151 classes: canonical or arbitrated, including the Article family from the second evidence, the avatar and breadcrumb it confirmed, the rotator read off the running home page, the round button and the skeleton the rendered pages show), 14 derived families (55 classes). 213 classes in `components.css`; the gate (check d) holds this table and the stylesheet to the same set.

**Closure clause.** A component not listed is `off-system`. The source's product, linktree, podcast, airbnb, marquee and location-map families are page-specific content blocks and are not transcribed.

### § 3.0.1 State grammar

Same six columns everywhere. Value cells take tokens, `—` (unchanged from default), `native`, `none` or `transparent`.

**Closed state vocabulary.** `default` · `hover` · `focus` · `focus-visible` · `active` · `selected` · `current` · `open` · `disabled` · `error`. The source writes `:focus` (393 rules) and never `:focus-visible`; it has **no** `disabled`, `checked`, `selected`, `error` or `loading` rule (411 `:hover`, 393 `:focus`, 388 `:active`, 0 `disabled`). The rows the source lacks are derived and say so. `focus-visible` is the global ring of `theme.css` and is not repeated per row. `selected` is mirrored by `aria-pressed` or `aria-selected`; `current` by `aria-current`; `open` by the `open` attribute of a `<details>`; `error` by `aria-invalid`; `disabled` by the `disabled` attribute or `aria-disabled`.

#### State index

| Component | State | Background | Border | Foreground | Ring | Other |
|---|---|---|---|---|---|---|
| `.btn` `.btn-primary` | default | transparent | `--bw-2 --border-accent` | `--accent` | — | `--r-none` · gap `--s-2` |
| `.btn` `.btn-primary` | hover | — | `--border` | `--ink` | — | gap `--s-6` — the icon moves away |
| `.btn` `.btn-primary` | focus | `--accent` | `--border-accent` | `--ink-on-accent` | `--focus-ring` (focus-visible) | gap `--s-6` · the fill inverts |
| `.btn` `.btn-primary` | active | — | `--border-accent-2` | `--accent-2` | — | |
| `.btn` (every variant) | disabled | — | — | — | none | `opacity --opacity-disabled` · `cursor: not-allowed` (derived) |
| `.btn-round` `.btn-icon` `.link` | disabled | — | — | — | none | `opacity --opacity-disabled` · `cursor: not-allowed` (as `.btn`, derived; `aria-disabled="true"` on a link, its click stopped by the page) |
| `.btn-filled` | default | `--accent` | `--bw-2 --border-accent` | `--ink-on-accent` | — | `--r-full` |
| `.btn-filled` | hover · focus | transparent | — | `--accent` | — | padding-right `--s-4` · focus gap `--s-10` — the fill drains |
| `.btn-filled` | active | transparent | `--border` | `--ink` | — | |
| `.btn-ghost` | default | transparent | none | `--ink` | — | the size's type |
| `.btn-ghost` | hover | — | — | `--accent` | — | gap `--s-4` |
| `.btn-ghost` | focus | — | — | `--accent` | — | gap `--s-2` |
| `.btn-ghost` | active | — | — | `--accent-2` | — | gap `--s-2` |
| `.btn-ghost.on-accent` | default · hover · focus · active | — | — | `--ink-on-accent` | — | on an accent surface; held in every state (owner approval 2026-12-02) |
| `.btn-primary.on-accent` | default | transparent | `--bw-2 --ink-on-accent` | `--ink-on-accent` | — | on an accent surface (the notice bar) |
| `.btn-primary.on-accent` | hover · focus | transparent | `--border` | `--ink-on-accent` | `--focus-ring` in `--ink-on-accent` (focus-visible) | the page's hover, the text held (owner approval 2026-12-02); the accent fill of `.btn:focus` would vanish on the accent |
| `.btn-ghost.btn-lg` | hover | — | — | `--accent` | — | gap `--s-8` ≥1024 |
| `.h1` | hover | — | — | `--accent` | — | a linked title |
| `.h1` | focus | — | `--bw-1 --border-accent` | — | — | `--r-sm` (`--r-md` ≥700) |
| `.card` | default | transparent | none | — | — | `--r-none` · no hover rule |
| `.card-stacked` | default | transparent | `--bw-2 --border` (`--border-accent` ≥700) | — | — | `--r-lg` (`--r-none` ≥1024) · no hover, no press: the journal draws none |
| `.card-gallery` | default | `--surface-raised` | none | `--ink` · title `--accent` | — | `--r-none` |
| `.card-gallery` | focus | `--surface-raised` | — | — | — | `--r-lg` (`--r-xl` ≥700 · `--r-none` ≥1024) · no press state: the sheet's `:active` is unproven on a device |
| `.card-accordion` | open | — | — | icon `--accent` | — | icon rotates 45° (derived) |
| `.media-well` | hover · focus · active | — | — | — | — | `--r-xs` |
| `.input` `.textarea` `.select` | default | transparent | `--bw-1 --border-accent` | `--ink` | — | `--r-none` (authored) · no hover rule |
| `.input` `.textarea` `.select` | error | — | `--bw-2 --danger` | — | — | `aria-invalid` + `.help.is-error` (derived); the hue is the accent, the width carries the state |
| `.input` `.textarea` `.select` | disabled | — | — | — | — | `opacity --opacity-disabled` · `cursor: not-allowed` (derived) |
| `.check-option` `.radio-option` | default | — | — | `--ink` | — | glyph `native`, `accent-color --accent` · uppercase |
| `.nav-link` | hover · focus | — | — | `--accent` | — | |
| `.nav-toggle` | open (`aria-expanded="true"`) | — | — | `--ink` | — | the two bars turn ±45° into an X |
| `.badge` | default | transparent | `--bw-1 --border-accent` | `--accent` | — | static: no hover or focus |
| `.badge-filled` | default | `--accent` | `--border-accent` | `--ink-on-accent` | — | |
| `.badge-accent` | default | transparent | `--border-accent-2` | `--accent-2` | — | |
| `.badge-muted` | default | transparent | `--ink-faint` | `--ink-muted` | — | |
| `.chip` | default | transparent | `--bw-1 --border` | `--ink` | — | `--r-full` |
| `.chip` | hover | — | `--border-accent` | `--accent` | — | |
| `.chip` | active | — | `--border-accent-2` | `--accent-2` | — | |
| `.chip` | selected | `--accent` | `--border-accent` | `--ink-on-accent` | — | `aria-pressed="true"` · the inversion (5.09 : 1) |
| `.alert` | default | `--surface-wash` | `--bw-1 --border` · `--bw-4` start | `--ink` | — | static |
| `.alert-success` | default | `--accent-2` × `--tint-faint` | `--success` | title `--success` | — | |
| `.alert-danger` | default | `--accent` × `--tint-faint` | `--danger` | title `--danger` | — | |
| `.alert-warning` | default | `--vermilion-100` × `--tint-faint` | `--warning` | title `--warning` | — | |
| `.toast` | default | `--ground` | `--bw-2 --border` | `--ink` | — | `--sh-hard` · `--z-overlay` |
| `.toast-dismiss` | hover · active | — | — | `--accent` · `--accent-2` | — | `--nav-size` target |
| `.modal` | default | `--ground` | `--bw-2 --border` | `--ink` | — | `--sh-hard` · backdrop `--scrim` under `--blur-bar` |
| `.drawer` | default | `--ground` | `--bw-2 --border` on the start side only | `--ink` | — | the modal's, anchored to the end side · `--s-72` + `--s-16` wide, full height · no `--sh-hard` |
| `.modal-close` | hover · active | — | — | `--accent` · `--accent-2` | — | `--nav-size` target |
| `.tooltip` | default | `--ink` | none | `--ground` | — | hidden; shown on hover and focus-within of `.tooltip-wrap` |
| `.popover` | open | `--ground` | `--bw-1 --border-accent` | `--ink` | — | `[popover]`: light dismiss and Escape by the browser · `--z-overlay` |
| `.tab` | default | transparent | `--bw-2 transparent` bottom | `--ink-muted` | — | on a `--bw-1 --ink-faint` rail |
| `.tab` | hover | — | — | `--ink` | — | |
| `.tab` | active | — | — | `--accent-2` | — | |
| `.tab` | selected | — | `--border-accent` bottom | `--accent` | — | `aria-selected="true"` |
| `.table` row | hover | `--surface-wash` | — | — | — | |
| `.avatar` | default | `--surface-raised` | none | `--ink` | — | `--r-full` · static · in a group: masked, not stroked |
| `.btn-round` | default · hover | transparent · `--surface-raised` | `--bw-1 --border-soft` | `--ink` | `theme.css` ring | `--r-full` |
| `.btn-round.is-float` | default · hover | `--float-fill` · `--float-fill-hover` | none | `--ink` | `theme.css` ring | fixed, `--z-float` |
| `.btn-round.is-filled` | default · hover | `--accent` | none | `--ink` · hover `--ink-on-accent` | `theme.css` ring | `--s-12`, `--sh-lift` · the cookie button |
| `.btn-icon` | default | transparent | `--bw-2 --border-accent` | `--accent` | — | hover `--border` `--ink` · focus `--accent` fill `--ink-on-accent` · active mint |
| `.skeleton-*` | loading | `--surface-raised` | none | — | — | `--r-sm` (circle `--r-full`) · pulse `--d-pulse` |
| `.pagination-link` | default | transparent | `--bw-2 transparent` | `--ink` | — | ≥ `--nav-size` |
| `.pagination-link` | hover | — | `--border-accent` | `--accent` | — | |
| `.pagination-link` | active | — | `--border-accent-2` | `--accent-2` | — | |
| `.pagination-link` | current | `--accent` | `--border-accent` | `--ink-on-accent` | — | `aria-current="page"` |
| `.pagination-link` | arrow | transparent | `--bw-2 transparent` | `--ink` | — | `rel="prev"` · `rel="next"`; absent on the first / last page |
| `.select-option` | hover · active | — | — | `--accent` | — | keyboard active = `.is-active` |
| `.select-option` | selected | — | — | `--accent-2` · 700 | — | check shown |
| `.select-trigger` | open | — | `--border-accent` | — | — | chevron turns 180° |
| `.bookmark-link` | default | — | — | `--ink` at `--tint-idle` | — | row `--s-10` (`--s-12` ≥1024) |
| `.bookmark-link` | hover | — | — | `--accent` · opacity 1 | — | seen by the owner |
| `.bookmark-link` | current | — | `--bw-1` start rule, `--accent-2` | `--accent-2` · 700 | — | `aria-current="true"` |
| `.breadcrumb a` | hover | — | — | `--accent` | — | underline |
| `.breadcrumb` | current | — | — | `--ink` | — | `aria-current="page"` |

**Rules of the grammar:**
- A state not listed is not styled.
- The `focus` row on an evidenced button is a **fill inversion**: the source has no ring. The ring is the `theme.css` `:focus-visible` outline, on every focusable element, so the keyboard sees both.
- `disabled` is one treatment for every control (§ 12 of `components.css`): `--opacity-disabled` and the no-entry cursor (`cursor: not-allowed`) on the control and its label. Pointer events stay on, or the cursor would never show; a disabled control does not act natively, and a link marked `aria-disabled="true"` has its click stopped by the page. The round button, the icon button and the link take it as the button does (owner approval 2026-12-02).
- Motion is not repeated here: every state change rides `--d-quick` · `--ease-standard` on `all` (§ Motion).

### Button

**Usage**

*Use it when*
- Any action on the current page: submit, open, apply. The default is the outline square.
- The one affirmative action of a form or a banner → `.btn-filled`.

*Use something else when*
- Going to another page from running text → a plain `<a>` in the accent (`theme.css`).
- A secondary action inside a card → `.btn-ghost .btn-lg` (the text button with its arrow; it grows from 1024px and opens its gap).

```html
<a class="btn btn-primary" href="/work">See the work</a>
<a class="btn btn-primary" href="/work">See the work</a>
<button class="btn btn-filled" type="submit">Send</button>
<button class="btn btn-primary btn-lg" type="button">Get in touch</button>
<button class="btn btn-ghost" type="button">Read more</button>
<a class="btn btn-ghost" href="/notes">All notes</a>
<button class="btn btn-primary btn-sm" type="button">Tag</button>
<button class="btn btn-ghost btn-sm" type="button">Dismiss</button>
<button class="btn btn-primary" type="button" disabled>Unavailable</button>
```

| Variant | Background | Border | Text | Source |
|---|---|---|---|---|
| `.btn-primary` | transparent | `--bw-2` accent | `--accent` | `.button-main` n=28 — the most-shared button key, the base |
| `.btn-filled` | `--accent` | `--bw-2` accent | `--ink-on-accent` | `.basicfull-main` n=4 — a pill in the sheet, square on the page; square here, pill under `data-shape="pill"` |
| `.btn-ghost` | transparent | none | `--ink` | `.no-borders---negative-main` n=2 · `.basic---no-borders-main` n=3 · `.basic---orange-icon-main` n=3 · cards `*-buttonsecondary` (n-weight 62): one text button, drawn twice in the sheet (with and without its icon); authored as one type, the icon optional |

**Parts.** Label (Space Mono `--t-btn` 700 uppercase `--tr-snug` `--lh-btn`) · edge (`--bw-2 --border-accent`) · box (padding `--s-2 --s-6`, gap `--s-2`) · shape (`--r-none`; `--r-full` for every button with a box under `data-shape="pill"`) · motion (`--transition-all`) · focus (the `theme.css` ring).

**Rules:**
- **The base is the primary.** `.btn-primary` restates `.btn` (transparent, accent edge, square) so the variant holds whatever the class order. `.btn-filled` is the fill; it is not the default.
- **The hover opens the gap; the label stays.** The icon is Material's arrow_forward, filled, at `--s-6`. Only the icon moves: the box grows at its end edge (a negative end margin equal to the gap's growth keeps the label and the layout still, authored 2026-10-22). Every bordered button grows its icon gap on hover (`--s-2` → `--s-6` on the primary; `--s-4` on the ghost, `--s-8` on `.btn-ghost.btn-lg` from 1024px; `--s-10` on the filled button's focus). This is the system's signature move (20 of 35 hover rows on secondary buttons change `gap`).
- **Focus inverts; the filled drains.** `:focus` on the primary fills with the accent and sets the text to the ground colour; on `.btn-filled` the fill drains and the text turns accent. `:focus-visible` adds the ring (§ Focus).
- **Press turns mint.** `:active` sets edge and text to `--accent-2` on every outlined and ghost button.
- **One shape per page, square by default (authored, 2026-10-22; the owner: square by default, pill and square never mix).** The rendered site squares every instance; the component sheet draws the filled button and `.basic-main` as pills. Square is the default. `<html data-shape="pill">` rounds every button with a box at once (primary, filled, the icon button); there is no per-button shape, so square and pill never meet on a page (rule L14). The round button (`.btn-round`) is a circle in both: it is the site's icon control, not a shape of the text button. No token changes value. Replaces the two versions of 2026-10-20, where the pill default rounded the filled button beside a square primary, and `.btn-pill`, retired.
- **One size scale for every type (authored, 2026-10-21).** sm · md · lg, as amaca; checked against nine libraries of the compiler corpus, where size is always its own axis. md is `.btn`. A size changes measures only: the sheet's small button carried an ink label and a pill, neither travels with `.btn-sm`. `.btn-lg` is the outline the site renders (`.basic-main`): md below 700px, `--font-xl` from 700, `--font-2xl` 600 from 1024.
- **Labels never break** (`white-space: nowrap`, authored).
- Width is `100%` in the source on every button key; the host container decides the rendered width [INFERRED: the generator's default].
- `disabled` is the attribute, read as `:disabled`; `aria-disabled="true"` on a link. One treatment, § 12.

**Variants.**
- `type` — `.btn-primary` (default) · `.btn-filled` · `.btn-ghost` (text, the icon optional)
- `shape` — square (default) · pill, page-wide only: `data-shape="pill"` on `<html>`, or on a container that holds the whole page
- `size` — `.btn-sm` · md (default) · `.btn-lg`, the same scale for every type
- `surface` — on the ground (default) · `.on-accent` (a ghost on an accent surface)
- On an accent surface, hover and focus keep the text in `--ink-on-accent` (5.09 : 1), not the page's bone (3.35 : 1, below 1.4.3 at button size). The owner prefers light on the orange; this exception was approved because at button size light cannot pass (owner approval 2026-12-02). The edge still turns to the bone: an edge is non-text, 3 : 1 is enough.

**Do / Don't.** Do keep the label uppercase Space Mono 700 and let hover open the icon gap. Don't fill a button to make it important: the outline square is the primary; don't add a second fill colour.

### Card

```html
<article class="card">
  <p class="card-eyebrow eyebrow">2024 · Research</p>
  <h3 class="card-title h3">Title</h3>
  <p class="card-kicker kicker">Client</p>
  <img class="card-media" src="…" alt="…">
  <p class="card-caption caption">Caption</p>
  <p class="card-body text-small">Body.</p>
  <div class="card-actions"><a class="btn btn-primary" href="…">Open</a><a class="btn btn-ghost btn-lg" href="…">Details</a></div>
</article>
```

**Rules.**
- The default card is **flat**: transparent, no edge, `--r-none`, margin `--s-2 0 --s-6`, no hover rule (23 of 24 keys). Cards are separated by the grid (`--s-16 --s-8`), not by a surface.
- Parts, top to bottom: eyebrow · title · kicker · media · caption · body · actions. The media rests at 60 % opacity (`--tint-text-soft`, 16 rules) and transitions.
- `.card-grid` lays cards on `--s-16 --s-8` of gap; two columns from 700px and three from 1024px are derived from the modal card widths of the 12-column grid (33.3333 %, 25 %).
- `.card-actions` is a wrapped flex row, gap `--s-6`, margin `--s-8 0 --s-neg-6`: the negative bottom margin pulls the following block up by one actions row.
- **Numerals** (`.card-numeral-num`): a 3xl Space Mono figure in the accent, `--tr-caps-wide`, with a right rule whose width the source leaves empty (§ GAPS).
- **Stacked** (`.card-stacked`, the journal's list card, rendered 2026-10-22): a `--bw-2` edge, bone with `--r-lg` on a phone, accent from 700px, square from 1024px; padding `--s-4` · `--s-2` ≥700 · `--s-4` ≥1024. No hover and no press: the variant on the page has none. The sheet's 4px ink edge with a hover that thins and rounds it belongs to a variant no page renders, and is dropped.
- **Gallery, the work tile** (`.card-gallery`, rendered on the home 2026-10-22): the card the site leads with. An `<a>` that is the whole tile, on the 10 % wash (`--surface-raised`) at every width; the picture (`.card-gallery-media`) on top, then `.card-gallery-text`: a lead in Open Sans with the tags as a `<strong>` line in capitals (`.card-gallery-lead`), and the title in Space Mono 400, accent (`.card-gallery-title`: `--font-lg`, `--font-xl` ≥700, `--font-2xl` ≥1024, from the rendered 20 · 24 · 32px of its utilities). Padding `--s-2` · `--s-3` ≥700 · `--s-4` ≥1024. Hover and focus round it `--r-lg` (`--r-xl` ≥700); from 1024px it stays square and hover lifts the wash. No press state: the sheet declares one, but it is unproven on a device, so it is not carried. The picture keeps its size: the sheet's 90 % hover width on the image never renders. The grid that holds the tiles is a container rule, `.card-gallery-grid` (§ Layout · Containers).

```html
<div class="card-gallery-grid">
  <a class="card-gallery" href="/case-study/one" aria-labelledby="one-lead one-tags one-title">
    <img class="card-gallery-media" src="cover.jpg" alt="What the image shows" width="400" height="300">
    <div class="card-gallery-text">
      <p class="card-gallery-lead"><span id="one-lead">The lead line</span><br><strong id="one-tags">TAG · TAG · TAG</strong></p>
      <p class="card-gallery-title" id="one-title">Title</p>
    </div>
  </a>
</div>
```
- **Article** (`.card-article`): `--bw-1` ink edge and `--sh-hard`, the only shadow in the source (n=1).

| Trigger | Property (type) | Motion | Reduced motion |
|---|---|---|---|
| hover (media) | opacity (effect) — no target value is declared; the transition exists, the hover rule does not | `--d-quick` · `--ease-standard` | `--d-reduced` |

**Do / Don't.** Do keep the default card flat and let the grid do the separation. Don't give a card a fill or a shadow: only the article slider has one, by a single rule.

### Accordion

```html
<details class="card card-accordion">
  <summary>Question <span class="card-accordion-icon">+</span></summary>
  <p class="text">Answer.</p>
</details>
<details class="card card-accordion">
  <summary>Another question <span class="card-accordion-icon">+</span></summary>
  <p class="text">Another answer.</p>
</details>
```

**Rules.**
- A row is a `.card-accordion`: a `--bw-1` ink hairline under it, padding `--s-4`, a `--t-pull-md` icon in the ink (`cardsaccordion-*`, n=1). It keeps the card class because the source files it with the cards; it has its own page because it is its own component.
- As a `<details>` (derived) the `<summary>` is the trigger: the whole row; hover turns it to the accent. Open, the icon rotates 45° (the plus becomes a cross) and takes the accent.
- The answer opens and closes in motion (the owner, 2026-10-22): its height moves from 0 to its content and back on `--d-quick` · `--ease-standard`, as every container that changes size (L11), through `::details-content` with `interpolate-size: allow-keywords`. A browser without them opens the row at once; reduced motion drops the duration.
- Rows open independently. Content every reader needs is shown, not folded.

### Timeline

```html
<article class="card card-timeline">
  <span class="card-timeline-num">01</span>
  <h3 class="h3">Step</h3>
  <p class="text-small">What happens.</p>
</article>
<article class="card card-timeline">
  <span class="card-timeline-num">02</span>
  <h3 class="h3">Next step</h3>
  <p class="text-small">What happens next.</p>
</article>
```

**Rules.**
- A step is a `.card-timeline` (`cardstimeline-*`): the one card with an accent edge at rest, `--bw-1`, square (`--r-none`, as rendered on the about page; the sheet's 8 / 16px never show), padding `--s-3 --s-3 --s-2`; at desktop `--bw-2`, `--s-6 --s-8`, gap `--s-6`.
- Its disc (`.card-timeline-num`) is an accent circle of `--s-10` with ground text; the size is derived, the source sets it by a line-height off the scale. The numbers are two digits and run in order.
- Use it only for steps in an order; items without one are cards.

### Input · textarea · select · checkbox · radio

```html
<div class="field">
  <label class="label" for="email">Email</label>
  <p class="help" id="email-help">Where the answer goes.</p>
  <input class="input" id="email" type="email" aria-describedby="email-help">
</div>
<div class="field">
  <label class="label label-sm" for="msg">Message</label>
  <textarea class="textarea" id="msg" rows="4"></textarea>
</div>
<div class="field">
  <label class="label label-sm" for="bio">Bio</label>
  <span class="textarea-wrap">
    <textarea class="textarea" id="bio" maxlength="280" aria-describedby="bio-count"></textarea>
    <span class="textarea-count" id="bio-count">0 / 280</span>
    <span class="textarea-status" aria-live="polite"></span>
  </span>
</div>
<div class="field">
  <label class="label" for="bad">Name</label>
  <input class="input" id="bad" aria-invalid="true" aria-describedby="bad-help">
  <p class="help is-error" id="bad-help">A name is required.</p>
</div>
```

**Rules.**
- One resting state in the source. **No hover, focus, error, disabled or readonly rule exists on any form control** there (0 matches). The ring (`theme.css`), the error row and the disabled row are derived.
- `.input`: transparent, `--bw-1` accent edge, `--r-none`, padding `--s-4`, Open Sans `--t-lead` 300, ink. **Radius authored (the owner, 2026-10-23) for visual coherence:** buttons, cards, popover, modal and the select menu are square, so the fields are too; the site rounds 6 · 6 · 12px as the screen grows (the before shows on the album's authored chip). **From 1024px (arbitrated, rendered 2026-10-21):** a `--bw-2` edge, Open Sans `--font-md` 400 — the sheet keeps the mobile field at every width. The placeholder is the site's gray-500 (`--placeholder-ink`, 3.62 : 1), kept as it is and flagged: it never carries what the field needs. `.input-strong` is the 2px, base-size twin.
- `.label`: Space Mono `--t-label` (xl) 600, accent, `--tr-wide`; from 1024px `--font-lg` 700, no tracking (arbitrated, rendered). `.select-label` grows to 600 from 700px and to `--font-xl` from 1024px; `.select-help` to `--font-lg` from 1024px. Labels are persistent elements, not placeholders (every input family in the source has a `-label` part).
- `.select`: same box as `.input` with `--s-4 --s-12 --s-4 --s-5` padding (rendered: the site's 8px wrapper plus the select's 8 40 8 12, one box here; the sheet's 8px set the value on the edge), base size, `--tr-wide`, **uppercase**; `--bw-2` from 1024px. The chevron is the site's own (24px, ink, `--icon-chevron`), not the browser's; its box sits `--s-3-5` inside the edge so the glyph is `--s-5` from it, as the value is from the start (balanced, the owner, 2026-10-23; the site's 8px left it unbalanced). Radius `--r-none`, authored with `.input`; the control stays native (`appearance: none`).
- **Search field (derived, the owner, 2026-10-23).** The text input as a search bar, the one this album's search uses: `.search-field` (a `<label>`, the field's accent edge at `--bw-2`, square, at least `--s-12` high, padding `--s-0 --s-3`) holds `.search-icon` (16px, `--ink-muted`) and `.search-input` (`type="search"`, Open Sans `--t-body`, no edge of its own, the native clear button hidden). The focus ring of theme.css goes round the whole bar. The hint is `--ink-muted` (9.21 : 1), not the form's flagged grey: inside a search bar it is the only label.
- **Select · listbox (authored over the arbitrated select, the owner, 2026-10-23).** The select is the site's field, authored: for visual coherence it opens a menu of the system's own instead of the browser's native list: `.select-wrap` > `<button class="select select-trigger" role="combobox">` (the select's box, with `.select-value`; the chevron is drawn by `::after` and turns 180° when open) and `<ul class="select-menu" role="listbox">` of `.select-option`s. The menu takes the popover's material: `--ground`, a `--bw-1` accent edge, square, `--s-1` under the trigger, at most `--s-64` high and scrolling inside. An option has the value's type; its start padding is the value's `--s-5`, so the labels sit under it, and its end padding is the chevron's `--s-3-5` with the check in a `--s-6` box, so the check sits under the chevron. Hover and the keyboard's active option turn accent; the selected one is mint, 700, with the check. **Pattern: the WAI-ARIA select-only combobox** (the owner, 2026-12-02): the trigger carries `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls` (the menu's id) and, while open, `aria-activedescendant` (the id of the active option, removed on close); the `<ul>` keeps `role="listbox"` and takes no `aria-activedescendant`; focus stays on the trigger. Keyboard as amaca: Enter, Space, Down open; Up, Down, Home, End move; Enter, Space commit; Esc closes; a click outside closes; one menu open at a time. A native `<select class="select">` keeps the same closed box where a script cannot run.
- **Error.** `aria-invalid="true"` widens the edge to `--bw-2` in `--danger`, on the input, the textarea and the select alike (one rule, the same tokens; owner approval 2026-12-02); `.help.is-error` names the fault. `--danger` reaches 4.5 : 1 on every surface it is used on (owner approval 2026-12-02), and colour alone still never carries the state: the width and the text do. From 1024px the resting edge is already `--bw-2`, so there the text carries it alone: `.help.is-error` is required.
- `.textarea` (authored, 2026-10-21): the site's field collapses to one line and shows the native grip, a white square on the ground. The system holds five lines at rest (`--s-32`), grows with the text (`field-sizing: content`) and has no grip (`resize: none`). **Optional count:** wrap it in `.textarea-wrap`, give it `maxlength`, add `.textarea-count` in the corner the grip left; the host script writes `n / max` on input and adds `.is-full` at the limit (accent, 5.09 : 1). The count is not live: it changes on every keystroke. `.textarea-status` (visually hidden) is the live region: the host writes `n / max` in it when the limit is reached and clears it below, so a screen reader hears the limit once (owner approval 2026-12-02). Leave both out when there is no limit.
- `.check` / `.radio`: a column, gap `--s-2`, on `--ground`, with no edge (the group is a `<fieldset>`; the browser's own edge sat under the legend, fixed 2026-12-02); the option row is Open Sans base 300 uppercase; the native glyph takes `accent-color: var(--accent)` (derived) and is otherwise unstyled.

### Header / Nav

Two pieces, as the site renders them at 375 and 1440px (2026-10-22).

**The top bar** (`.navbar-mobile-top`, the sheet's mobile name, used at every width) is the bar material, `--ground-bar-mobile` under a blur: 52px high at 1440px, padding `--s-3 --s-8 --s-3 --s-28` so the brand sits on the content column; `--s-7 --s-6` below 1024px. Row-reversed, it carries:

- `.nav-brand` — the mark (`assets/mark-ink.svg`, `--s-5`) and the name in Space Mono bold, `--font-md`, on one line. The site draws it as one image, the logotype; the system sets the name as text (derived).
- `.nav-end` — the language and the menu icon, `--s-4` apart, `--s-8` from 700px.
- `.nav-lang` — the language button. Below 700px the code alone, in the ink, `--font-xl` 700. From 700px in the accent, `--font-md` 600, between the globe (Material `language`, 20px) and the chevron (Material `expand_more`, 16px). It is a disclosure of links, not a menu: no `aria-haspopup`, `aria-expanded` and `aria-controls` only. It opens `.nav-lang-menu` (both inside `.nav-lang-group`): a list under the button, end-aligned, `--s-1` below, on `--ink` with a `--bw-2` `--ink` edge, padding `--s-4`, at least `--s-24` wide. It rises `--s-1` and fades in on `--d-quick` · `--ease-decel` (the site: 0.2s ease-out); the chevron turns over. `.nav-lang-item` is Open Sans 700 `--font-md` in `--ground`; the current one carries `aria-current="true"` and the accent (3.35 : 1 on the bone, flagged). A click outside or Escape closes it.
- `.nav-toggle` — the menu icon: two bars of the ink, 3px (`--bw-1` plus `--bw-2`), 24 × 16px. `aria-expanded="true"` turns them ±45° into an X, on the component motion pair.

The bar sticks to the top of the page on `--z-header` (the site fixes it; sticky needs no offset under it).

**The menu** (`.navbar`) is fixed over the whole page, under the bar on `--z-bar`; it is shown and hidden with the `hidden` attribute, from the toggle, and fades in and out on `--d-fade` (0.3s on the site, with `ease`; the system's curve here). Where the browser cannot animate `display`, it appears at once. It opens over the whole page: the bar material at 80 % (`--ground-bar`) under `--blur-bar`, a column of `.nav-link` in Space Mono 700 uppercase, `--s-8` apart at every width: `--font-5xl` on `--lh-display` on a phone, `--font-6xl` from 700px, on `--lh-heading` from 1024px; `--s-4` from the edge, `--s-24` plus `--s-2` from 1024px, as rendered at 375, 768 and 1440px. The site's 48px and 64px sit between steps (divergence on record).

Divergences, kept on record: the site sets the language at 18px and the menu links at 64px, both off the ramp; the system reads `--font-md` and `--font-6xl`. The sheet tints the top bar at 0.9; the page renders 0.85, and the system follows the page (arbitrated).

The sheet's sublink (`.header-sublink`) and its text button (`.header-button`, a "Menu" label) render on no page: both are in § Mentioned.

### Footer

```html
<footer class="footer">
  <div class="footer-top">
    <nav class="footer-nav" aria-label="Footer">
      <a class="footer-link" href="/">Home page</a>
      <a class="footer-link" href="/contact">Contact me</a>
    </nav>
    <div class="footer-start">
      <a class="footer-brand" href="/"><span class="footer-brand-lead">So, this was</span><span class="footer-brand-name">Carlo<br>Frinolli</span><span class="footer-brand-tag">Design visionary</span></a>
      <p class="footer-find">Find me on the interwebs</p>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="footer-social"><a class="footer-social-link" href="mailto:hello@example.com" aria-label="Mail"><svg viewBox="0 0 24 24" aria-hidden="true">…</svg></a></div>
    <p class="footer-legal">© 2002 - 2026 - CarloFrinolli - <a href="/privacy">Privacy Policy</a> - <a href="/login">Login</a></p>
  </div>
</footer>
```

As the site renders it (2026-10-23, at 375, 768, 1024 and 1440px). Until then the system had the social row and the legal line only, read off the sheet's keys, with text glyphs for icons and the mark for a logo: the accent band, the brand, the line and the page links were missing.

**Rules.**
- Two bands. `.footer-top` is the accent with `--ink-on-accent` text, padding `--s-2`; from 1024px a row (the links on the end, the brand on the start), padding `--s-0 --s-28`. `.footer-bottom` is the ground. Above the footer, `--s-12` (`--s-8` from 700px, none from 1024px).
- **Each width shows its own set.** The phone has the brand and no links; the tablet the links in a row and no brand; the desktop both, the links stacked and end-aligned.
- `.footer-brand` is the site's lockup, an image there, set as text here (as the header's brand): `.footer-brand-lead` Open Sans 300 in `--ink`, `.footer-brand-name` Space Mono 700 `--t-h2` on `--lh-display` (two lines), `.footer-brand-tag` Space Mono 700 uppercase. On the phone it rises `--s-10` over the band's edge, its first line on the ground. The lead is light on the accent (3.35 : 1) as drawn, set as large text (owner approval 2026-12-02): `--t-h3-md`, 24.19px at the phone and up, where 3 : 1 is the floor and it passes; the source's 20px did not.
- `.footer-find` is the line inviting to the social row: Space Mono uppercase, centred on the phone, start-aligned from 700px.
- `.footer-link` is Open Sans 700 uppercase, end-aligned, `--t-body`, `--t-lead` with `--tr-wide` from 1024px. The source has no hover; the system underlines (derived).
- `.footer-social` centres the icons on `--s-3`: the accent, 32 · 40 · 32px (the desktop box is 48px with `--s-2` inline padding); hover `--ink` (derived). The site's icons are brand marks; the slot takes any 24-unit SVG in `currentColor`.
- `.footer-legal`: Space Mono, `--ink`, centred, `--t-body` on the phone, `--t-small` from 700px.

### Notice bar

```html
<div class="notice-layer">
  <div class="notice-scrim"></div>
  <section class="notice" aria-labelledby="notice-title">
    <div class="notice-text">
      <h2 class="notice-title" id="notice-title">We use cookies</h2>
      <p class="notice-body">This site uses technical cookies and, with your consent, profiling cookies.</p>
    </div>
    <div class="notice-actions">
      <button class="btn btn-primary on-accent" type="button">Accept all</button>
      <button class="btn btn-ghost on-accent" type="button">Reject all</button>
      <button class="btn btn-ghost on-accent" type="button">Customise</button>
    </div>
  </section>
</div>
```

The cookie bar as the site renders it (2026-10-23): the page injects the `cookie_banner-*` rules with the bar while no consent is stored, so a reading of the bundled sheet never meets it. Until 2026-10-23 this section read the sheet's `banner-*` family as the bar; that family is the home's marquee strip, and the bar built from it (an uppercase title, an actions row on the ground, a social link) was nowhere on the site.

**Rules.**
- `.notice` is the accent with `--ink-on-accent` text, docked at the bottom: a column with `--s-16` between text and actions, padding `--s-24 --s-8`, `--s-12` from 700px; from 1024px a grid of twelve, the text on nine columns and the actions on three, padding `--s-12 --s-16`.
- `.notice-title` is Space Mono `--t-h3`, 700, `--lh-label`, **sentence case** (the source: 20 · 20 · 24px). `.notice-body` is Open Sans `--t-lead`, 300, `--lh-ghost`, padding `--s-4` block (16 · 18 · 18px).
- `.notice-actions` stacks the actions in a centred column, `--s-8` apart, `--s-5` from 1024px. The first is `.btn-primary.on-accent` at full width (an edge in `--ink-on-accent`); the others are `.btn-ghost.on-accent`. Hover turns the edge to `--ink`, as the page does, and holds the text in `--ink-on-accent` (owner approval 2026-12-02).
- **Keyboard** (derived, 2026-10-23): while open, the bar comes first in the tab order, the page behind it is `inert`, and the bar is named by its title (`aria-labelledby`); the page's script carries it (§ Accessibility, floor 7).
- **Always anchored at the bottom** (the owner, 2026-10-23). The bar never sits at the top of the page or inline in it: `.notice-layer` docks it to the bottom edge of the viewport at every width.
- After a choice the bar closes and `.notice-reopen` stays: a `.btn-round.is-filled` with the cookie glyph, fixed at the bottom start (`--s-4`), on `--z-top`, from 700px only (the phone has none, as rendered). It reopens the bar.
- `.notice-scrim` dims and blurs the page under the bar: `--scrim` (the ground at `--tint-bar`), blur `--blur-bar-mobile`, `--blur-bar` from 700px, the header's own pair. `.notice-layer` is a container rule (§ Layout · Containers): fixed over the page, the bar at its bottom, on `--z-top` (the source writes 1001, one above the header).
- **Divergence**: the source's buttons render in sentence case (the uppercase sits on a wrapper the `<button>` resets); the system keeps every button uppercase (§ Typography, rule 2).

### Crawler

```html
<div class="crawler">
  <div class="crawler-track">
    <p class="crawler-text">`#^ The line that moves</p>
    <p class="crawler-text" aria-hidden="true">`#^ The line that moves</p>
  </div>
  <div class="crawler-hover">
    <p class="crawler-links"><a class="crawler-link h3" href="/process">See the process</a> <span class="h3">or</span> <a class="crawler-link h3" href="/contact">write me a line</a></p>
    <div class="crawler-social"><a class="crawler-social-link" href="mailto:hello@example.com" aria-label="Mail"><svg viewBox="0 0 24 24" aria-hidden="true">…</svg></a></div>
  </div>
</div>
```

The home's moving strip (rendered 2026-10-23; the owner's name for it). The sheet's `banner-*` family, misread as the notice bar until the same day.

**Rules.**
- `.crawler` is an accent band, padding `--s-2`, edge to edge. `.crawler-track` holds the line twice (the second `aria-hidden`) and slides it left by half its width, `--d-marquee` · `--ease-linear`, forever (`ekm-loop`, verbatim). `.crawler-text` is Space Mono 700 uppercase, `--t-h3` → `--t-h3-md` → `--t-h3-lg` (20 · 24 · 32px).
- `.crawler-hover` covers the strip from 700px and fades in under the pointer, `--d-quick` · `--ease-standard`; on the phone it does not exist and the strip only moves. `:focus-within` shows it too (authored), so the keyboard reaches the links.
- `.crawler-links`: Space Mono 600 uppercase, `--t-body`, underlined, `--s-3` apart (authored, the owner: one gap on both sides of the connective), in `--ink` (bone) as the reference paints them; a connective word ("or") is its own item, plain, the same gap on both sides. The links and the connective carry the `.h3` role as part of the component (owner approval 2026-12-02): bold, `--t-h3-md` and up, which the hover layer (from 700px) always has, so bone on the accent (3.35 : 1) is large text and 3 : 1 is the floor. Hover turns a link `--ink-on-accent` (derived). `.crawler-social` sets 24px icons in the ground, `--s-2` apart, the footer's set; hover `--ink` (derived).
- **Motion.** The loop pauses under the pointer and the keyboard (authored, rule L12: the source runs on); under reduced motion it stops (`theme.css`). The page's pause control sets `data-paused` on `.crawler` and the rule `.crawler[data-paused] .crawler-track` stops the motion (WCAG 2.2.2; the owner, 2026-12-02); the same attribute on `.rotator-list` stops the rotator.

### Progress — mentioned · authored

How much of a known whole is done. `css-only`, from the data-viz family of the component sheet (no page uses it). A label (`.progress-label`, Open Sans `--t-body` 500 accent), a track (`.progress-track`, `--surface-raised`, `--r-full`, `--s-8` high), an accent fill whose width is the value (`--transition-all`), the value (`.progress-value`, Space Mono `--t-body` 600 accent). The bar carries `role="progressbar"` and its `aria-value*`. **Applied fix** (§ Accessibility, known issue 2): in the source fill and track share the accent. States: empty, in progress, complete.

The track stays `--surface-raised` (1.31 : 1 on the ground; decision: the owner, 2026-10-22). A progress bar is not a control, and its value is always printed, so the share never rests on the track's edge alone; the slider, a control, takes `--ink-faint`.

The source wraps the bar in a titled block (`.progress-block` with `.progress-title`): that is a composition, a rule of § Layout · Containers, not a second component.

```html
<div class="progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="Draft">
  <span class="progress-label">Draft</span>
  <div class="progress-track"><div class="progress-fill" style="width:64%"></div></div>
  <span class="progress-value">64 %</span>
</div>
```

### Section shell — a container rule (§ Layout · Containers)

`.section`: a centred column, padding `--s-6 --s-4` (`--s-20 --s-16` at desktop); `.section-tall` `--s-10 --s-4` (`--s-20 --s-28`); `.section-hero` `--s-12 --s-4 --s-72` (`--s-56 --s-28 --s-48`); `.section.is-centered` centres the text of the section and of its direct children (only `.h1` sets its own start alignment, so the children are named), no new value (authored, the owner, 2026-12-02: the home hero). `.media-well`: the 5 % ink wash behind a content image, padding `--s-16 --s-6`, rounding to `--r-xs` on hover.

### Badge — derived

A static label: Space Mono `--t-small` 700 uppercase, `--bw-1` accent edge, `--r-none`, padding `--s-0-5 --s-2`. No hover, no focus.

```html
<span class="badge">Live</span>
<span class="badge badge-filled">Featured</span>
<span class="badge badge-accent">Shipped</span>
<span class="badge badge-muted">Archive</span>
```

**Variants.** `.badge` (accent edge) · `.badge-filled` (the focused button's inversion, static) · `.badge-accent` (mint) · `.badge-muted` (the hairline grey and the secondary text).

**Do / Don't.** Do use a badge for a fact beside a title. Don't make it pressable: that is a chip.

### Chip — derived

A pressable label on a pill: Space Mono `--t-btn-sm` 700 uppercase, the small button's grammar (derived 2026-10-21: Open Sans 400 at `--t-small` read thin), `--bw-1` ink edge, `--r-full`, padding `--s-1 --s-3`. Hover borrows the accent edge; press turns mint; a selected chip (`aria-pressed="true"`) takes the raised wash and the accent edge. `.chip-dismiss` is an inline close inside the chip, as far from the edge as from the label (`--s-2`).

```html
<button class="chip" type="button" aria-pressed="true">Design systems</button>
<a class="chip" href="/tags/motion">Motion</a>
<span class="chip">Tooling <button class="chip-dismiss" type="button" aria-label="Remove Tooling">×</button></span>
```

### Alert — derived

An inline message. The hue is on the start edge (`--bw-4`) and the title, never on the fill alone: the fill is the wash (`--surface-wash`, or the hue at `--tint-faint`).

```html
<div class="alert alert-success" role="status"><p class="alert-title">Sent</p><p class="alert-body">The message is on its way.</p></div>
<div class="alert alert-danger" role="alert"><p class="alert-title">Not sent</p><p class="alert-body">The address did not resolve.</p></div>
<div class="alert alert-warning"><p class="alert-title">Heads up</p><p class="alert-body">The form closes on Friday.</p></div>
```

**Variants.** Four, one per message: `.alert` (ink, a note) · `.alert-success` (mint, done) · `.alert-danger` (red, failed) · `.alert-warning` (amber, heads up). There is no info variant: it repeated the plain alert.

### Toast — derived

An alert that arrives at the corner: `.toast-region` is fixed at `--s-6` from the end edges on `--z-overlay`, at most half of `--content-max-narrow` wide. `.toast` is on `--ground` with a `--bw-2` ink edge and `--sh-hard`; the dismiss is a `--nav-size` target. Variants swap the edge: `.toast-success`, `.toast-danger`. A toast carries `role="status"`; a danger toast `role="alert"`. The toast is not dismissed on a timer.

```html
<div class="toast-region" aria-live="polite">
  <div class="toast toast-success" role="status">
    <div class="toast-body"><p class="alert-title">Saved</p><p>Your note is kept.</p></div>
    <button class="toast-dismiss" type="button" aria-label="Dismiss">×</button>
  </div>
</div>
```

### Modal — derived

A `<dialog class="modal">` on the ground, edged `--bw-2` in the ink (`--border`), with `--sh-hard`: the article card's material, at most `--content-max-form` wide. Its backdrop is `--scrim` under `--blur-bar`: the bar material as a veil. Parts: `.modal-head` (title + `.modal-close`, a `--nav-size` target) · `.modal-body` (Open Sans `--t-body` 300) · `.modal-foot` (actions, end-aligned, gap `--s-4`). Open with `showModal()`; the browser handles focus trapping and Escape.

```html
<dialog class="modal" id="dlg" aria-labelledby="dlg-title">
  <div class="modal-head"><h2 class="modal-title" id="dlg-title">Delete this note?</h2><button class="modal-close" type="button" aria-label="Close" onclick="dlg.close()">×</button></div>
  <div class="modal-body">The note and its drafts are removed.</div>
  <div class="modal-foot"><button class="btn btn-ghost" type="button" onclick="dlg.close()">Cancel</button><button class="btn btn-primary" type="button">Proceed</button></div>
</dialog>
```

### Drawer — derived

The Modal anchored to the end side (owner approval 2026-12-02). A `<dialog class="modal drawer">`: the modal's material, head, body and foot, opened with `showModal()`, so Escape, the focus trap and the return of focus to the trigger are the browser's. Full height (`100dvh`), at most `--s-72` + `--s-16` wide (`max-width: 100%`: the browser caps a modal dialog at `100%` less its margins, which left a gap on a narrower screen), enough for the foot's two buttons on one row, flush with the end edge; the edge `--bw-2` stays on the start side only and `--sh-hard` is dropped, as it would fall off the screen. The body scrolls, the head and the foot stay. For a menu or a set of filters that enters from the side without leaving the page; a choice that must be answered is a Modal, what the reader only reads is a Popover. Not for page navigation: the header's menu is its own.

```html
<button class="btn btn-primary" type="button" onclick="drw.showModal()">Open filters</button>
<dialog class="modal drawer" id="drw" aria-labelledby="drw-title">
  <div class="modal-head"><h2 class="modal-title" id="drw-title">Filters</h2><button class="modal-close" type="button" aria-label="Close" onclick="drw.close()">×</button></div>
  <div class="modal-body">
    <div class="field">
      <label class="select-label" for="drw-topic">Topic</label>
      <select class="select" id="drw-topic"><option>Design</option><option>Code</option></select>
    </div>
  </div>
  <div class="modal-foot"><button class="btn btn-ghost" type="button" onclick="drw.close()">Cancel</button><button class="btn btn-primary" type="button" onclick="drw.close()">Proceed</button></div>
</dialog>
```

### Empty state — derived

What a list or a search says when it has no results, and what to do next (owner approval 2026-12-02). A composition, no class of its own: a centred `.section` (`.is-centered`) holding one `.h3` (what is empty), one `.text` (what to do) and one button (the way out). One button only; the heading level follows the page's outline.

```html
<section class="section is-centered">
  <h3 class="h3">No results</h3>
  <p class="text">Try another search.</p>
  <button class="btn btn-primary" type="button">Clear search</button>
</section>
```

### Date picker — derived

The browser's own date field in the input's box (owner approval 2026-12-02): `<input class="input" type="date">` in a `.field`, with a persistent `.label`. A composition, no class of its own and no calendar of the system's: a custom calendar is costly to make accessible, and the native one follows the keyboard and the language of the person. Help, error (`aria-invalid` + `.help.is-error`) and disabled are the input's. The page's `color-scheme: dark` (`theme.css`) makes the browser draw the calendar glyph light: measured in Chrome on the ground, white on `--ground` at 17.5 : 1 (WCAG 1.4.11 asks 3 : 1). Other browsers draw their own glyph and were not measured.

```html
<div class="field">
  <label class="label" for="when">Date</label>
  <input class="input" id="when" type="date">
</div>
```

### Switch — derived · authored

One of two, applied at once: a setting, not a form value. Not in the source; the owner asked for it (2026-10-22). Derived from the option row of the checkbox (the label) and the round button (the circle on an edge).

```html
<label class="switch"><input type="checkbox" role="switch" checked> Show dates</label>
```

| Part | Treatment |
|---|---|
| Track | `--s-9` × `--s-5`, `--r-full`, `--bw-1 --border`; on: `--accent` fill and edge |
| Knob | `--s-3`, `--r-full`, `--ink`; hover: grows to `--s-4`; on: `--ink-on-accent` (5.09 : 1), at the end; the same gap on every side, (`--s-5` − knob) / 2 from the outer edge |
| Label | the option row: `--font-body --t-body --fw-light` uppercase, gap `--s-2` |
| Motion | `--transition-all` on the track and the knob |
| Disabled | the track at `--opacity-disabled`, the row in `--ink-faint`, `cursor: not-allowed` |

**Rules.**
- **Off and on are opposites.** Off is neutral, in the ink; on is the accent. Never both in the accent.
- **The edge is the full ink.** The round button's soft edge reads 2.63 : 1, under the 3 : 1 a control's boundary needs (WCAG 1.4.11).
- **It commits on change.** If the change waits for a Save, it is a checkbox.
- **The whole label is the target**, and the input carries `role="switch"`.
- **Hover grows the knob**, as the slider's thumb: one hover for every control with a knob, never a colour change.
- States: off, hover, on, focus, disabled off, disabled on.

### Slider — derived · authored

A number on a scale, where the rough position matters as much as the value. Not in the source; the owner asked for it (2026-10-22, the album's slot 14). Derived from the progress bar (a track and an accent fill), the field label and the switch's knob; the line is the divider's.

```html
<div class="slider">
  <div class="slider-head"><label class="label label-sm" for="vol">Volume</label><output class="slider-value" for="vol">40</output></div>
  <input class="slider-input" id="vol" type="range" min="0" max="100" step="5" value="40" style="--slider-fill:40%">
  <div class="slider-scale" aria-hidden="true"><span>0</span><span>100</span></div>
</div>
```

| Part | Treatment |
|---|---|
| Label | `.label .label-sm`, the field label |
| Value | `.slider-value`: `--font-display --t-body --fw-semibold --accent`, tabular figures (the progress value) |
| Track | `--bw-2`, `--r-full`; `--accent` up to `--slider-fill`, `--ink-faint` after (4.2 : 1) |
| Thumb | `--s-4`, `--r-full`, `--ink`; hover grows to `--s-5`; press `--accent-2`; `--transition-all` |
| Scale | `.slider-scale`: `--font-mono --t-micro --ink-muted`, the two ends |
| Disabled | the input at `--opacity-disabled`, the value in `--ink-faint`, `cursor: not-allowed` |

**Rules.**
- **The value is always printed.** The thumb's place is never the only reading.
- **The fill is the page's.** A script sets `--slider-fill` (0% to 100%) on the input from the value, and the value in the `output`; the token defaults to 0%.
- **The unfilled line is `--ink-faint`.** `--surface-raised` (1.31 : 1) and `--border-soft` (2.63 : 1) fall under the 3 : 1 a control's boundary needs (WCAG 1.4.11).
- **Hover grows the thumb**, the ghost's gesture; a colour change would vanish into the accent fill.
- **One value only.** The range pair (two thumbs) is not derived: nothing on the site asks for it.
- Native keyboard; no error state. Fewer than about ten steps: Radio or Select.
- States: default, hover, focus, disabled.

### Popover — derived

A light panel: on the ground, edged `--bw-1` in the accent, square, without `--sh-hard` and without a backdrop. It is not modal: it opens from its trigger, the page stays live, a click outside or Escape closes it. Parts: `.popover-title` (the mono eyebrow, `--t-micro` uppercase on `--tr-caps`) · `.popover-body` (Open Sans `--t-small` 400; consecutive bodies on `--s-2`). At most `--s-72` wide. Open it with the `popover` attribute and a `popovertarget` button; where the browser anchors (`position-area`), it sits under its trigger and flips when it runs out of room, elsewhere it opens centred. A popover holds what the reader reads or compares; a choice that blocks the page is a Modal, a name for a glyph is a Tooltip.

It opens as the origin chips' hint does (decision: the owner, 2026-10-22): on hover and on focus of its trigger, as `popover="manual"`; it stays while the pointer crosses into the panel, and closes on leave, blur or Escape. A click opens it too, for touch. This differs from amaca, where a popover opens only on a click.

The album shows it twice: Simple, and Detailed, the arbitrated hint of the origin chips, the richest popover the system draws (a grid of sheet and page values, the pages where the value renders; up to 1.5 × `--s-72` wide when it lists URLs). It is never taller than the view (`max-height: calc(100dvh - var(--s-4))`): it opens below its trigger, above when below runs out, and when neither side holds it, on the larger side, shrunk to that room, scrolling inside.

Derived on 2026-10-21: the album's empty slot is filled because this system's own site uses it (the origin chips: the explanation on hover, the source beside the system on a click on `authored`).

```html
<button class="btn btn-ghost btn-sm" type="button" popovertarget="pop-1">Details</button>
<div class="popover" id="pop-1" popover>
  <p class="popover-title">Arbitrated</p>
  <p class="popover-body">Two readings of the site disagree; the system follows the rendered page.</p>
</div>
```

### Swatch — derived

A colour shown, not pressed. Two forms: `.swatch`, a `--s-3` square marker on the card's hairline (`--bw-1` `--ink-faint`, `--r-none`) beside a label; `.swatch-tile`, the same edge around a `--s-16` fill and a meta on `--surface-wash` (`.swatch-tile-name` in Space Mono `--t-small` uppercase, `.swatch-tile-hex` in Fira Code `--t-small` ink). The fill is always a colour token, set on the instance through `--sw` (`style="--sw:var(--accent)"`); `--sw` defaults to transparent. A swatch repeats a name, it never carries meaning alone.

Derived on 2026-10-22: the album's empty slot 40 is filled because this system's own token pages use it (Color, the tiles).

```html
<p><span class="swatch" style="--sw:var(--accent)"></span> Accent</p>
<div class="swatch-tile">
  <div class="swatch-tile-fill" style="--sw:var(--accent)"></div>
  <div class="swatch-tile-meta"><span class="swatch-tile-name">Accent</span><span class="swatch-tile-hex">--accent</span></div>
</div>
```

### Tooltip — derived

A Fira Code `--t-small` note in the ink with ground text, above its trigger, shown on hover and on `:focus-within` of `.tooltip-wrap`. The trigger carries `aria-describedby` to the tooltip. A tooltip names a glyph; it never holds an action.

```html
<span class="tooltip-wrap"><button class="btn btn-ghost btn-sm" type="button" aria-describedby="tip-1">?</button><span class="tooltip" role="tooltip" id="tip-1">Opens in a new tab</span></span>
```

### Tabs — derived

A `role="tablist"` on a `--bw-1 --ink-faint` rail. Each `.tab` is Space Mono `--t-btn-sm` 700 uppercase in `--ink-muted` with a `--bw-2` transparent bottom edge; the selected tab (`aria-selected="true"`) is the accent with the accent edge. Panels are `.tab-panel`, hidden with the `hidden` attribute. Arrow keys move between tabs; the script is the host's.

```html
<div class="tabs" role="tablist" aria-label="Views">
  <button class="tab" role="tab" id="t1" aria-selected="true" aria-controls="p1">Anatomy</button>
  <button class="tab" role="tab" id="t2" aria-selected="false" aria-controls="p2" tabindex="-1">Code</button>
</div>
<div class="tab-panel" role="tabpanel" id="p1" aria-labelledby="t1">…</div>
<div class="tab-panel" role="tabpanel" id="p2" aria-labelledby="t2" hidden>…</div>
```

### Table — derived

Open Sans `--t-body` 300 cells on `--bw-1 --ink-faint` rows; heads are Space Mono `--t-small` 700 uppercase in the accent over a `--bw-2` accent rule. A hovered row takes the wash. `.is-num` sets a numeric column in Space Mono, end-aligned. Wrap in `.table-scroll` so a wide table scrolls instead of the page.

```html
<div class="table-scroll"><table class="table">
  <thead><tr><th>Project</th><th>Year</th><th class="is-num">Weeks</th></tr></thead>
  <tbody><tr><td>Potion</td><td>2024</td><td class="is-num">12</td></tr></tbody>
</table></div>
```

### Avatar

Evidenced as a circle (`--r-full`) by the byline image of the article page (48 / 56 / 64px, z `--z-media`). The rest is derived: a circle of `--s-10` on the raised wash with Space Mono initials in ink (12.96 : 1; the accent read 3.86 : 1); `.avatar-sm` (`--s-8`) and `.avatar-lg` (`--s-16`). `.avatar-img` fills the circle. In `.avatar-group` the circles sit side by side on `--s-2`, the system's default gap: they never overlap, and nothing is stroked or masked, because the site's avatar has neither (derivation rule: a derived part takes no treatment the source does not use). An image avatar carries `alt` with the person's name; an initials avatar carries `role="img"` and `aria-label` (the label of a role-less `<span>` is not a name).

```html
<span class="avatar" role="img" aria-label="Dana Vale">DV</span>
<span class="avatar avatar-lg"><img class="avatar-img" src="…" alt="Dana Vale"></span>
```

### Skeleton

Canonical in shape and motion, authored in fill. The site draws it on three pages (the home, the article, a case study): lines and blocks at 4px (`--r-sm`), a circle, pulsing on `--d-pulse` 2s `--ease-pulse` (opacity to 0.5 and back). The site fills it with the accent at 0.1; the system fills it with `--surface-raised`, the ink's own wash (rule L10: a skeleton takes the tone of the text it stands in for — light text, a light wash; dark text, a dark one). `.skeleton-line` `--s-4` tall, `.skeleton-block` `--s-32`, `.skeleton-circle` `--s-10`. The pulse stops under reduced motion. The container carries `role="status"` (so its `aria-label` is a name and is announced) and `aria-busy="true"`.

```html
<div class="skeleton-stack" role="status" aria-busy="true" aria-label="Loading"><div class="skeleton-line"></div><div class="skeleton-line is-short"></div><div class="skeleton-block"></div></div>
```

### Loader — derived · authored

A wait with no known end, told by the mark. Not in the source: the bundle declares `@keyframes spin` and two logo animations (`animate-logo-left`, `animate-logo-top`, 12s on the pulse curve) and no element of any measured page plays them. The owner asked for it (2026-10-22, the album's slot 24). The mark is the system's own (§ 00.1); the motion is the author's, baked into an SVG file so the page needs no script:

- **Cycle, 8.8s, infinite.** The droplets compose the F in 2 × `--d-pulse` on `--ease-standard` while their orbit slows to rest; the mark holds for `--d-reveal`; it lets go in 2 × `--d-pulse` on `--ease-pulse` while the orbit speeds up from rest, the same way. The orbit turns once per cycle, so the last frame meets the first. Never a ping-pong: a loop played backwards would turn the droplets against themselves.
- **Files.** `assets/loader.svg` (vermilion, `--vermilion-500` baked in), one ink only; `assets/mark.svg`, the mark still, in the same box. Generated by `lab/bake-assets.js` from `lab/logo-metaball.html` and the token values; never edited by hand.
- **Size.** `.loader-mark` is `--s-12` (48px), the floor: below it the mark stops reading. `.loader-lg` takes `--s-24`; `.loader-xl` takes `--s-48`, for a splash and for the album's anatomy, where the motion reads up close.
- **Label.** `.loader-label` is the mono caption, uppercase, `--ink-muted`. Optional: without it, the `.loader` carries an `aria-label`.
- **Reduced motion.** The `<picture>` swaps in the still mark. An SVG image runs its own clock, which `theme.css` cannot reach.
- **Cost.** The droplets merge through an SVG filter, redrawn every frame: one loader on a page, not a list of them.

```html
<div class="loader" role="status">
  <picture>
    <source srcset="assets/mark.svg" media="(prefers-reduced-motion: reduce)">
    <img class="loader-mark" src="assets/loader.svg" alt="">
  </picture>
  <span class="loader-label">Loading</span>
</div>
```

### Button · round (Icon only)

Canonical: the share row of the article's table of contents and the back-to-top button of every page. `.btn-round` is a 38px circle (`--s-9` inside a `--bw-1` edge) with a `--border-soft` edge (ink at `--tint-edge`, 0.3), the icon in ink at `--s-5` (20px); hover lays `--surface-raised`. `.btn-round-row` sets them in a row, gap `--s-2`. `.btn-round.is-float` is the back-to-top: fixed `--s-4` from the bottom and the end, `--z-float`, 40px (`--s-10`), no edge, `--float-fill` (black at 0.2), `--float-fill-hover` (0.4) on hover. Every round button carries `aria-label`; the icon is the page's (the system has no icon set).

```html
<div class="btn-round-row"><a class="btn-round" href="https://www.linkedin.com/sharing/share-offsite/?url=…" aria-label="Share on LinkedIn"><svg aria-hidden="true">…</svg></a><button class="btn-round" type="button" aria-label="Copy link"><svg aria-hidden="true">…</svg></button></div>
<button class="btn-round is-float" type="button" aria-label="Scroll to top"><svg aria-hidden="true">…</svg></button>
<button class="btn-round is-filled notice-reopen" type="button" aria-label="Cookie preferences"><svg viewBox="0 0 24 24" aria-hidden="true">…</svg></button>
```

`.is-filled` is the cookie button (rendered 2026-10-23): 48px, the accent fill, a filled glyph in `--ink` at 24px, `--sh-lift`. The source scales it to 1.1 on hover; a hover never scales (L5), so the glyph turns `--ink-on-accent`. It belongs to the notice bar, which it reopens (§ Notice bar, `.notice-reopen`).

**Rule — a row of round buttons.** Two or more round buttons side by side sit in `.btn-round-row`: a wrapping row on `--s-2`, as the article's share row. It is a layout rule, not a variant: the album shows it in this rule and not among the buttons (2026-10-22).

### Button · icon (Icon only) — derived

The square sibling of the round button, for a page that keeps every control square: `.btn-icon` is `--nav-size` (44px), a `--bw-2` accent edge, the icon in the accent at `--s-5`, and the outline button's states — hover repaints edge and icon in ink, focus inverts, press turns mint. Two versions, like the button shape: the round one is the site's, this one is the grammar's.

```html
<button class="btn-icon" type="button" aria-label="Copy link"><svg aria-hidden="true">…</svg></button>
```

### Divider — derived

The top rule the source draws in `--ink-faint` (8 rules), as a component. One rule on both axes (the owner, 2026-10-23: both readable and coherent): 1px of `--ink-faint`, `--s-6` from what it separates, the full length of its container on its axis. `<hr class="divider">` spans the width (it sets `width: 100%`, since an `<hr>` in a flex parent collapses to nothing); `.divider-vertical` between inline items spans the row's height, at least `--s-6`; `.divider-label` a Fira Code `--t-micro` uppercase label between two rules, the full width.

```html
<hr class="divider">
<div class="divider-label">Earlier</div>
```

### Pagination — derived

A `<nav aria-label="Pages">` with a list of `.pagination-link` targets at least `--nav-size` square, Space Mono `--t-btn-sm` 700 uppercase, a `--bw-2` transparent edge that takes the accent on hover; the current page (`aria-current="page"`) is the inverted button. `.pagination-gap` is the ellipsis.

**The window (derivation rule, the owner, 2026-10-22).** Always seven boxes: previous arrow, five pages, next arrow; six on the first and the last page, which have no arrow there. The five pages are consecutive and the current one sits in the centre box from page 3 to page last − 2; at the ends the window stops at 1 or at the last page and the current one moves off centre. On nine pages: page 1 `[1] 2 3 4 5 >`, page 2 `< 1 [2] 3 4 5 >`, page 3 `< 1 2 [3] 4 5 >`, page 5 `< 3 4 [5] 6 7 >`, page 7 `< 5 6 [7] 8 9 >`, page 9 `< 5 6 7 8 [9]`. With five pages or fewer, every page. `.pagination-gap` is not part of the derived window; it stays for a host that must show a far page. The arrows are `.pagination-link`s holding the Material chevrons at `--s-5`, `rel="prev"` and `rel="next"` with an `aria-label`; they are removed at the ends, never disabled.

```html
<nav class="pagination" aria-label="Pages"><ul class="pagination-list">
  <li><a class="pagination-link" href="?p=1" aria-current="page">1</a></li>
  <li><a class="pagination-link" href="?p=2">2</a></li>
  <li><a class="pagination-link" href="?p=3">3</a></li>
  <li><a class="pagination-link" href="?p=4">4</a></li>
  <li><a class="pagination-link" href="?p=5">5</a></li>
  <li><a class="pagination-link" href="?p=2" rel="next" aria-label="Next page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></a></li>
</ul></nav>
```

### Breadcrumb

Evidenced by the article page: `--t-body`, 400, sentence case; links and the `/` separator in the accent, the current page in ink; the site wraps it in `--s-3 --s-4` of padding, the host's job. The site sets it in the platform's system-ui stack; the system declares Space Mono (divergence recorded at the rule). Hover underlines the link and keeps the accent, as the article page does (`hover:underline`, rendered 2026-10-22). An `<ol>` inside `<nav aria-label="Breadcrumb">`.

```html
<nav aria-label="Breadcrumb"><ol class="breadcrumb">
  <li><a href="/">Home</a></li><li class="breadcrumb-sep" aria-hidden="true">/</li>
  <li><a href="/work">Work</a></li><li class="breadcrumb-sep" aria-hidden="true">/</li>
  <li aria-current="page">Potion</li>
</ol></nav>
```

### Bookmark

The owner's name for it (2026-10-23; until then "Table of contents"). 
Rendered on the article page at 375, 768 and 1440 with the pointer and the scroll worked (2026-10-23). Absent below 700px. A sticky slot beside the body holds a card (`.bookmark-panel`): from 700px the bar material (`--ground-bar` under `--blur-bar`), from 1024px with a 1px ink edge at `--tint-bar` and the hard shadow (`--sh-hard`). The card lists two levels of titles (`.bookmark-item`, the second `.is-sub`, inset `--s-3`), each cut to one line with an ellipsis; the section in view is the link with `aria-current="true"`: mint, 700, a 1px rule on its start in the same mint. No share row: the original the owner sees has no social icons (2026-10-23), so the one the automated read found in the DOM is not part of the component.

```html
<nav class="bookmark" aria-label="Contents">
  <div class="bookmark-panel">
    <p class="bookmark-title">Table of contents</p>
    <ul class="bookmark-list">
      <li class="bookmark-item"><a class="bookmark-link" href="#title">The article's title</a></li>
      <li class="bookmark-item is-sub"><a class="bookmark-link" href="#one" aria-current="true">The first section</a></li>
      <li class="bookmark-item is-sub"><a class="bookmark-link" href="#two">The second section</a></li>
    </ul>
  </div>
</nav>
```

**Rules.**
- Pointing at the card, or focusing a link in it, widens it to its longest title (`width: max-content`, at most `--content-max-narrow`) over the body, and its ground turns solid; the slot keeps its place. It moves on `--d-panel` (200ms, the source's own) · `--ease-standard`, a Motion index row marked (transition). The source does it with a script and a `::before`; the system draws the card on `.bookmark-panel` and widens it in CSS.
- Links rest at `--tint-idle` (0.7), Open Sans 600, `--font-sm` in a 40px row, `--font-base` in a 48px row from 1024px. Hover turns them accent (seen by the owner in Chrome; the variant on the page declares none). No press state: unproven.
- The current rule takes the mint of its text: the source leaves its colour to Tailwind's default grey (arbitrated, the owner).
- **The current section follows the scroll** (measured on the harness article, 2026-10-23, at 768px tall): a section becomes current when its heading passes through the top fifth of the viewport (it switched between a heading top of 231px and 131px), in either direction, and stays current until another heading passes through that band. Going down, it changes as each heading nears the top; going up, it changes only when you reach the start of the previous section, so while you read a section from its end upwards the next one stays lit. Before any heading reaches the band, the first entry is current. Clicking an entry makes it current at once. The page's script carries it; the system ships the rule and this observer:

```js
const links = new Map([...document.querySelectorAll('.bookmark-link')].map((a) => [a.hash.slice(1), a]));
new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  links.forEach((a) => a.removeAttribute('aria-current'));
  links.get(e.target.id)?.setAttribute('aria-current', 'true');
}), { rootMargin: '0px 0px -80% 0px' }).observe(...[...links.keys()].map((id) => document.getElementById(id)));
```
- The floating buttons in the corners (back to top, cookies) are not part of it.

## Do's and Don'ts

### For the AI agent

1. **Use only the tokens in `tokens.css`.** Never a hex, never a raw px for spacing, never a `cubic-bezier` literal. If the value is not in a scale, **stop and ask** — § GAPS says which values the source has and this file does not.
2. **Reference tokens by name** (`var(--accent)`, `var(--s-6)`, `var(--ease-standard)`).
3. **Use three types and one size scale.** `.btn-primary` (outline square) is the default; `.btn-filled` is the one fill; `.btn-ghost` is text, with or without its icon. Sizes `.btn-sm`, md, `.btn-lg` apply to every type. Square by default; pill only for the whole page, `data-shape="pill"` on `<html>`. Never round one button among square ones.
4. **Reproduce the source's states, and the derived rows as written.** `hover`, `focus` (inversion), `active` (mint) come from the site; `focus-visible` (the ring), `disabled`, `error` are derived once, in `theme.css` and § 12. Do not restate them per component.
5. **Write canonical HTML.** Close every element. Double-quote attributes. `<a>` for navigation, `<button>` for actions, `<dialog>` for a modal, `<details>` for an accordion row.
6. **Don't add filler.** No placeholder copy, no decorative icons.
7. **Don't decorate with motion.** One pair exists; use it for state change.
8. **Honour `prefers-reduced-motion: reduce`.** `theme.css` sets every transition to `--d-reduced`; a transition added outside the stylesheet needs the same fallback. The rotator is the one exemption, flagged: do not add a second. Motion that runs longer than 5 seconds (the rotator, a marquee) needs a pause control on the page (WCAG 2.2.2); the system ships none, so the page that uses it adds one.
9. **Show your work.** A one-line comment on a non-obvious token choice.
10. **Reproduce a composite value verbatim.** `--sh-hard` has one layer; `--sh-lift` two; every font stack ends in `sans-serif`.
11. **Run the gates.** `python3 verify-ds.py` exits 0, `node --test tests/mcp.test.js` passes, and `node tools/verify-album.js index.html` exits 0 when the docs site changed, before anything ships.

### Principles

Stated only where the CSS evidences them, and ratified by the owner (2026-10-23 review). Each is a measurement first; the sentence after it is a reading. [INFERRED]

#### The accent is a type colour first
654 text rules and 83 borders carry the accent; 164 fills do, and 97 of those are buttons. Eyebrows, kickers, labels, the work tile's title and the contents' heading are set in it; the lede only as `.is-accent`. Put the accent in type before putting it in a surface.

- **In:** An accent eyebrow over an ink title · An accent 2px edge on a transparent button
- **Out:** An accent panel behind body text

#### Square everywhere, round only in a circle or under the pointer
`--r-none` on every surface at rest, the fields included (authored, 2026-10-23). Round only where the rendered page rounds a circle (the avatar, the timeline disc, the round button) or answers the pointer (the work tile below 1024px, an image in its well), and the skeleton's lines. The textarea's 6 · 8 · 16px is the one open exception. A page may round all its buttons at once (`data-shape="pill"`), never one.

#### Square because together
When the site rounds one thing among square ones, the system squares it and says so: `authored`, with visual coherence as the why and the site's shape kept as the before (the text input and the select, 2026-10-23).

#### The grid separates, the surface rarely does
23 of 24 card keys are transparent with no edge; separation is the grid's gap. One card carries a surface: the work tile, a 10 % wash, never a shadow or an edge. An edge means something: a list (the stacked card), an article, a step (the timeline).

#### One move: the gap opens
Hover does not lift, glow or scale (the work tile's picture keeps its size, as rendered). It moves the icon away from the label (`--s-2` → `--s-6`) and repaints edge and text. Press turns mint where it is proven: the buttons.

#### Motion never pushes the page
What moves stays in its box or floats over the page: the button opens its gap without moving its label, the table of contents widens over the body while its slot stays, the select's menu opens over what follows. The accordion is the one thing that grows the layout, because opening it is what the reader asked for.

#### One edge for what floats
What sits over the page wears one material: the ground, a 1px accent edge, square (the popover, the select's menu; the language list is the header's own). Only the modal adds the hard shadow.

#### Four voices, one each
Space Mono speaks; Open Sans reads (the contents, the select, the fields); Cormorant quotes; Fira Code annotates (code, the divider's label, the byline). A role does not borrow another's face.

### Voice & tone

Described from the site's own copy as captured on 2026-10-19; nothing below is a rule the site states, and each line is a reading. [INFERRED]

- **The vocabulary of the trade is alchemical.** The copy names its work with "alchemy", "potion", "witchcraft" and "magic": design is presented as a craft with recipes and transformations, in the first person, without a product register.
- **Display lines are uppercase Space Mono.** Titles, buttons and kickers are set in caps; the typeface is the voice, the caps are its volume.
- **Eyebrows annotate in Fira Code.** The small line above a title reads like a source comment: terse, lowercase or caps, never a sentence.
- **The lede is a claim, set apart by size.** The first paragraph of a block is ink, one step above the body, as the site renders it; `.lead.is-accent` sets it in the accent.
- **Quotes are in the serif.** A quotation changes face; nothing else does.

What this file does not do: it does not prescribe sentence length, person, humour or a banned-word list. Those are decisions the author has not shown in the CSS or the copy; they belong to a later release.

### Conventions

**The Check column.** It names what holds a rule. A rule id in code type (`raw-font`, `focus-removed`) is a finding of `check_compliance`, the MCP server's scan of code an agent writes; each finding carries the Id of its row (`law: "L7"`) and a section of this file that `get_design_section` opens. `gate` is `verify-ds.py` on this repository. `review` is a person: the scan cannot see it. A clean scan is not a review.

| Id | Convention | Severity | Check | Source |
|---|---|---|---|---|
| C1 | Token names: `--{hue}-{step}` for primitives, `--{role}` for semantics; no value inside a role name | `error` | `review` | § Colors |
| C2 | Classes BEM-ish: `.card`, `.card-media`; state on an ARIA attribute (`aria-current`, `aria-selected`, `aria-expanded`, `aria-invalid`) or a pseudo-class; `.is-*` only for what ARIA cannot say (`.is-sub`, the second level of the contents; `.is-active`, the option under the keyboard). A class that looks like the system's is in the registry | `warn` | `class-off-registry` · `gate` (registry and CSS) | § Code conventions |
| C3 | Media queries mobile-first, `min-width`, at 700 and 1024 only | `error` | `breakpoint` | § Layout — 3 515 of 3 515 queries |
| C4 | Four typefaces, each in its role; `sans-serif` fallback verbatim | `error` | `raw-font` | § Typography |
| C5 | Files: `tokens.css` → `theme.css` → `components.css` | `warn` | `review` | § Code conventions |
| C6 | Provenance on every rule: `src:`, `DERIVED:` or `AUTHORED:` with its why (a named category: visual coherence, usability, accessibility…); a value off the scale is a `DIVERGENCE:` to the nearest step, or an arbitrated token of its own (`--d-panel`); never rounded silently | `error` | `review` | § Code conventions |
| C7 | No `!important`, but inside the reduced-motion override of `theme.css` | `warn` | `important` | § Code conventions · CSS |
| C8 | Canonical HTML: `<button>` for an action, `<a href>` for navigation; never a `<div>` or `<span>` with `onclick`, never an `<a>` without `href` | `error` | `html-semantics` | § Code conventions · HTML |
| C9 | Containers are rules: a class that places components and draws nothing of its own sits only in the registry's Containers row (§ Layout · Containers), never as a part of a component; a name ending in `-grid` `-row` `-region` `-stack` `-scroll` `-group` outside that row is a wrapper with behaviour, licensed with its reason in the gate | `error` | `gate` (check f) | § Layout · Containers |

### Law

| Id | Rule | Severity | Principle | Check | Source |
|---|---|---|---|---|---|
| L1 | Surface budget as measured: ≥ 95 % of fills are the ground or transparent; accent fills are buttons, discs, the filled badge and the current page; mint fills are the success message and one button | `warn` | The accent is a type colour first | `review` | § Colors |
| L2 | Tokens only: no hex, rgb, px, rem, `cubic-bezier`, duration, font family, weight, line-height, letter-spacing, shadow or blur literal in component code. The only numbers outside `var()` are those § Code conventions · CSS lists, and `line-height: 1` | `error` | — | `colour-literal` · `raw-length` · `raw-duration` · `raw-easing` · `raw-delay` · `raw-font` · `raw-weight` · `raw-leading` · `raw-shadow` · `gate` (check a) | § Code conventions |
| L3 | Buttons are uppercase Space Mono 700; `.btn-lg` is 600 from 1024px, as the site renders it. Never override the case, the face or the weight | `error` | Four voices | `voice-override` | § Button — 68 of 69 keys |
| L4 | Every transition is `--d-quick` · `--ease-standard`, but the rows of the Motion index marked (transition): the menu's fade, the language list, the contents' widening (`--d-panel`); `--d-reduced` under reduced motion. An animation runs only on a pair the Motion index lists (§ Motion), the duration and the easing of one row. Motion written outside `theme.css` carries its own `prefers-reduced-motion` override | `error` | One move | `motion-pair` · `reduced-motion` (warns) | § Motion — 113 of 113 |
| L11 | A container that changes width or height moves there on the same pair, `--d-quick` · `--ease-standard`, as a button opening its icon gap, unless a Motion index row marked (transition) names its own (the table of contents, `--d-panel`); it jumps under reduced motion | `error` | One move | `review` | § Motion — authored 2026-10-22 |
| L5 | Hover opens the icon gap; a button's press turns mint, the one press proven. Hover never lifts, glows or scales, not even an image inside a card (the work tile's picture keeps its size, as rendered) | `warn` | One move | `hover-lift` | § Button |
| L6 | A composite value is reproduced verbatim | `error` | — | `raw-shadow` (shadows) · `review` | § For the AI agent #10 |
| L7 | Every focusable element shows the `theme.css` ring on `:focus-visible`. A control may move the ring to a part (the slider's thumb) or to its whole box (the search field's bar), never remove it | `error` | — | `focus-removed` | § Focus |
| L8 | No emoji in the interface or the documentation | `error` | Four voices | `emoji` | § Iconography |
| L9 | Rotator words are uppercase: the window is one em high and cuts a descender (g, j, p, q, y). `.rotator` sets `text-transform: uppercase`; never override it | `error` | Four voices | `voice-override` | § Motion — the home hero, rendered |
| L10 | A skeleton takes the tone of the text it stands in for: light text, a light wash (`--surface-raised` on this dark ground); dark text, a dark one. Never the accent, never a fill the text does not have | `error` | The accent is a type colour first | `skeleton-accent` | § Skeleton — authored 2026-10-20 |
| L12 | Motion that runs longer than 5 seconds (the rotator, a marquee) has a pause control on the page that uses it (WCAG 2.2.2); the system ships none. A loading indicator (skeleton, loader) is exempt: it runs while something loads and stops under reduced motion | `warn` | One move | `loop-pause` | § For the AI agent #8 · § Accessibility, Flagged warnings |
| L13 | The floor in markup: every image has `alt` (`alt=""` when decorative); every control has a persistent `<label>`, never a placeholder in its place. One exception: a search field is named by its icon and an accessible name (`aria-label`), its hint only a hint | `error` | — | `floor` | § Accessibility · Floor 2–3 |
| L14 | Buttons have one shape per page: square by default; pill only for every button with a box at once, by `data-shape="pill"` on `<html>`. No per-button shape, no `border-radius` on a button | `error` | Square everywhere, round only in a circle or under the pointer | `shape-mix` | § Button — authored 2026-10-22 |
| L15 | Square everywhere: `border-radius` only on a circle (`--r-full`: the avatar, the timeline disc, the round button), under the pointer where the contract says so (the work tile below 1024px, an image in its well), on the skeleton's lines, and on the textarea (the one open exception). Every other surface and field is `--r-none` | `error` | Square everywhere, round only in a circle or under the pointer | `review` | § Shapes · § Input — authored 2026-10-23 |
| L16 | One edge for what floats: a panel over the page (the popover, the select's menu) is the ground with a `--bw-1` accent edge, square; only the modal adds `--sh-hard`. The header's language list keeps its own fill | `error` | One edge for what floats | `review` | § Popover · § Select — authored 2026-10-23 |

> **Extension sections** — beyond the eight canonical `design.md` sections.

## Motion

**One duration, one easing for components.** 113 `transition-duration`, all `0.15s`; 113 `transition-timing-function`, all `cubic-bezier(0.4, 0, 0.2, 1)`; 113 `transition-property`, all `all`; 0 `animation` declarations in the component sheet.

**Three page motions on top (rendered, 2026-10-20).** The page itself moves, outside the component sheet: every section **reveals** on scroll (`opacity` and `transform`, `--d-reveal` 0.8s `--ease-reveal` ease-out); the home hero **rotates** a word (BUILDS / HACKS / SHIPS …), one word every `--d-word` 2.5s with `--ease-overshoot`, infinite — the only spring in the system, it dips before it leaves and overshoots where it lands; two **marquees** loop linearly on `--d-marquee` 20s and `--d-marquee-long` 91s (the site sets six durations, 20 to 128s, one per instance). The rotator is a component, `.rotator` (§ 14 of `components.css`, keyframes verbatim): a window one em high over words set at `--lh-snug`, so each word leaves and lands behind a mask, as on the site (48px window, 57.34px line). The words are uppercase there, and in the system too (rule L9): a lowercase descender would be cut. The marquee is a component too since 2026-10-23, the crawler (`.crawler`, § 15 of `components.css`, `ekm-loop` verbatim on `--d-marquee`), and it pauses under the pointer and the keyboard. The reveal stays tokens: a builder who wants it writes the keyframe and reads these values; under reduce it stops (`theme.css`). The rotator does not stop: see § Accessibility, Flagged warnings.

**How these were found.** A stylesheet read sees keyframes, not which ones play: the rotator, the reveal and the marquees live in markup utilities and a scroll library. `tools/capture-motion.js` harvests the running page (`document.getAnimations()`, computed timing, matched rules, `data-sal`, script style writes) and flags infinite motion and overshooting curves. Run on 8 pages on 2026-10-20.

| Duration | ms | Use |
|---|---|---|
| `--d-quick` | 150 | Every transition |
| `--d-reduced` | 0 | Every transition under `prefers-reduced-motion: reduce` (derived) |
| `--d-reveal` | 800 | Section reveal on scroll (rendered) |
| `--d-fade` | 300 | The menu fades in and out (rendered, 2026-10-22) |
| `--d-panel` | 200 | The table of contents widens on hover (rendered 2026-10-23; arbitrated, the owner) |
| `--d-rotate` | 12 500 | The hero word rotator, one cycle (rendered) |
| `--d-pulse` | 2 000 | The skeleton's pulse (rendered, Tailwind `animate-pulse`) |
| `--d-word` | 2 500 | One word of the rotator: 2 000 dwell + 500 move; a list of N words runs N × `--d-word` (rendered) |
| `--d-marquee` · `--d-marquee-long` | 20 000 · 91 000 | The two marquees, one loop (rendered) |

| Easing | Curve | Use |
|---|---|---|
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Every transition (Tailwind's default ease-in-out) |
| `--ease-accel` | `cubic-bezier(0.8, 0, 1, 1)` | `@keyframes bounce` only — never on a component |
| `--ease-decel` | `cubic-bezier(0, 0, 0.2, 1)` | The language list's rise (rendered, the site's ease-out); otherwise `@keyframes bounce` only |
| `--ease-reveal` | `ease-out` | Section reveal (rendered) |
| `--ease-overshoot` | `cubic-bezier(0.83, -0.5, 0.6, 1.65)` | The word rotator — the one curve that overshoots (rendered) |
| `--ease-linear` | `linear` | The marquees (rendered) |
| `--ease-pulse` | `cubic-bezier(0.4, 0, 0.6, 1)` | The skeleton's pulse (rendered) |

**Default pairing:** `transition: all var(--d-quick) var(--ease-standard)` (`--transition-all`). Applied on every button, card media, stacked, gallery and article cards, the image well, titles that repaint on hover, and in the derived set the chip, the tab, the tooltip, the pagination link, the close and dismiss controls, the progress fill.

**Keyframes.** 24 `@keyframes` are declared in the source bundle (`bounce`, `ping`, `pulse`, `spin`, `fadeIn`, `text-slide-2…8`, `slideUpAndFade` and three siblings, `scale-up-hor-left`, `text-appear`, `slide-left`, a loop, a preloader spin, two logo animations, a cursor blink). No component rule references any of them; they belong to the generator's runtime and third-party widgets. They are not a motion scale, and the derived set uses none of them.

**Spatial vs effect.** The one easing is a no-overshoot curve. The properties that move: `gap`, `padding`, `transform` (spatial); `color`, `border-color`, `background-color`, `border-radius`, `opacity`, `visibility` (effect).

**Motion index.** The list of legal pairs: a transition is the first row's pair, or a row marked (transition); an animation takes the duration and the easing of one row (rule L4, `check_compliance` reads this table).

| Component | Trigger | Property (type) | Motion | Reduced motion |
|---|---|---|---|---|
| Button | hover | gap `--s-2`→`--s-6` (spatial) · border-color · color (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Button | focus | background · color · border-color (effect) · gap (spatial) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Button | active | border-color · color → mint (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Button (filled) | hover · focus | background drains · color (effect) · padding-right (spatial) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Card (gallery) | hover | background · radius (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Accordion | open · close | the answer's height 0 ↔ auto (spatial, L11) · icon rotate 0→45° (spatial) · color (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Media well | hover | border-radius 0→`--r-xs` (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| H1 | hover | color → accent (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Chip · Tab · Pagination link | hover · active · selected | color · border-color · background (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Tooltip | hover · focus-within | opacity · visibility (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Progress fill | value change | width (spatial) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Article link | hover | underline accent → ink (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Select chevron · option | open · hover | rotate 0→180° (spatial) · color (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| TOC link | hover · current | color · opacity (effect) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| TOC panel | hover · focus within | width (spatial) · background (effect) | `--d-panel` · `--ease-standard` (transition) | `--d-reduced` |
| Byline | width change | padding (spatial) | `--d-quick` · `--ease-standard` | `--d-reduced` |
| Skeleton | while loading | opacity 1 → 0.5 → 1 (effect) | `--d-pulse` · `--ease-pulse` · infinite | stops (`--d-reduced`) |
| Loader | while loading | droplets compose, hold, let go (SVG, baked) | 2 × `--d-pulse` · `--ease-standard`, `--d-reveal`, 2 × `--d-pulse` · `--ease-pulse` · infinite | the mark still (`<picture>`) |
| Brand mark | on load, once | droplets compose the mark (SVG, baked) | 2 × `--d-pulse` · `--ease-standard` | the mark still (`<picture>`) |
| Rotator | always | transform translateY (spatial), one line per word | N × `--d-word` · `--ease-overshoot` · infinite | **none — keeps playing (flagged)** |
| Language list | open · close | opacity (effect) · transform `--s-1` (spatial) | `--d-quick` · `--ease-decel` (transition) | instant (`--d-reduced`) |
| Menu | open · close | opacity (effect), then display | `--d-fade` · `--ease-standard` (transition) | instant (`--d-reduced`) |
| Section reveal | in view, once | opacity (effect) · transform (spatial) | `--d-reveal` · `--ease-reveal` | stops (`--d-reduced`) |
| Crawler (marquee) | always · paused under the pointer | transform translateX (spatial), `.crawler-track` | `--d-marquee` or `--d-marquee-long` · `--ease-linear` · infinite | stops (`--d-reduced`) |
| Crawler hover row | hover · focus-within | opacity (effect), `.crawler-hover` | `--d-quick` · `--ease-standard` (transition) | instant (`--d-reduced`) |

**Reduced motion.** The source has one `prefers-reduced-motion` rule (a 150ms fade utility). `theme.css` sets `transition-duration` and `animation-duration` to `--d-reduced` on every element under reduce, and `scroll-behavior` to `auto` — every element but `.rotator-list`, exempted by the author's decision and flagged. Nothing in the system depends on an animation to be visible: a tooltip, a toast and a modal are shown or hidden, not travelled.

## Iconography

Not evidenced: no `svg`, `.icon` or icon-size rule exists in the source. The footer's social links are SVG icons on the site (rendered 2026-10-23): a slot of 32 · 40 · 32px in `currentColor`, the accent. The derived set uses text glyphs (`×`, `/`, `…`) in the display face, never an emoji (L8). See § GAPS.

## Accessibility

Ratios computed with the WCAG 2.x relative-luminance formula on the hex values of `tokens.css`; the gate (check e) recomputes the three load-bearing pairs on every run.

### Contrast pairs

| Pair | Ratio | Where | AA |
|---|---|---|---|
| `--ink` on `--ground` | 17.06 : 1 | Body text, titles | pass |
| `--ink-muted` on `--ground` | 9.21 : 1 | Secondary text, captions (after the fix), tabs at rest | pass |
| `--accent-2` on `--ground` | 8.98 : 1 | Pressed button text, the mint badge | pass |
| `--accent` on `--ground` | 5.09 : 1 | Eyebrows, labels, the accent lede, outlined button label, the badge | pass (normal text) |
| `--ink-on-accent` on `--accent` | 5.09 : 1 | Filled button, focused button, timeline disc, filled badge, current page, the notice bar, the footer's top band, the crawler | pass |
| `--ink-on-accent` on `--accent-2` | 8.98 : 1 | Not used as a text pair since the form banner left (the mint button is under Mentioned) | — |
| `--ground` on `--ink` | 17.06 : 1 | The tooltip | pass |
| `--accent-deep` on `--ground` | 4.45 : 1 | 3 text rules in the source; no component reads it | **fail** (normal) · pass (large) |
| `--danger` on `--ground` | 4.64 : 1 | Error text and edge; 4.51 : 1 on the alert's accent wash, 4.64 : 1 on the toast and the field | pass |
| `--warning` on `--ground` | 9.23 : 1 | Warning title and edge | pass |
| `--ink-faint` on `--ground` | 4.19 : 1 | Hairlines (non-text; the 3 : 1 floor passes) | — |
| `--ink` on `--accent` | 3.35 : 1 | The footer brand's first line (`.footer-brand-lead`, bone on the accent as the reference, set as large text from `--t-h3-md`) | fail (normal) · pass (large) |
| `--ink` on `--accent` | 3.35 : 1 | The crawler's links as large text (`.crawler-link` with the `.h3` role, which is part of the component: bold, `--t-h3-md` and up in the hover layer; 1.4.3 asks 3 : 1) | fail (normal) · pass (large) |
| `--ink` on `--accent`, non-text | 3.35 : 1 | The cookie button's glyph (`.btn-round.is-filled`); 1.4.11 asks 3 : 1 | pass |
| `--accent` on `--ink` | 3.35 : 1 | The current item of the language list | **fail** (normal) · flagged |
| `--black` on `--ground` | 1.20 : 1 | The source's caption colour; no longer read by any rule | — |

### Known issues inherited from the site, and the fix the system applies

| # | Defect in the source | Measure | Fix in v1.0.0 |
|---|---|---|---|
| 1 | **Captions are invisible.** `*-image_caption` sets `color: rgb(0 0 0)` on a `#011d22` ground in every card and content family (144 rules) | 1.20 : 1 | `--caption-ink` is re-aliased to `--ink-muted` (9.21 : 1). One token; the source value stays recorded at the token |
| 2 | **Data-viz is accent on accent.** Title, values and labels are `--accent` on an `--accent` wrapper; the progress fill matches its track | 1.00 : 1 | The wrappers are transparent, so the accent reads on the ground (5.09 : 1); the track takes `--surface-raised`. Source values recorded at each rule |
| 3 | **No focus ring.** Focus is a fill inversion on buttons and nothing on inputs; no `outline`, no ring anywhere | — | `theme.css` draws `--focus-width` `--focus-ring` at `--focus-offset` on every focusable element's `:focus-visible`; the button's inversion stays. On every accent surface (the notice bar, the footer's top band, the crawler, the on-accent ghost) the accent ring would read 1.00 : 1, so it takes `--ink-on-accent` there (5.09 : 1) |
| 4 | **No disabled state** for any control (0 rules) | — | § 12 of `components.css`: `--opacity-disabled` and the no-entry cursor on every control (pointer events stay on so the cursor shows) |
| 5 | **Small text.** `--t-small` / `--t-caption` are 11.67px, `--t-micro` 10px; `--font-sm` is the most used size (330 rules) | below a 12px floor | The ramp is kept (the values are the site's). The rule: running text is `--t-body` or larger; `--t-small` is for captions, metadata, badges, chips and small buttons; `--t-micro` only for a Fira Code annotation. The article byline's label and date are `--t-micro` (10px) below 700px, as the site renders them. Raising the step is a MAJOR decision for the author |

### Flagged warnings

Kept below the criterion by decision and reported as warnings, not failures (the same convention as a source value below AA in the DS manager: kept as written, with the measure on record). The gate reports the colour pair; the rest are on record here.

| Warning | Measure | Where | Why it stays |
|---|---|---|---|
| `--accent` on `--ink` | 3.35 : 1 (AA 1.4.3 asks 4.5) | The current item of the language list (`.nav-lang-item[aria-current]`) | As the site renders it (2026-10-22). The current language is also marked by `aria-current` and is the code on the button; the colour is not the only signal |
| `--placeholder-ink` on `--ground` | 3.62 : 1 (AA 1.4.3 asks 4.5) | The placeholder of `.input` and `.textarea` | Author's decision (2026-10-21): kept as the site renders it, flagged. The placeholder never carries what the field needs: the label is persistent and the help line says the rest. A page that writes instructions in the placeholder fails 1.4.3 |
| Small targets | Links stacked closer than the area share it | `.footer-link` and `.footer-legal a` in a column | The look is not changed to reach the number (owner approval 2026-12-02): every other small target has an invisible area or a 44px box (§ Hit areas); a neighbour takes the shared strip of a stack |
| The rotator under reduced motion | Plays in full under `prefers-reduced-motion: reduce` (2.3.3) | `.rotator-list`, exempted in `theme.css` | Author's decision (2026-10-20): the rotator is the hero's voice. Nothing depends on it to be read: the list is in the DOM, every word is text |
| Infinite motion without a pause | The rotator and the crawler run forever (2.2.2 asks a pause for motion over 5s); the crawler pauses under the pointer and the keyboard, not under touch; the skeleton pulses while it loads, and stops under reduced motion | `.rotator`; `.crawler` | The site has no control; the system ships none. The page that uses them adds a pause control (rule 8) |

### Hit areas

WCAG 2.2.5 · 2.5.8 (owner approval 2026-12-02). A small target keeps its look and gets an invisible area: a `::before` centred on it, at least `--nav-size` (44px) square below 700px and `--s-6` (24px) from it, drawn with no colour and out of the flow, so nothing moves. It covers the chip and its dismiss, the buttons (`.btn`, so the ghost, the small button, the tooltip trigger and the notice bar's actions), the round button, the header's menu icon and language button, the footer's social and page links, the legal links, the switch, the check and radio rows, the breadcrumb's links (`.breadcrumb a`) and the header brand (`.nav-brand`). A target already larger keeps its box. `:where()` keeps the specificity at zero, so a rule that positions a target (the float button is fixed) still wins. The tab (`.tab`) and the language list's items (`.nav-lang-item`) are `--nav-size` high on the phone, a visible change of 3px for the tab and about 6px for the item, text centred in the box: the tablist clips an invisible area and a neighbour's area would take the item's strip, so they take no `::before`. From 700px they keep their old height. The text field and the slider are boxes of their own: `.input-strong` is `--nav-size` high (about 3px taller than its padding gave on the phone; `.input` and `.select` are not in this fix), the search input is `--nav-size` high inside the bar, the slider `--nav-size` high with a negative block margin that gives its room back. Not covered: links stacked closer than the area, where the neighbour takes the shared strip (§ Flagged warnings).

### Focus visibility

Two patterns ship. The source's own: `:focus` on a bordered button fills it with `--accent` and sets its text to `--ink-on-accent` (5.09 : 1); the filled button drains instead. The system's: a `--focus-width` outline in `--focus-ring` at `--focus-offset` on `:focus-visible`, global in `theme.css`, so a field, a chip, a tab, a link and a close control all show it.

### Floor

1. Colour never carries meaning alone: an error is width + text; a state is an ARIA attribute + a visual.
2. Every form field has a persistent label (`.label`).
3. Every image has `alt`; a decorative one carries `alt=""`.
4. Every focusable element shows the ring.
5. A dismiss, a close and a page link are at least `--nav-size` (44px) square.
6. Nothing that carries something to read or act on advances or dismisses on its own (the rotator and the crawler are flagged above).
7. The notice bar, while open, comes first in the tab order, makes the page behind it inert (`inert`) and is named by its title (`aria-labelledby`). The page's script carries it (derived, 2026-10-23).

## Code conventions

### CSS

- **Tokens only.** `components.css` carries no hex, no raw px, no rem, no duration or easing literal; the only numbers outside `var()` are `@media` widths (the breakpoint tokens' values, since a media query cannot read `var()`), `0`, `100%`, `1fr`, percentages of a box and one angle. The gate (check a) holds it.
- **Every rule names its provenance.** A `src:` comment with the source selector and its `n=` weight, or `DERIVED:` with the reason.
- **Divergences are recorded, not rounded silently.** A value off every scale (line-height 1.333 on inputs, 2.667 on the timeline disc, weight 800 on the success message, 24px titles in data-viz) is either omitted, or declared at the nearest step with the source value in a `DIVERGENCE:` comment at the rule.
- **Applied fixes are marked.** `APPLIED FIX:` at the rule, with the source value and the § Accessibility issue number.
- Selectors: BEM-ish and pragmatic (`.card`, `.card-media`, `.lead.is-accent`); state on ARIA (`aria-pressed`, `aria-selected`, `aria-current`, `aria-invalid`) or a pseudo-class, otherwise `.is-*`.
- File split: `tokens.css` (variables) → `theme.css` (base layer, `@layer base`) → `components.css` (unlayered). A host's unlayered reset outranks the base layer; components still win.
- Media queries: mobile-first, `min-width: 700px` and `min-width: 1024px`, scoped inside the component block.
- `!important`: the source sets it on 51 581 of its declarations (the generator's cascade strategy); `components.css` carries none. `theme.css` uses it only inside the reduced-motion override.

### HTML

- Canonical, semantic. `<a>` for navigation, `<button>` for actions, `<label>` for every control, `<dialog>` for the modal, `<details>` for an accordion row, `<nav>` around pagination and breadcrumb.
- ARIA mirrors state: `aria-pressed` (chip), `aria-selected` (tab), `aria-current` (pagination, breadcrumb, language), `aria-invalid` (field), `aria-disabled` (a disabled link).

### File naming

`styles/tokens.css`, `styles/theme.css`, `styles/components.css`, `DESIGN.md`, `README.md`, `llms.txt`, `index.html`, `verify-ds.py`, `skill/SKILL.md`, `skill/HTML.md`, `figma/carlofrinolli-figma.md`.

### The docs site — how a page is built

`index.html` is site chrome over the system: it shows the components and the tokens, it adds none. Its pages follow one grammar, so the next page does not imitate whatever the last one did (the same reason amaca.design closes its teaching grammar). Ratified 2026-10-21/22.

**Page order.** A component page reads: the head (eyebrow, title, lede) → Usage (*Use it when* / *Use something else when*) → Anatomy and code → the component live: **Demo** when it has one specimen, the variant groups when it has more (Variants, then one group per axis: Fields, With icons, Sizes) → States → Live, where a demo needs the real thing (the modal opens). Anatomy and code is never the only example: the component always shows again, live, after it. A section that has nothing for a later step skips it; the numbers follow (`§ 09.1`, `§ 09.2` …).

**Anatomy and code card.**
1. One specimen: the main component, never its group or a composition — the primary button, one checked option, one selected radio — `inert`, in the state that shows all its parts (a checked box shows its tick). Only the parts of that instance are named. A family of parts that never appears alone (the skeleton's line, circle and block) is the one exception: the card draws its parts composed as they are used, from a `template.kit-anatomy` in the kit.
2. In the middle, both ways; only what lives on an edge (a bar, a footer) spans the stage.
3. The 16px grid is here and only here.
4. One height for both views: Anatomy sets it, Code scrolls inside it.
5. The specimen's origin chips sit in the card's head, beside Anatomy / Code.

**States.** One row, as the button's: default, focus, active or the value the control holds (checked, selected), disabled, and disabled with the value when the control holds one. The label sits under each state, centred; a label of two words stacks one word per line (disabled / checked). The group a control lives in (a fieldset and its legend, the options together) is the page's Demo, with no state labels under it. Disabled shows the no-entry cursor and is dimmed once: where the browser already greys a native control, the row takes `--ink-faint` instead of the opacity. Ratified 2026-10-22.

**Cards.** Every demo is a card: the demo on top, on the site's ground (`--ground`), and underneath, on `--surface-wash`, the class and its origin chips. States and Live are cards too. In one row the stages and the metas take the tallest; the chips sit on the meta's last line.

**Variants.** Two cards never show the same object: a second example of one class is a state (it goes to States), a live demo (Live), or it goes. When two cards share a class, the label adds the class that sets them apart (`.card · .card-numeral-num`). A group made only of fields runs two per row from 1024px, one below.

**Token swatches.** The token pages use the same card: the token drawn on the ground, then its name, its value and its origin chip. **Values are read from the tokens as the page loads, never typed** (hex, radius, shadow, blur, the fill a blur sits on), so a token that changes changes its tile. A token's use is written once, here in this file, and the tile quotes it. The forms, as amaca's swatch tiles: colour, radius and shadow as cards; blur as a card over words and a disc; **space** as one row per atom, the bar 1:1 on a 4px grid; **type** as one row per role, the sample on one line and its size, leading, tracking and weight read from the class; **motion** as a card per easing, the curve drawn from the token and a ball on its line. The ball runs ten round trips (twenty × `--d-word`, 50s) and stops; past 5s, so one button pauses and plays it and replays it once stopped (WCAG 2.2.2); it restarts when the grid comes into view; the balls keep their own curves through every restart; the overshoot, the rotator's curve, takes two cells.

**Origin chips.** Every chip explains itself in the system's popover: on hover, what the origin means and the case (the sheet's class and the pages for `mentioned`, the two readings for `arbitrated` with their source (the sheet class, the page and its date), what changed and why for `authored`); a click on `authored` sets the source beside the system. The popover opens inside the main column.

**Placeholders and samples.** Example copy is invented, in the voice of the site, never Carlo's real projects or people.

## Multi-deploy compatibility

`deploy_targets: [html, figma]`. `DESIGN.md` + `styles/tokens.css` are the source of truth; Figma Variables are a projection of the same tokens, never independent values. Direction is one-way: tokens → Figma.

### HTML

The three stylesheets in order (§ Install). No build, no framework.

### Figma · Variables

`figma/carlofrinolli-figma.md` lists every token as a Variable, derived 1:1 from `tokens.css`: eight collections (color primitives, color roles, type, spacing, radius, border, shadow, motion), each Variable with its name, type and value. The slash-separated namespace mirrors the token hierarchy (`color/vermilion/500`, `spacing/6`, `radius/lg`). Bind every fill, stroke, corner radius and padding to a Variable; no raw values on generated nodes. On conflict, `DESIGN.md` wins.

| Token | Figma Variable | Type | Value |
|---|---|---|---|
| `--vermilion-500` | `color/vermilion/500` | Color | `#FF4500` |
| `--accent` | `color/role/accent` | Color (alias) | `color/vermilion/500` |
| `--s-6` | `spacing/6` | Number | 24 |
| `--r-lg` | `radius/lg` | Number | 8 |
| `--bw-2` | `border/2` | Number | 2 |
| `--t-btn` | `type/role/btn` | Number (alias) | `type/size/lg` (20.16) |
| `--font-display` | `type/family/display` | String | `Space Mono` |
| `--d-quick` | `motion/duration/quick` | Number | 150 |
| `--sh-hard` | `shadow/hard` | Effect | `6 6 0 color/role/ink` |

## Versioning

Strict SemVer. v1.0.0 is the **first ratified release**: the token layer traced, the evidenced components transcribed, the derived set built from the tokens, five source defects addressed, the gate green.

- **MAJOR** — a token rename, removal or value change; a change to the button grammar.
- **MINOR** — a token, component or principle added; a derived component promoted to evidenced by a site change.
- **PATCH** — wording, a recount, a contrast recalculation.

**Release checklist (every release):**

0. `python3 verify-ds.py` exits 0; `node --test tests/mcp.test.js` passes; `node tools/verify-album.js index.html` exits 0 (the rendered album: no script error, each easing ball on its own curve after Replay, nothing spilling out of a card, no sideways page scroll at 1440 and 375px, anatomy plus a demo on every component page, no twin variants, no dead rail link, token values read, a button's hover moves its icon and never its label, a specimen link never navigates, every overlay opens inside the screen, no container as an anatomy, no specimen over the album bar).
1. Bump `version`, `updated`, `last_synced` in the frontmatter and the `> **Version**` line under the title.
2. A changelog entry here and in the site's changelog panel.
3. The site's version stamps: the sidebar meta and the footer.
4. `README.md` and `llms.txt` version lines.
5. `figma/carlofrinolli-figma.md` regenerated from `tokens.css`, never hand-edited.
6. `skill/SKILL.md` version parity.

## Changelog

### v1.0.0 — 2026.10.19

Initial release, built from the live stylesheet of carlofrinolli.it (captured 2026-10-19) and cross-checked against a second page, the article `/it/article/harness-designer-ai-designer`, measured at 375, 768 and 1440px on 2026-10-20. 75 root properties, 5 197 component rules measured. 5 colour ramps with 4 in use; 4 typefaces with roles; a responsive size ramp (base 14 / 15 / 16px); 28 spacing atoms; 8 radii; 3 border widths; 3 shadows; 1 component duration and easing plus three page motions; 8 z-index values; 2 breakpoints.

**2026-12-02**
- Accessibility fixes, batch A (owner approval 2026-12-02, PB-15): `--danger` moves from `#ff1200` (the 700 step, 4.45 : 1 on the ground, 4.32 : 1 on the alert wash) to `#ff2817`, the least that reaches 4.5 : 1 on every surface it is used on (4.64 : 1 on the ground, the toast and the field, 4.51 : 1 on the alert wash); the flag is lifted. The `.on-accent` buttons keep `--ink-on-accent` text on hover and focus (the owner's exception: light cannot pass at button size). `.footer-brand-lead` is large text (`--t-h3-md`) and `.card-gallery-title` is `--font-xl` at the phone, so the light and accent pairs pass as large text. Invisible hit areas (§ Hit areas). The crawler's links take `.h3` as part of the component. `.textarea-status` (the count's live region, `.textarea-count` is no longer live). The language button loses `aria-haspopup`. `.pagination-list` wraps, `.drawer` has `max-width: 100%`, `.is-centered` is worded for `.h1` alone.
- Added (owner approval 2026-12-02): the Drawer (`.drawer`, the modal anchored to the end side), and two compositions with a registry row and no class, the Date picker and the Empty state. The Stepper and the File upload stay off-system, postponed until a flow needs them.
- The round button, the icon button and the link take the disabled treatment of the button (§ 12). The textarea and the select take the input's error edge through the one `aria-invalid` rule. `.is-ink` is the ink title of `.stats-title`, not a lede variant: the lede is ink by default and `.is-accent` is its variant.

**2026-10-23**
- State at the end of the day: 42 registry rows (36 specified, 4 css-only, one `role` row for the type roles, one `rule` row for the containers), 239 classes, the same set in `components.css`; `verify-ds.py` 6 checks, `tools/verify-album.js` 13 checks, the MCP suite 18 tests.
- Law (the owner, 2026-10-23): L4 names the three (transition) rows; L5 keeps the mint press to the buttons; L7 lets a control move the ring to its whole box (the search field); L10 cites the accent principle; L13 names the search field's exception (icon and `aria-label`); new L15 Square everywhere and L16 One edge for what floats, both `review`.
- Conventions (the owner, 2026-10-23): C2 names what ARIA carries and what `.is-*` is for; C6 adds `AUTHORED:` with its why and the `DIVERGENCE:` forms; new C9, containers are rules, held by `verify-ds.py` check f (proven: it fails on the work tile's grid filed as a card part). Tabs: the baseline is drawn inside the rail, so the selected tab's 2px line shows whole in its accent; the states row gains selected.
- Principles reviewed (the owner, 2026-10-23): "Square at rest" becomes "Square everywhere, round only in a circle or under the pointer" (the fields are square); "Flat cards" becomes "The grid separates, the surface rarely does" (the work tile carries a wash); "One move" limits the mint press to the buttons; three new: "Square because together", "Motion never pushes the page", "One edge for what floats". Eight in all.
- Album rail (the owner, 2026-10-23): Diagrams, Presentations and Case study leave the rail, with the "Layout & templates" group: they are amaca.design's own slots, not this system's. The table demo gains two columns (Client, Role).
- Search field (the owner, 2026-10-23): the album's search bar becomes a text-input variant (`.search-field`), and the album uses the system's classes for it.
- Text input and select square (the owner, 2026-10-23): radius authored to `--r-none` for visual coherence, the site's 6 · 6 · 12px shown as the before; the select's chevron balanced (`--s-3-5` in, the glyph `--s-5` from the edge, as the value). The select becomes the listbox, authored over the arbitrated field (its menu: the popover's material), the check under the chevron, the amaca keyboard; the open menu in the anatomy, as amaca.design.
- Table of contents becomes its own component (the owner, 2026-10-23), measured on the article with the pointer and the scroll: a sticky slot, a card that widens on hover over the body (`--d-panel`, new, 200ms, arbitrated), two levels cut to one line, the current link mint with a mint rule, the share row inside; Open Sans, not Fira Code, from 700px; the hard shadow from 1024px. Page § 61, "Only in this system". → Superseded 2026-10-23: renamed Bookmark, its share row removed.
- Divider, both axes readable and coherent (the owner, 2026-10-23): the horizontal rule and the label span their container (they collapsed to nothing in a flex parent); the vertical one is the same 1px rule turned, `--s-6` each side.
- Text is a role, not a component (the owner, 2026-10-23): Headings, Paragraph and Quote leave the registry as components and become one `role` row (new state); their rules move under Typography (§ Roles in markup) and their pages leave the album rail, the specimens shown on the Typography page (§ 02.2, § 02.7). KPI and statistics stop being organisms (reverses 2026-10-22): the figures are roles (Figure, Figure label, Trend, new rows of the role table), the titled block (`.kpi`, `.stats` and their titles) a container rule. No class changes.
- Notice bar rebuilt from the render (the owner, 2026-10-23: "the notice banner is like this"): the cookie bar the page injects (`cookie_banner-*`) replaces the reading of the sheet's `banner-*` family, which is the home's marquee strip. New parts `.notice-text`, `.notice-scrim`, the container rule `.notice-layer`, and `.btn-primary.on-accent`; `.notice-link` and `.notice-btn` retired. Sentence-case title, actions stacked on the right from 1024px; the album shows it with a horizontal anatomy, as the header.
- Footer rebuilt from the render (the owner, 2026-10-23: "same thing for the footer"): the accent band with the brand lockup (an image on the site, set as text), the line inviting to the social row and the page links, over the ground band with SVG social icons and the legal line; each width shows its own set. New parts `.footer-top`, `.footer-start`, `.footer-brand` (+ lead, name, tag), `.footer-find`, `.footer-nav`, `.footer-link`, `.footer-bottom`; `.footer-logo` retired. Horizontal anatomy and a three-width demo, as the header.
- Crawler, new component (the owner, 2026-10-23: "the crawler component is missing"): the home's moving strip, the sheet's `banner-*` family; the line slides on `--d-marquee` (tokens already there, no component played them) and gives way, from 700px, to a row of links and icons under the pointer. Links in bone as the reference (the owner); the loop pauses under the pointer and the keyboard (authored, L12). Album § 59, horizontal anatomy, the rest state only.
- Table of contents renamed Bookmark (the owner, 2026-10-23): classes `.toc*` become `.bookmark*`; the share row (`.toc-share`, `.toc-share-label`) leaves the component, the owner's render of the original has no social icons. Footer: --s-4 more under the accent band (option B), the mail icon filled as the site's.
- Album rail, "Only in this system" reordered (the owner, 2026-10-23): Rotator 58, Crawler 59, Notice bar 60, Bookmark 61, Footer 62 (the footer last; the form banner removed the same day).
- Bookmark: the current section follows the scroll, written as a rule (the owner asked, 2026-10-23): a heading becomes current as it passes through the top fifth of the viewport, either way, measured on the harness article. Crawler links `--s-3` apart, the connective its own item (option C).
- Textarea square (the owner, 2026-10-23): `--r-none` as the input and the select, the last field exception closed; the site's 6 · 8 · 16px stays on record at the rule.
- Form banner removed (the owner, 2026-10-23): the album's version (newsletter, one field, a success pill, a sprint band) was assembled from the sheet's keys and matched no page; the rendered block is a composition of fields and a button, a container left to the page tool. `.form-banner`, `.form-body`, `.form-inputs`, `.form-submit`, `.form-cta`, `.form-error`, `.form-success`, `.form-eyebrow` retired Nothing of it stays in the contract.
- Article template removed with its rail group, Applied (the owner, 2026-10-23: Carlo keeps the freedom to compose his pages): `.article-title`, `.article-heading`, `.text-article`, `.byline` and its parts retired, with the article type roles and their tokens; `.link` stays as its own row, the Bookmark stays. Known issues 6 and 7 (article code, article title leading) go with it.
- Accessibility reviewed (the owner, 2026-10-23): the focus ring takes `--ink-on-accent` on every accent surface (the footer's top band and the crawler join the notice bar); bone on the accent (3.35 : 1) flagged where it is text and recorded as non-text on the cookie glyph; the mint pair no longer carries text; floor 6 reworded, floor 7 (the notice bar and the keyboard) added; the album page aligned (danger 4.45, not 4.39).
- Album specimens stay inside their card (the owner, 2026-10-23: "the bookmark leaves the page… the modal too"): every `.kit-stage` isolates its stacking, so a modal, a select menu, the bookmark or the notice scrim never paints over the album bar. `tools/verify-album.js` gains check 13 (each stage scrolled under the bar, the bar wins the hit test; red on the build before, green after) and check 12 (no container as an anatomy, C9).
- Changelog by date and Mentioned reviewed (the owner, 2026-10-23): entries regrouped by day, superseded ones marked where they stand, the release block named as a snapshot; the sheet's own stacked card joins Mentioned.
- Overview and Documentation reviewed (the owner, 2026-10-23): counts brought to the day (42 registry rows, 239 classes, 234 Figma Variables, 6 + 13 checks, 18 tests, 5 source defects); the origins named as four sources and one overstate; the album's cheat sheet squares the fields; the overview's opening paragraph follows the principles (the grid separates; one interaction pair, motions of their own); the files table names the album gate, the MCP server and its tests; the release checklist runs all three gates; `updated` and `last_synced` 2026-10-23.
- The package is a gift (the owner, 2026-10-23): `LICENSE` opens with the terms (every right to Carlo Frinolli, no conditions, nothing owed; moral rights not exercised; MIT for everyone else), the README carries the dedication and the terms in short; the album footer and `llms.txt` say so. README, `llms.txt`, the skill, NOTES.md and tools/README.md brought to the day; HANDOFF.md removed.

**2026-10-22**
- Law and Conventions name what holds each rule: a `check_compliance` rule, `gate` or `review`. New rows: L12 (pause for motion over 5 seconds), L13 (the floor in markup), C7 (`!important`), C8 (canonical HTML). L2 names every literal family; L3 records the large button's 600 from 1024px, which the stylesheet already drew; L7 lets a control move the ring to a part.
- One button shape per page (the owner, 2026-10-22): square by default, `data-shape="pill"` rounds every button with a box; `.btn-pill` and `data-shape="square"` retired; new L14. L4 names the Motion index as the list of legal pairs for an animation; the section reveal and the marquee get their rows.
- The stacked card as the journal renders it (the owner, 2026-10-22: "the stacked hover is not right"): a 2px edge, bone and rounded on a phone, accent from 700px, square from 1024px, no hover; the 4px ink edge and its hover came from a sheet variant on no page.
- The work tile (the owner, 2026-10-22: "the card is this one"): `.card-gallery` rebuilt from the home as rendered (wash, picture, lead with tags, accent title, the tile as the link) and shown first on the Card page; new parts `.card-gallery-media` `-text` `-lead` `-title`; its grid `.card-gallery-grid` is a container rule, listed in § Layout · Containers, not a part.
- Notice bar always anchored at the bottom, stated as a rule; the cookie button joins it as `.notice-reopen` (a new filled round button, `.btn-round.is-filled`, rendered: 48px, accent, `--sh-lift`; the source's hover scale dropped, L5). The cookie button's taxonomy, open since 2026-10-22, is settled. The album's anatomy shows grid above the notice bar and around the crawler.
- Accordion opens and closes in motion (L11), and its anatomy shows one open row (the owner, 2026-10-22).
- Accordion and Timeline leave the Card page (the owner, 2026-10-22): each has its own page and its own DESIGN.md section; classes unchanged, the registry row `Card · timeline` is now `Timeline`.
- Pagination arrows and window (the owner, 2026-10-22): seven boxes, six on the first and last page (no arrow there); five consecutive pages, the current one in the centre from page 3 to last − 2; the album demo pages for real.
- The MCP scan holds the new rules and names the law of each finding; every cite it returns opens with `get_design_section`, which also reads a path (`Shapes › Radius`).
- `--danger` moves to the 700 step, the ramp's most legible red (4.45 : 1, still flagged by decision); `--warning` added, the amber 100 step (9.23 : 1), with `.alert-warning` (2026-10-22).
- Round and icon buttons fold into Button (2026-10-22): one family, the Icon only group of its page; the two separate pages are gone.
- Swatch derived (2026-10-22): `.swatch` (the inline marker) and `.swatch-tile` with its fill and meta, on the card's hairline; the fill through `--sw` (new token, transparent by default). The album's token pages now use the component; slot 40 opens.
- Arbitrated chips cite their source (2026-10-22): the hint names the sheet class and the page with its date, beside the two readings.
- Swatch gains the horizontal tile, `.swatch-tile.is-row` (2026-10-22): the fill beside the meta, as the type rows.
- Two album regressions fixed (2026-10-22): Replay wiped each easing ball's own curve (all ran `ease`); the page-motion cards let the marquee run out of the card and across the page. A rendered gate, `tools/verify-album.js`, now catches both.
- The easing balls run ten round trips, then stop (2026-10-22): long enough to catch the overshoot; past 5s, so the button pauses and plays them (WCAG 2.2.2), and replays them once they stop.
- The text button keeps 8px between label and icon at rest (2026-10-22, authored · consistency): the sheet's 0 left the arrow on the label once every type carried an icon; hover still opens to `--s-6`.
- The button icon is the site's own (2026-10-22): Material's arrow_forward, filled, `--s-6` (1.5rem), read off the rendered buttons; the album's thin stroke arrow is gone. On hover the label stays and only the icon leaves (authored · stability): a negative end margin equal to the gap's growth, so a centred button no longer moves its label.
- Motion cards on rows of four from 1024px, two from 700px (2026-10-22), as the radius cards: the overshoot keeps two cells.
- `.alert-info` and `--info` struck (2026-10-22): the info alert repeated the plain one, and cobalt has no role in the source (open question 5). Alert keeps four variants, plain, success, danger and warning, shown on one row of four in the album from 1024px.
- Arbitrated chips name the URLs (2026-10-22): the page reading lists the pages where the value renders, checked on the live site (the button's square on fifteen pages, `--s-18` on the six case studies); the timeline, textarea and field sources point at their real Italian paths. The blur discs take the accent; the layout tabs run their rule to the card edge and centre each width; the tooltip's anatomy shows the tooltip open.
- Disabled shows the no-entry cursor (2026-10-22): § 12 drops `pointer-events: none`, which hid the cursor; a disabled checkbox or radio takes it on its box too. A disabled checkbox or radio row takes `--ink-faint` instead of the opacity: the browser already greys its box, and the two dimmings together hid a disabled check. The anatomy shows the one checked option; the states end on disabled checked and disabled selected. Checkbox and radio pages: the group is the demo, and the states run in a row as the button's (default, checked or selected, focus, disabled, disabled with a value).
- Switch derived (2026-10-22, derived · authored, decision: the owner asked for it): `.switch`, a pill edged in the full ink with an ink knob; on, the pill fills with the accent and the knob takes `--ink-on-accent`. From the option row (the label) and the round button (the circle on an edge); the round button's soft edge reads 2.63 : 1, under the 3 : 1 a control's boundary needs, so the derived edge is the full ink.
- L11 (2026-10-22, authored): a container that changes size moves there on `--d-quick` · `--ease-standard`, the button's hover; the album's tabs morph the panel's height and the layout frame's width.
- Containers are rules, not components (2026-10-22, ratified): `.section*`, `.media-well`, `.card-grid`, `.card-actions`, `.btn-round-row`, `.avatar-group`, `.toast-region`, `.skeleton-stack`, `.table-scroll`, `.kpi-grid`, `.stats-grid` leave the component pages and form one registry row of rules, listed in § Layout · Containers. The Section shell page is gone; Toast and Skeleton show their parts as specimens; the table shows bare. Article moves to Applied, a template; header, footer, notice and form banner stay components (organisms).
- `.btn-round-row` becomes a rule of the round button, no longer a specimen; the Icon only group reads round, floating round, icon (2026-10-22).
- One text button (2026-10-22, authored · decision): the sheet draws it twice, without its icon (`.btn-ghost`) and with it (`.btn-link`); they were duplicates and fold into `.btn-ghost`, the icon optional, with the behaviour the page renders (the cards' secondary: 8px block padding, the gap opens on hover, mint on press). `.btn-link` is retired; three types remain. The on-accent ghost is shown on a stage filled with the accent, and it behaves as every ghost: on hover only the icon moves, rightward.
- The rail's mark spans its two lines (2026-10-22, decision: the owner): `--s-9` × `--s-11`, nudged `--s-1` down, so the F starts at the cap height of the name and the ring sits on the baseline of the meta; the gap to the text goes to `--s-2`, so the name fits the rail.
- The bone loader struck (2026-10-22, decision: the owner): `.loader-ink` and `assets/loader-ink.svg` go; the loader ships in the accent only. The bone brand mark stays.
- Loader XL (2026-10-22, decision: the owner): `.loader-xl`, `--s-48` (192px), the anatomy specimen of § 24, so the droplets and the ring read up close; the variants run four per row.
- Loader derived (2026-10-22, derived · authored, decision: the owner asked for it): the mark, liquid. The droplets compose the F (2 × `--d-pulse`, `--ease-standard`, the orbit slowing to rest), hold it (`--d-reveal`) and let it go (2 × `--d-pulse`, `--ease-pulse`, the orbit speeding up the same way): one 8.8s loop, never a ping-pong. `.loader` `.loader-mark` (`--s-12`, the floor) `.loader-label` `.loader-ink` `.loader-lg`; the motion lives in `assets/loader.svg` and `loader-ink.svg`, the still mark in `assets/mark.svg` and `mark-ink.svg` for reduced motion. Slot 24 opens; Loader leaves the off-system list.
- The brand mark arrives as liquid (2026-10-22, decision: the owner): `assets/brand-mark.svg` and `brand-mark-ink.svg`, once, in 2 × `--d-pulse`; § 00.1 shows both, with Replay. All six files are generated by `lab/bake-assets.js`.
- Slider derived (2026-10-22, derived · authored, decision: the owner asked for it): a `--bw-2` line, the accent up to `--slider-fill` and `--ink-faint` after, an ink thumb that grows on hover; the field label above with the value in the progress grammar, the two ends in mono below. New token `--slider-fill` (0%), set by the page. No range pair. The switch gains the same hover: the knob grows to `--s-4`.
- Progress gets its own page (2026-10-22, decision: the owner): the rail's Progress no longer opens the data-viz page; the page shows the bar alone (label, track, fill, value). `.progress-block` with `.progress-title` becomes a composition rule (§ Layout · Containers). KPI and statistics stay as organisms, `mentioned · authored`, on their own page under "Only in this system" (slot 62); Charts (slot 44) goes off, since no chart is in the system. The registry's data-viz origin corrected to `mentioned · authored`, as ratified on 2026-10-21. The track stays `--surface-raised` (decision: the owner): the value is printed beside it. → Superseded 2026-10-23: KPI and statistics are type roles and a container rule (Text is a role).
- Modal (2026-10-22, decision: the owner): the edge goes to the ink (`--border`) under the ink hard shadow, the article card's material; the accent edge under a white shadow read as a misprint. The confirm is a Primary (square outline), not the Filled pill. Fixed: `max-height` reads the viewport (`100dvh`), not the parent, so a dialog shown in place (the album) is no longer cut at its parent's height.
- Modal page: one Demo, as amaca (2026-10-22, decision: the owner). The dialog sits in place; Cancel, Proceed or the close hide it and a button in its place opens it again; the card keeps its height. The separate live trigger is gone.
- Popover page: two demos, as amaca (2026-10-22, decision: the owner). A simple popover (title and body) and the arbitrated hint the origin chips open (the sheet and the page side by side, the URLs where the value renders), built by the same function as the chips, so the demo never drifts from the real one. Each opens on hover and focus of its trigger, as the chips do.
- Tooltip states removed from the album (2026-10-22, decision: the owner): a show and hide reads in the demo; the states row added nothing.
- Popover never taller than the view (2026-10-22): a cap on 100dvh, a scroll inside, and the placement takes the larger side when neither holds the panel; the hint of a long arbitration no longer runs off the screen. The album's second demo is named Detailed.
- The header follows the rendered site (2026-10-22, the owner asked for the site's own bar): the top bar at every width with the brand, the language button (globe, code, chevron) and the menu icon whose bars turn into an X; the menu with its large links opens over the page. New `.nav-brand`, `.nav-end`, `.nav-lang-chevron`, `.nav-toggle`; `.nav-lang` is the accent button; `.nav-btn`, `.nav-sublink` and `.is-active` struck to § Mentioned. `--ground-bar-mobile` reads 0.85, the page's tint (arbitrated). The album's anatomy shows the closed bar over the grid; its Variants show the header in a page at three device widths (laptop, tablet, mobile), as amaca.design: scroll and the bar stays, the icon opens the menu.
- Breadcrumb hover (2026-10-22): an underline in the accent, as the article page renders it; the mint was a derivation that contradicted its own state row. The language list also stands as a variant on the Select page.
- Hover leaves every states row of the album (2026-10-22, decision: the owner): a hover is read by pointing at the demo, not from a frozen copy. The hover rules stay in the contract (§ 3.0.1 State grammar, the Motion index).
- Blur cards (2026-10-22): one line of words crosses the bar's edge, sharp above and blurred below; a larger disc runs under the bar.

**2026-10-21**
- Spacing read off the rendered pages (seven pages, 375 / 768 / 1440px, 2026-10-21): every atom renders; `--s-18` (72px) added from instance rules on section wrappers; eight off-scale values recorded in the register, not tokenised; `--s-neg-6` also renders on the slider. The spacing page shows counts per width.
- `--r-pill` retired (2026-10-21): it duplicated `--r-full` (9999px) and resolved to 0 under `data-shape="square"`, a token named pill that could be square. The four pill buttons read `--r-full`; the square version is one rule in `components.css`. No rendering changes.
- The button family regrouped as amaca (2026-10-21): four types (outline, filled, text, text + icon) and one size scale for every type (sm · md · lg). `.btn-lg` added from the outline the site renders; `.btn-sm` changes measures only; `.btn-secondary` folds into `.btn-link` (`.btn-link.btn-lg` in the card); `.btn-accent` retired (sheet only, no page uses it); labels never break.
- The textarea, authored (2026-10-21): five lines at rest, it grows with the text, no native grip; an optional character count in the corner (`.textarea-wrap`, `.textarea-count`) for a field with `maxlength`. The site's field collapses to one line under a white grip.
- Avatar initials and the pressed chip are derived, not authored (2026-10-21): the accent versions were our own first derivation, not the source's; a derivation that fails AA is fixed in its rule, never with an overstate on top.
- The chip takes the small button's type (2026-10-21): Space Mono 700 uppercase at `--t-btn-sm`; Open Sans 400 at `--t-small` read thin. The dismiss sits as far from the edge as from the label.
- Popover derived (2026-10-21): the modal's material at `--bw-1`, no shadow, no backdrop; `.popover` `.popover-title` `.popover-body` on the `popover` attribute. It fills the album's empty slot 27 because the docs site uses it: the origin chips explain themselves on hover, and a click on `authored` shows the source beside the system.
- Avatar group re-derived (2026-10-21): circles side by side on `--s-2`, no overlap, no mask, no stroke — a derived part takes no treatment the source does not use. The group is derived only (the authored mask is gone).
- A fourth source, `mentioned` (2026-10-21): named in the component sheet, on no page measured (twenty-one pages, English and Italian, by class and by element). Components only: a token declared on `:root` is canonical even if no page reads it. Ratified and kept as `mentioned · authored`: the text button, the md of text + icon, the small size, radio, the data-viz family, the accordion card, quote, serif, the mono eyebrow and caption, the language switch. Checkbox is canonical (the case studies' consent box); textarea is canonical (the Italian contact, journal and podcast pages). Not kept: the mint button, listed under § Mentioned. Chip: the canonical mint, dashed.

**2026-10-20 — the second evidence** (the article page, measured at 375, 768 and 1440px; motion off the running page)
- The size ramp is redeclared at ≥700px and ≥1024px; both blocks added to `tokens.css`.
- `.h1` and `.lead` follow the rendered hero (weight, tracking, line-height, the lede's lg step and its ink colour, with `.is-accent` for the sheet's accent); `.btn-pill` is a secondary shape, the basic button renders square; the component sheet's defaults are recorded at each rule.
- The Article family: `.article-title`, `.article-heading`, `.text-article`, `.link`, `.byline`, `.toc` and their parts. Avatar and breadcrumb move from derived to evidenced. → Superseded 2026-10-23: the article template left the system; `.link` and the Bookmark stay.
- Rendered values the sheet does not carry: five z-index layers, `--tint-idle`, `--tint-veil`, the reveal, rotator and marquee motions.
- Two more inherited defects: code outside the mono (6), a hover that moves the layout (7). → Superseded 2026-10-23: both left with the article.
- Motion read off the running page (`tools/capture-motion.js`, 8 pages): the rotator becomes a component, `.rotator` with `.is-2` … `.is-8` and the source's keyframes verbatim, on `--d-word` and `--ease-overshoot`.
- The desktop field follows the rendered contact form (2px edge, Open Sans 400 at `--font-md`, larger labels from 1024px); the placeholder keeps the site's gray-500 (`--placeholder-ink`, 3.62 : 1), flagged.
- The docs site follows the amaca.design album: the same slots and numbers (Actions, Inputs, Feedback, Overlays, Navigation, Containers, Data display), empty slots shown disabled, this system's own pages in their own group; search and the arbitrations register as on amaca.design and the Sweep.
- Origins under every specimen (canonical, arbitrated, derived as sources; authored as an overstate), as in the DS manager, without deprecated; the registry's state `canonical` is renamed `specified`.
- The button shape in two versions (`--r-pill`, `data-shape="square"`); the round button (canonical) and the icon button (derived); the skeleton becomes canonical in shape and pulse, authored in fill (rule L10). → Superseded: `--r-pill` retired 2026-10-21; one shape per page, `data-shape="pill"` (L14), 2026-10-22.
- Radius read off the rendered pages (seven pages, 2026-10-20): fields soften per width (6 / 6 / 12px, textarea 6 / 8 / 16px), the gallery hover takes 12px from 700px, the timeline card is square; the radius table separates rendered from sheet-only. → Superseded 2026-10-23: every field is square (`--r-none`); the site's radii stay on record at the rules.
- Accessibility pass (2026-10-20): avatar initials in ink (were the accent, 3.86 : 1); the pressed chip inverts (was 3.86 : 1); the focus ring takes `--ink-on-accent` on accent surfaces (was 1.00 : 1); the avatar group is masked, no stroke (superseded 2026-10-21: side by side on the default gap). Flagged, not fixed: `--danger` 4.39 : 1, small targets, the rotator under reduced motion, infinite motion without a pause.

**As released (2026-10-19)** — a snapshot of the first build; the dated entries above change it (the button grammar, `--info`, the counts and the gates among them).

**Added**
- 19 evidenced component families transcribed with `src:` traces; 13 derived families (badge, chip, alert, toast, modal, tooltip, tabs, table, avatar, skeleton, divider, pagination, breadcrumb) built from the tokens.
- The six-button grammar: `.btn-primary` (outline square, the source's base), `.btn-filled`, `.btn-secondary`, `.btn-ghost`, `.btn-link`, `.btn-accent`; `.btn-sm`; `.btn-pill`.
- `theme.css`: the base layer with the focus ring, selection, reduced motion.
- Derived tokens, all aliases: `--focus-width`, `--focus-offset`, `--focus-ring`, `--opacity-disabled`, `--scrim`, `--info`, `--d-reduced`.
- `verify-ds.py`: five checks on the CSS. `tools/verify-album.js`: nine checks on the rendered album (Playwright). `skill/`: the `carlofrinolli-frontend` Agent Skill. `figma/`: the Variables spec.

**Changed (applied fixes)**
- `--caption-ink` → `--ink-muted` (was `--black`, 1.20 : 1).
- Data-viz wrappers transparent; progress track `--surface-raised` (was accent on accent).

**Dropped**
- `--swiper-theme-color` (a third-party runtime default, not a design decision).

## Mentioned

What the component sheet names and no page uses, and the author did not ratify. Out of the system, listed so nothing the source says goes missing.

| In the sheet | What it is | Where it would sit | Why it is out |
|---|---|---|---|
| `.accentfull-main` | A filled button in mint (`--accent-2`), a pill | Button, a tone of the filled | Four rules in the sheet, no instance on the twenty-one pages measured; not ratified (2026-10-21) |
| `.header-sublink` | A second-level link under a menu link, in the accent, Fira Code at desktop | Header, inside the menu | No page renders it (2026-10-22); was `.nav-sublink`, struck |
| `.header-button` | A text button labelled Menu, Space Mono bold, accent from 700px | Header, the menu trigger | The site opens its menu from the icon, `.nav-toggle`; no page renders the text button (2026-10-22); was `.nav-btn`, struck |
| `cardsstacked-*` (the sheet's own variant) | A stacked card with a 4px ink edge; its hover thins the edge to the accent, rounds it and lays a wash | Card · stacked | No page renders it; the journal's list card (`cardsstacked-list-*`) is the system's `.card-stacked` (2026-10-22) |

## GAPS

Every section the source cannot support, and what is missing inside the ones it can.

| Section | Status | What the source lacks |
|---|---|---|
| Overview · identity | partial | Only what the CSS and the copy show; no stated purpose, audience or history |
| Colors · semantic | partial | The source has no error, warning or info hue: `danger` and `warning` are steps of the accent's ramp, `success` reuses the mint; there is no info role |
| Typography · fluid headings | none | No `clamp()`; the ramp is redeclared per breakpoint (14 / 15 / 16px base), not interpolated |
| Typography · line heights | partial | 59 distinct values; 46 under 16 uses are divergences |
| Typography · weights | partial | 100, 200, 800, 900 occur (16 declarations) — not steps |
| Typography · raw sizes | divergence | 24 raw px sizes in 139 declarations (data-viz, bespoke titles) |
| Spacing · sub-2px | none | No 1px spacing step |
| Spacing · instance values | divergence | 8 rendered values off the scale, one or two instances each (18, 34, 52, 60, 264, −40, −4, −1px) |
| Layout · sidebar, gutter | none | No sidebar; no gutter token (the grid is percentage columns) |
| Stacking · scrim, menu, popover, toast layers | partial | 8 values (3 in the sheet, 5 rendered); the derived overlays share `--z-overlay` |
| Shadow · elevation scale | none | 3 unrelated values, 8 uses |
| Materials · glass | none | One bar material, reused as the scrim |
| Focus tokens | derived | No outline, offset or ring anywhere in the source; aliases added |
| Size · icons, widths | none | No icon rule; 44px only as a swiper variable, reused as the touch target |
| Components · `:focus-visible`, disabled, error | derived | 0 rules in the source |
| Components · input hover / focus | none | Resting state only on every control |
| Components · checkbox / radio glyph | native | `accent-color` is the one derived touch |
| Components · numerals right rule | gap | `border-right-width` is an empty value in the source |
| Components · stepper, file upload | off-system | Not in the source, not derived in v1.0.0; postponed by the owner (2026-12-02) |
| Motion · page motions as components | partial | The rotator and the crawler are components (§ 14, § 15); the reveal is rendered and tokenised, no component plays it |
| Iconography | none | No icon rule |
| Voice & tone | partial | A vocabulary and a typographic register read off the copy; no rules stated by the author |
| Multi-deploy · React, DTCG | none | HTML and Figma only |
