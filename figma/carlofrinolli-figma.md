# CarloFrinolli — Figma Variables spec · v1.0.0

Generated from `styles/tokens.css` (every `:root` declaration, in file order). Regenerate on every release; never hand-edit. Direction is one-way: `tokens.css` → Figma. On conflict, `DESIGN.md` wins.

**Conventions.** One Figma file, eight collections. One colour mode (the system is dark, single theme); the Type collection carries three modes, `base`, `md` (from 700px) and `lg` (from 1024px), because the size ramp is redeclared at each breakpoint: a `type/size/*` Variable lists its three values and the `type/role/*` aliases follow the frame's mode. The slash-separated name mirrors the token hierarchy; Figma renders `/` as a folder. An alias Variable points at the Variable named in its value. Lengths are in px (the source's rem × 16, since `html` sets no font-size). The `-rgb` twins of the colour primitives are not projected: Figma carries the triplet inside the Color. Durations are in ms. A gradient is not a Variable type in Figma: `--gradient-accent` becomes a colour style whose two stops are bound to the Variables named. Bind every fill, stroke, corner radius, padding, gap and effect on a generated node to a Variable; no raw values.

| Collection | Variables |
|---|---|
| Color primitives | 28 |
| Color roles | 37 |
| Type | 84 |
| Spacing | 48 |
| Radius | 8 |
| Border | 5 |
| Shadow | 6 |
| Motion | 18 |
| **Total** | **234** |

## Color primitives

| Variable | Token | Type | Value | Provenance | Source |
|---|---|---|---|---|---|
| `color/vermilion/100` | `--vermilion-100` | Color | #FFAB00 | evidenced |  |
| `color/vermilion/300` | `--vermilion-300` | Color | #FF7800 | evidenced |  |
| `color/vermilion/500` | `--vermilion-500` | Color | #FF4500 | evidenced |  |
| `color/vermilion/700` | `--vermilion-700` | Color | #FF1200 | evidenced |  |
| `color/vermilion/900` | `--vermilion-900` | Color | #FF0021 | evidenced |  |
| `color/abyss/100` | `--abyss-100` | Color | #56DCF0 | evidenced |  |
| `color/abyss/300` | `--abyss-300` | Color | #0CA5C0 | evidenced |  |
| `color/abyss/500` | `--abyss-500` | Color | #011D22 | evidenced |  |
| `color/abyss/700` | `--abyss-700` | Color | #010A0F | evidenced |  |
| `color/abyss/900` | `--abyss-900` | Color | #000507 | evidenced |  |
| `color/bone/100` | `--bone-100` | Color | #FFFFFF | evidenced |  |
| `color/bone/300` | `--bone-300` | Color | #FFFFFF | evidenced |  |
| `color/bone/500` | `--bone-500` | Color | #FCFCFC | evidenced |  |
| `color/bone/700` | `--bone-700` | Color | #BCBCBC | evidenced |  |
| `color/bone/900` | `--bone-900` | Color | #7C7C7C | evidenced |  |
| `color/mint/100` | `--mint-100` | Color | #81FFFF | evidenced |  |
| `color/mint/300` | `--mint-300` | Color | #42FFE6 | evidenced |  |
| `color/mint/500` | `--mint-500` | Color | #02D2A6 | evidenced |  |
| `color/mint/700` | `--mint-700` | Color | #015442 | evidenced |  |
| `color/mint/900` | `--mint-900` | Color | #000000 | evidenced |  |
| `color/cobalt/100` | `--cobalt-100` | Color | #E4F0FB | evidenced |  |
| `color/cobalt/300` | `--cobalt-300` | Color | #82BAED | evidenced |  |
| `color/cobalt/500` | `--cobalt-500` | Color | #145189 | evidenced |  |
| `color/cobalt/700` | `--cobalt-700` | Color | #103F6B | evidenced |  |
| `color/cobalt/900` | `--cobalt-900` | Color | #071D31 | evidenced |  |
| `color/black` | `--black` | Color | #000000 | evidenced |  |
| `color/gray/500` | `--gray-500` | Color | #6B7280 | evidenced |  |
| `color/transparent` | `--transparent` | Color | transparent (alpha 0) | evidenced | src: --color-transparent |

## Color roles

| Variable | Token | Type | Value | Provenance | Source |
|---|---|---|---|---|---|
| `color/role/ground` | `--ground` | Color (alias) | color/abyss/500 | evidenced | src: html{background-color:var(--color-1)} · *-wrapper bg (48 base + 29 mq) |
| `color/role/ink` | `--ink` | Color (alias) | color/bone/500 | evidenced | src: color: rgb(var(--color-2-rgb)/…) — 654 rules |
| `color/role/ink-muted` | `--ink-muted` | Color (alias) | color/bone/700 | evidenced | src: color: rgb(var(--color-2-700-rgb)/…) — 42 rules (.cs-*, numerals paragraph, after_title) |
| `color/role/ink-faint` | `--ink-faint` | Color (alias) | color/bone/900 | evidenced | src: border-top-color: rgb(var(--color-2-900-rgb)/…) — 8 rules |
| `color/role/ink-on-accent` | `--ink-on-accent` | Color (alias) | color/abyss/500 | evidenced | src: .button-main:focus color: rgb(var(--color-1-rgb)/…) · .bannerform-button · .cardstimeline-cards-number |
| `color/role/accent` | `--accent` | Color (alias) | color/vermilion/500 | evidenced | src: color: rgb(var(--color-0-rgb)/…) — 654 rules · border-color — 83 · background-color — 164 |
| `color/role/accent-deep` | `--accent-deep` | Color (alias) | color/vermilion/700 | evidenced | src: color: rgb(var(--color-0-700-rgb)/…) — 3 rules |
| `color/role/accent-2` | `--accent-2` | Color (alias) | color/mint/500 | evidenced | src: color: rgb(var(--color-3-rgb)/…) — 90 rules, all :active/:focus · .accentfull-main bg · .bannerform-success_message bg |
| `color/role/border` | `--border` | Color (alias) | color/bone/500 | evidenced | src: border: 1px solid rgb(var(--color-2-rgb)/…) — 25 · border-color — 53 |
| `color/role/border-accent` | `--border-accent` | Color (alias) | color/vermilion/500 | evidenced | src: border: 2px solid rgb(var(--color-0-rgb)/…) — 105 (the button edge) |
| `color/role/border-accent-2` | `--border-accent-2` | Color (alias) | color/mint/500 | evidenced | src: .button-main:active border-color: rgb(var(--color-3-rgb)/…) |
| `color/role/success` | `--success` | Color (alias) | color/mint/500 | evidenced | src: .bannerform-success_message background-color |
| `color/role/danger` | `--danger` | Color | #FF2817 | derived | DERIVED · AUTHORED (2026-10-22, value 2026-12-02): the source paints its one error line (.bannerform-error_message, catalog only, never rendered) in the accent; an error must not be the brand colour. The 700 step (#FF1200) read 4.45 : 1 on --ground; this is that step lightened by the least that reaches 4.5 : 1 on every surface the token is used on (4.64 : 1 on --ground, 4.51 : 1 on the alert wash; owner approval 2026-12-02) |
| `color/role/warning` | `--warning` | Color (alias) | color/vermilion/100 | derived | DERIVED (2026-10-22): the source has no warning hue; the amber step of the accent's ramp, 9.23 : 1 on --ground |
| `color/role/placeholder-ink` | `--placeholder-ink` | Color (alias) | color/gray/500 | evidenced | src: the placeholder as the site renders it — 3.62 : 1 on --ground, below AA: FLAGGED, kept as is (2026-10-21) |
| `color/role/caption-ink` | `--caption-ink` | Color (alias) | color/role/ink-muted | evidenced | src: *-image_caption color: rgb(0 0 0/…) — 144 rules, 1.20 : 1 on --ground. APPLIED FIX (DESIGN.md § Accessibility, known issue 1): re-aliased to --ink-muted (9.21 : 1); the source value is --black |
| `color/gradient/accent` | `--gradient-accent` | Style (gradient, not a Variable) | linear, to top right: color/vermilion/300 -> color/vermilion/900 | evidenced | src: --tw-gradient-from: rgb(var(--color-0-300-rgb)/1) … --tw-gradient-to: rgb(var(--color-0-900-rgb)/1) — 2 rules (one card title) |
| `color/opacity/faint` | `--tint-faint` | Number | 0.05 | evidenced | src: --tw-bg-opacity: 0.05 — 13 (image_container wash, stacked card hover) |
| `color/opacity/fill` | `--tint-fill` | Number | 0.1 | evidenced | src: --tw-bg-opacity: 0.1 — 14 (stacked card active) |
| `color/opacity/text-dim` | `--tint-text-dim` | Number | 0.4 | evidenced | src: --tw-text-opacity: 0.4 — 1 |
| `color/opacity/text-soft` | `--tint-text-soft` | Number | 0.6 | evidenced | src: --tw-text-opacity: 0.6 — 2 · opacity: 0.6 — 15 |
| `color/opacity/bar` | `--tint-bar` | Number | 0.8 | evidenced | src: --tw-bg-opacity: 0.8 — 16 (.header-container, .header-wrapper, toc_container) · opacity: 0.8 — 3 |
| `color/opacity/bar-deep` | `--tint-bar-deep` | Number | 0.85 | evidenced | src: --tw-bg-opacity: 0.85 — 4 |
| `color/opacity/bar-solid` | `--tint-bar-solid` | Number | 0.9 | evidenced | src: --tw-bg-opacity: 0.9 — 1 (.header-top_container_mobile) |
| `color/role/ground-bar` | `--ground-bar` | Color (alias + alpha) | color/role/ground at color/opacity/bar | evidenced | src: .header-container background-color + --tw-bg-opacity: 0.8 |
| `color/role/ground-bar-mobile` | `--ground-bar-mobile` | Color (alias + alpha) | color/role/ground at color/opacity/bar-deep | evidenced | src: .header-top_container_mobile. ARBITRATED: the sheet sets 0.9 (--tint-bar-solid); the page renders 0.85 at 375 and 1440px (2026-10-22) |
| `color/role/surface-wash` | `--surface-wash` | Color (alias + alpha) | color/role/ink at color/opacity/faint | evidenced | src: .contentimage-*-image_container bg rgb(var(--color-2-rgb)/0.05) |
| `color/role/surface-raised` | `--surface-raised` | Color (alias + alpha) | color/role/ink at color/opacity/fill | evidenced | src: .cardsstacked-*-card:active bg rgb(var(--color-2-rgb)/0.1) |
| `color/role/scrim` | `--scrim` | Color (alias + alpha) | color/role/ground at color/opacity/bar | derived | DERIVED: the page behind a modal — the bar material (--ground at --tint-bar) reused as a veil; no new value |
| `color/opacity/idle` | `--tint-idle` | Number | 0.7 | evidenced | src: .contentlong-form-toc_item opacity: 0.7 — the TOC entries not in view (article page) |
| `color/opacity/veil` | `--tint-veil` | Number | 0.2 | evidenced | src: the back-to-top button bg-black/20 (rendered, 2026-10-20) |
| `color/role/float-fill` | `--float-fill` | Color (alias + alpha) | color/black at color/opacity/veil | evidenced | src: the back-to-top button background |
| `color/role/float-fill-hover` | `--float-fill-hover` | Color (alias + alpha) | color/black at color/opacity/text-dim | evidenced | src: the back-to-top button hover:bg-black/40 (rendered, 2026-10-20) |
| `color/opacity/edge` | `--tint-edge` | Number | 0.3 | evidenced | src: the share buttons' edge, rgb(var(--color-2-rgb) / 0.3) (article TOC, rendered 2026-10-20) |
| `color/role/border-soft` | `--border-soft` | Color (alias + alpha) | color/role/ink at color/opacity/edge | evidenced | src: idem — the 1px edge of the round share button |
| `color/opacity/opacity-disabled` | `--opacity-disabled` | Number | color/opacity/text-dim | derived | DERIVED: every disabled control — the one dim text alpha the sheet has (0.4); the source has no disabled rule |
| `color/role/focus-ring` | `--focus-ring` | Color (alias) | color/role/accent | derived | DERIVED: the accent, 5.09 : 1 on --ground |

## Type

| Variable | Token | Type | Value | Provenance | Source |
|---|---|---|---|---|---|
| `type/family/display` | `--font-display` | String | Space Mono | evidenced | src: font-family: "Space Mono", sans-serif — 722 rules · body{font-family} · headings-main, button-main, before_title |
| `type/family/body` | `--font-body` | String | Open Sans | evidenced | src: font-family: "Open Sans", sans-serif — 562 rules · paragraph-main, image_caption, inputs |
| `type/family/serif` | `--font-serif` | String | Cormorant Garamond | evidenced | src: 36 rules · quotes---centered-main, cs-pull-quote-main, serif-* |
| `type/family/mono` | `--font-mono` | String | Fira Code | evidenced | src: 24 rules · bannerform-before_title, cs-caption-mono-main, cs-eyebrow-mono-accent-main, toc_item |
| `type/size/xs` | `--font-xs` | Number | 10 / 10.42 / 11.11 (modes base / md / lg) | evidenced | src: --font-xs · used 7 |
| `type/size/sm` | `--font-sm` | Number | 11.67 / 12.5 / 13.33 (modes base / md / lg) | evidenced | src: --font-sm · used 330 |
| `type/size/base` | `--font-base` | Number | 14 / 15 / 16 (modes base / md / lg) | evidenced | src: --font-base · used 145 |
| `type/size/md` | `--font-md` | Number | 16.8 / 18 / 19.2 (modes base / md / lg) | evidenced | src: --font-md · used 112 |
| `type/size/lg` | `--font-lg` | Number | 20.16 / 21.6 / 23.04 (modes base / md / lg) | evidenced | src: --font-lg · used 127 |
| `type/size/xl` | `--font-xl` | Number | 24.19 / 25.92 / 27.65 (modes base / md / lg) | evidenced | src: --font-xl · used 190 |
| `type/size/2xl` | `--font-2xl` | Number | 29.03 / 31.1 / 33.18 (modes base / md / lg) | evidenced | src: --font-2xl · used 127 |
| `type/size/3xl` | `--font-3xl` | Number | 34.84 / 37.32 / 39.81 (modes base / md / lg) | evidenced | src: --font-3xl · used 72 |
| `type/size/4xl` | `--font-4xl` | Number | 41.8 / 44.79 / 47.78 (modes base / md / lg) | evidenced | src: --font-4xl · used 50 |
| `type/size/5xl` | `--font-5xl` | Number | 50.16 / 53.75 / 57.33 (modes base / md / lg) | evidenced | src: --font-5xl · used 16 |
| `type/size/6xl` | `--font-6xl` | Number | 60.2 / 64.5 / 68.8 (modes base / md / lg) | evidenced | src: --font-6xl · used 15 |
| `type/size/8xl` | `--font-8xl` | Number | 72.24 / 77.4 / 82.56 (modes base / md / lg) | evidenced | src: --font-8xl · used 29 |
| `type/size/10xl` | `--font-10xl` | Number | 86.68 / 92.88 / 99.07 (modes base / md / lg) | evidenced | src: --font-10xl · used 22 |
| `type/size/12xl` | `--font-12xl` | Number | 104.02 / 111.45 / 118.88 (modes base / md / lg) | evidenced | src: --font-12xl · used 22 |
| `type/size/14xl` | `--font-14xl` | Number | 124.83 / 133.74 / 142.66 (modes base / md / lg) | evidenced | src: --font-14xl · used 7 |
| `type/size/16xl` | `--font-16xl` | Number | 149.79 / 160.49 / 171.19 (modes base / md / lg) | evidenced | src: --font-16xl · used 0 |
| `type/size/18xl` | `--font-18xl` | Number | 179.75 / 192.59 / 200 (modes base / md / lg) | evidenced | src: --font-18xl · used 0 |
| `type/size/20xl` | `--font-20xl` | Number | 200 / 200 / 200 (modes base / md / lg) | evidenced | src: --font-20xl · used 0 |
| `type/size/22xl` | `--font-22xl` | Number | 200 / 200 / 200 (modes base / md / lg) | evidenced | src: --font-22xl · used 0 (same value as 20xl) |
| `type/size/24xl` | `--font-24xl` | Number | 200 / 200 / 200 (modes base / md / lg) | evidenced | src: --font-24xl · used 0 (same value as 20xl) |
| `type/role/h1` | `--t-h1` | Number (alias) | type/size/5xl (50.16) | evidenced | src: rendered hero H1 (home, 2026-10-20) at 375px — the instance override; the component sheet's default is --font-4xl (.headings-main n=36) |
| `type/role/h1-md` | `--t-h1-md` | Number (alias) | type/size/8xl (72.24) | evidenced | src: @media (min-width:700px) .headings-main |
| `type/role/h1-lg` | `--t-h1-lg` | Number (alias) | type/size/12xl (104.02) | evidenced | src: @media (min-width:1024px) .headings-main |
| `type/role/h2` | `--t-h2` | Number (alias) | type/size/4xl (41.8) | evidenced | src: cards *-title base, modal value (28 of 134) |
| `type/role/h2-lg` | `--t-h2-lg` | Number (alias) | type/size/12xl (104.02) | evidenced | src: @media (min-width:1024px) cards *-title, modal value (10/82; tie with --font-xl at 10) |
| `type/role/h3` | `--t-h3` | Number (alias) | type/size/lg (20.16) | evidenced | src: cards *-title, second mode (13/134) · .cardslist-* titles |
| `type/role/h3-md` | `--t-h3-md` | Number (alias) | type/size/xl (24.19) | evidenced | src: Space Mono × --font-xl at ≥700px — 57 rules, the single most frequent heading pair |
| `type/role/h3-lg` | `--t-h3-lg` | Number (alias) | type/size/2xl (29.03) | evidenced | src: Space Mono × --font-2xl at ≥1024px — 51 rules |
| `type/role/eyebrow` | `--t-eyebrow` | Number (alias) | type/size/lg (20.16) | evidenced | src: *-before_title base, modal (24/81) |
| `type/role/eyebrow-lg` | `--t-eyebrow-lg` | Number (alias) | type/size/2xl (29.03) | evidenced | src: *-before_title ≥700px modal (13/57) · ≥1024px (11/58, tie with --font-base) |
| `type/role/quote` | `--t-quote` | Number (alias) | type/size/4xl (41.8) | evidenced | src: .quotes---centered-main base |
| `type/role/quote-md` | `--t-quote-md` | Number (alias) | type/size/10xl (86.68) | evidenced | src: @media (min-width:700px) .quotes---centered-main |
| `type/role/quote-lg` | `--t-quote-lg` | Number (alias) | type/size/12xl (104.02) | evidenced | src: @media (min-width:1024px) .quotes---centered-main |
| `type/role/pull` | `--t-pull` | Number (alias) | type/size/xl (24.19) | evidenced | src: .cs-pull-quote-main base |
| `type/role/pull-md` | `--t-pull-md` | Number (alias) | type/size/3xl (34.84) | evidenced | src: @media (min-width:700px) .cs-pull-quote-main |
| `type/role/lead` | `--t-lead` | Number (alias) | type/size/md (16.8) | evidenced | src: .paragraph-main base (n=13) |
| `type/role/lead-lg` | `--t-lead-lg` | Number (alias) | type/size/lg (20.16) | evidenced | src: rendered lede (home, 2026-10-20) at 1440px: 24px raw, nearest step --font-lg (23.04). The component sheet's default is --font-xl |
| `type/role/body` | `--t-body` | Number (alias) | type/size/base (14) | evidenced | src: .contentimage-left-paragraph · .basic-input-text-description · input/select/textarea text |
| `type/role/small` | `--t-small` | Number (alias) | type/size/sm (11.67) | evidenced | src: Open Sans × --font-sm — 67 base + 64 + 67 mq; cards *-paragraph modal (31/104) · footer-bottom_footer_text |
| `type/role/caption` | `--t-caption` | Number (alias) | type/size/sm (11.67) | evidenced | src: *-image_caption font-size · .cs-caption-mono-main ≥700px |
| `type/role/micro` | `--t-micro` | Number (alias) | type/size/xs (10) | evidenced | src: .cs-caption-mono-main base · .cardstimeline-*-before_title base (Fira Code) |
| `type/role/btn` | `--t-btn` | Number (alias) | type/size/lg (20.16) | evidenced | src: .button-main font-size (n=28) · .basic-main · .basicfull-main · .accentfull-main |
| `type/role/btn-sm` | `--t-btn-sm` | Number (alias) | type/size/sm (11.67) | evidenced | src: .basic---small---white-main · .no-borders---negative---small-main · cards *-button (29/98) |
| `type/role/btn-ghost` | `--t-btn-ghost` | Number (alias) | type/size/md (16.8) | evidenced | src: .no-borders---negative-main · .basic---no-borders-main |
| `type/role/label` | `--t-label` | Number (alias) | type/size/xl (24.19) | evidenced | src: .input-text-basic-label · .checkbox-basic-label · .radio-basic-label |
| `type/role/label-sm` | `--t-label-sm` | Number (alias) | type/size/lg (20.16) | evidenced | src: .textarea-basic-label · .basic-input-text-label |
| `type/role/article-title` | `--t-article-title` | Number (alias) | type/size/2xl (29.03) | evidenced | src: .cs-section-title-mono-main at 375px (article page) |
| `type/role/article-title-md` | `--t-article-title-md` | Number (alias) | type/size/4xl (41.8) | evidenced | src: idem at 768px |
| `type/role/article-title-lg` | `--t-article-title-lg` | Number (alias) | type/size/8xl (72.24) | evidenced | src: idem at 1440px |
| `type/role/article` | `--t-article` | Number (alias) | type/size/md (16.8) | evidenced | src: .basic-white---full-main (article body) at 375 and 768px |
| `type/role/article-lg` | `--t-article-lg` | Number (alias) | type/size/lg (20.16) | evidenced | src: idem at 1440px |
| `type/role/byline` | `--t-byline` | Number (alias) | type/size/lg (20.16) | evidenced | src: .contentauthor-information headings-main (author name) at 375 and 768px |
| `type/role/byline-lg` | `--t-byline-lg` | Number (alias) | type/size/xl (24.19) | evidenced | src: idem at 1440px |
| `type/weight/light` | `--fw-light` | Number | 300 | evidenced | src: 130 rules · Open Sans body (58), Cormorant (21) |
| `type/weight/regular` | `--fw-regular` | Number | 400 | evidenced | src: 513 rules · Open Sans (251), before_title (47) |
| `type/weight/medium` | `--fw-medium` | Number | 500 | evidenced | src: 16 rules · .paragraph-main base, .basic-orange-main |
| `type/weight/semibold` | `--fw-semibold` | Number | 600 | evidenced | src: 170 rules · .headings-main, labels, .accentfull-main, .no-borders-* |
| `type/weight/bold` | `--fw-bold` | Number | 700 | evidenced | src: 507 rules · Space Mono (315), .button-main, card titles (56) |
| `type/lineHeight/display` | `--lh-display` | Number | 0.909 | evidenced | src: @media (min-width:1024px) .headings-main · .quotes---centered-main lg — 16 |
| `type/lineHeight/tight` | `--lh-tight` | Number | 1.05 | evidenced | src: .headings-main base — 16 |
| `type/lineHeight/heading` | `--lh-heading` | Number | 1.125 | evidenced | src: @media (min-width:700px) .headings-main — 20 |
| `type/lineHeight/snug` | `--lh-snug` | Number | 1.2 | evidenced | src: .quotes---centered-main base · card titles — 75 |
| `type/lineHeight/label` | `--lh-label` | Number | 1.25 | evidenced | src: .input-text-basic-label · Cormorant (12) — 40 |
| `type/lineHeight/compact` | `--lh-compact` | Number | 1.286 | evidenced | src: .banner-title · Cormorant · before_title — 30 |
| `type/lineHeight/btn` | `--lh-btn` | Number | 1.4 | evidenced | src: .button-main · .basic-main — 27 |
| `type/lineHeight/normal` | `--lh-normal` | Number | 1.5 | evidenced | src: body{line-height:1.5} · 441 rules |
| `type/lineHeight/ghost` | `--lh-ghost` | Number | 1.556 | evidenced | src: .no-borders---negative-main · .basic---linktree-main — 39 |
| `type/lineHeight/wide` | `--lh-wide` | Number | 1.6 | evidenced | src: Open Sans — 36 |
| `type/lineHeight/lead` | `--lh-lead` | Number | 1.667 | evidenced | src: .paragraph-main base — 23 |
| `type/lineHeight/loose` | `--lh-loose` | Number | 1.714 | evidenced | src: *-image_caption · Open Sans × --font-sm — 279 |
| `type/lineHeight/btn-sm` | `--lh-btn-sm` | Number | 2 | evidenced | src: .basic---small---white-main · .button-main small — 25 |
| `type/lineHeight/title` | `--lh-title` | Number | 1.313 | evidenced | src: rendered hero H1 at ≥700px (inline instance rule, line-height:1.313) |
| `type/tracking/normal` | `--tr-normal` | Number | 0 | evidenced | src: letter-spacing: 0px — 593 |
| `type/tracking/snug` | `--tr-snug` | Number | -0.5 | evidenced | src: -0.5px — 400 (Open Sans 202, Space Mono 80; every button) |
| `type/tracking/tight` | `--tr-tight` | Number | -1 | evidenced | src: -1px — 70 (.headings-main base) |
| `type/tracking/display` | `--tr-display` | Number | -4 | evidenced | src: -4px — 12 (@media ≥1024px .headings-main) |
| `type/tracking/wide` | `--tr-wide` | Number | 1 | evidenced | src: 1px — 44 (.banner-title · .header-sublink · .basic-select-input) |
| `type/tracking/caps` | `--tr-caps` | Number | 3 | evidenced | src: 3px — 25 |
| `type/tracking/caps-wide` | `--tr-caps-wide` | Number | 6 | evidenced | src: 6px — 33 (.cardsnumerals-*-number · card titles) |
| `type/tracking/caps-neg` | `--tr-caps-neg` | Number | -3 | evidenced | src: -3px — 23 (card titles) |

## Spacing

| Variable | Token | Type | Value | Provenance | Source |
|---|---|---|---|---|---|
| `spacing/0` | `--s-0` | Number | 0 | evidenced | src: 8 232 |
| `spacing/0-5` | `--s-0-5` | Number | 2 | evidenced | src: 16 · .basic---small---white-main padding-block |
| `spacing/1` | `--s-1` | Number | 4 | evidenced | src: 120 · cards *-button padding-block (27) |
| `spacing/1-5` | `--s-1-5` | Number | 6 | evidenced | src: 9 · wrapper gap ≥1024px |
| `spacing/2` | `--s-2` | Number | 8 | evidenced | src: 976 · the default gap (button icon gap 51, wrapper gap) |
| `spacing/2-5` | `--s-2-5` | Number | 10 | evidenced | src: 15 |
| `spacing/3` | `--s-3` | Number | 12 | evidenced | src: 205 · .cardstimeline card padding · footer icon gap |
| `spacing/3-5` | `--s-3-5` | Number | 14 | evidenced | src: 4 · .basic---small---white-main padding-inline |
| `spacing/4` | `--s-4` | Number | 16 | evidenced | src: 787 · cards_container padding · input padding |
| `spacing/5` | `--s-5` | Number | 20 | evidenced | src: 33 · .cardsstacked card padding |
| `spacing/6` | `--s-6` | Number | 24 | evidenced | src: 614 · .button-main padding-inline · buttons_container gap · wrapper padding-block |
| `spacing/7` | `--s-7` | Number | 28 | evidenced | src: 3 · .header-top_container_mobile padding-block |
| `spacing/8` | `--s-8` | Number | 32 | evidenced | src: 432 · cards_container column gap · section padding-block |
| `spacing/9` | `--s-9` | Number | 36 | evidenced | src: 6 |
| `spacing/10` | `--s-10` | Number | 40 | evidenced | src: 166 · wrapper padding-block (25) · .basicfull-main:focus gap |
| `spacing/11` | `--s-11` | Number | 44 | evidenced | src: 16 |
| `spacing/12` | `--s-12` | Number | 48 | evidenced | src: 110 · wrapper padding-top |
| `spacing/14` | `--s-14` | Number | 56 | evidenced | src: 90 |
| `spacing/16` | `--s-16` | Number | 64 | evidenced | src: 85 · cards_container row gap (22) · wrapper padding ≥1024px |
| `spacing/18` | `--s-18` | Number | 72 | evidenced | src: rendered (2026-10-21), not in the component sheet · inline padding-block of 5 section wrappers ≥1024px (case study) · the form banner wrapper at 768px |
| `spacing/20` | `--s-20` | Number | 80 | evidenced | src: 59 · wrapper padding-block ≥1024px (11) |
| `spacing/24` | `--s-24` | Number | 96 | evidenced | src: 47 · wrapper margin-bottom ≥1024px · toc margin-inline |
| `spacing/28` | `--s-28` | Number | 112 | evidenced | src: 37 · wrapper padding-inline ≥1024px |
| `spacing/32` | `--s-32` | Number | 128 | evidenced | src: 22 |
| `spacing/40` | `--s-40` | Number | 160 | evidenced | src: 10 |
| `spacing/48` | `--s-48` | Number | 192 | evidenced | src: 6 · wrapper padding-bottom ≥1024px |
| `spacing/56` | `--s-56` | Number | 224 | evidenced | src: 6 · wrapper padding-top ≥1024px |
| `spacing/64` | `--s-64` | Number | 256 | evidenced | src: 5 |
| `spacing/72` | `--s-72` | Number | 288 | evidenced | src: 5 · .contentimage-left-wrapper padding-bottom |
| `spacing/neg-6` | `--s-neg-6` | Number | -24 | evidenced | src: 8 · *-buttons_container margin-bottom (pulls the row up) |
| `layout/content-max` | `--content-max` | Number | 1320 | evidenced | src: max-width: 1320px — 11 |
| `layout/content-max-wide` | `--content-max-wide` | Number | 1280 | evidenced | src: max-width: 80rem — 8 |
| `layout/content-max-text` | `--content-max-text` | Number | 1180 | evidenced | src: max-width: 1180px — 6 |
| `layout/content-max-read` | `--content-max-read` | Number | 860 | evidenced | src: max-width: 860px — 5 |
| `layout/content-max-narrow` | `--content-max-narrow` | Number | 760 | evidenced | src: max-width: 760px — 3 |
| `layout/content-max-form` | `--content-max-form` | Number | 700 | evidenced | src: max-width: 700px — 1 |
| `layout/col-11` | `--col-11` | Number | 91.6667% | evidenced | src: width: 91.6667% — 106 (text_container, image) |
| `layout/bp-md` | `--bp-md` | Number | 700 | evidenced | src: @media (min-width: 700px) — 1 752. Media queries cannot read var(): the literal in components.css is this token's value |
| `layout/bp-lg` | `--bp-lg` | Number | 1024 | evidenced | src: @media (min-width: 1024px) — 1 763 |
| `layout/nav-size` | `--nav-size` | Number | 44 | evidenced | src: --swiper-navigation-size — the one 44px in the source; DERIVED role: the touch target of the overlay set (modal close, toast dismiss) |
| `layout/z/sticky` | `--z-sticky` | Number | 40 | evidenced | src: z-index: 40 — 3 |
| `layout/z/bar` | `--z-bar` | Number | 50 | evidenced | src: z-index: 50 — 4 |
| `layout/z/overlay` | `--z-overlay` | Number | 100 | evidenced | src: z-index: 100 — 2 · the article TOC at ≥1024px. DERIVED role: modal, toast, tooltip and popover share it |
| `layout/z/raise` | `--z-raise` | Number | 20 | evidenced | src: .header-image z-20 (rendered, 2026-10-20) |
| `layout/z/media` | `--z-media` | Number | 30 | evidenced | src: every content image container and the byline avatar, z-30 (rendered, 2026-10-20) |
| `layout/z/float` | `--z-float` | Number | 850 | evidenced | src: the back-to-top button, z-[850] (rendered, 2026-10-20) |
| `layout/z/header` | `--z-header` | Number | 1000 | evidenced | src: the fixed <header>, z 1000 (rendered, 2026-10-20) |
| `layout/z/top` | `--z-top` | Number | 1050 | evidenced | src: a shadow-lg layer on the article page, z 1050 (rendered, 2026-10-20); the element was not identified |

## Radius

| Variable | Token | Type | Value | Provenance | Source |
|---|---|---|---|---|---|
| `radius/none` | `--r-none` | Number | 0 | evidenced | src: 3 469 · .button-main (n=28) · every card surface |
| `radius/xs` | `--r-xs` | Number | 2 | evidenced | src: 48 · *-image_container:hover — rendered: the image on focus and press |
| `radius/sm` | `--r-sm` | Number | 4 | evidenced | src: 6 · .headings-main:focus — rendered: the loading skeleton (Tailwind .rounded), home, article, case study |
| `radius/md` | `--r-md` | Number | 6 | evidenced | src: 28 · .input-text-basic-input · .textarea-basic-input · .basic-select-input — rendered: every field below 1024px |
| `radius/lg` | `--r-lg` | Number | 8 | evidenced | src: 38 · .cardsstacked-*-card:hover · .cardsgallery-*-card:hover — rendered: the gallery card in hover below 700px, the textarea from 700px. The sheet's timeline card radius never renders |
| `radius/xl` | `--r-xl` | Number | 12 | evidenced | src: 29 — rendered: the gallery card in hover from 700px, input and select from 1024px |
| `radius/2xl` | `--r-2xl` | Number | 16 | evidenced | src: 7 — rendered: the textarea from 1024px. The sheet's timeline card at ≥1024px never renders |
| `radius/full` | `--r-full` | Number | 9999 | evidenced | src: 175 — rendered: the avatar, the timeline disc, the share and back-to-top buttons. In the sheet only (instances render square): .basic-main · .accentfull-main · .basicfull-main · bar_track · success_message |

## Border

| Variable | Token | Type | Value | Provenance | Source |
|---|---|---|---|---|---|
| `border/1` | `--bw-1` | Number | 1 | evidenced | src: border: 1px solid … — 51 · inputs, article cards, accordion rows |
| `border/2` | `--bw-2` | Number | 2 | evidenced | src: border: 2px solid … — 111 · every bordered button · stacked card hover |
| `border/4` | `--bw-4` | Number | 4 | evidenced | src: border: 4px solid rgb(var(--color-2-rgb)/…) — 3 · .cardsstacked-*-card |
| `border/focus/width` | `--focus-width` | Number (alias) | border/2 (2) | derived | DERIVED: the width of every bordered button's edge |
| `border/focus/offset` | `--focus-offset` | Number (alias) | spacing/0-5 (2) | derived | DERIVED: 2px — the smallest spacing atom |

## Shadow

| Variable | Token | Type | Value | Provenance | Source |
|---|---|---|---|---|---|
| `shadow/hard` | `--sh-hard` | Effect (drop shadow) | x 6 y 6 blur 0 spread 0 color/role/ink | evidenced | src: --tw-shadow: 6px 6px 0 rgb(var(--color-2-rgb)) — 5 · .cardsarticles-slider-cards-card |
| `shadow/inset` | `--sh-inset` | Effect (drop shadow) | inner x 0 y 2 blur 4 spread 0 color/black at 0.05 | evidenced | src: --tw-shadow: inset 0 2px 4px 0 rgba(0,0,0,.05) — 2 |
| `shadow/lift` | `--sh-lift` | Effect (drop shadow) | x 0 y 10 blur 15 spread -3 color/black at 0.1 + x 0 y 4 blur 6 spread -4 color/black at 0.1 | evidenced | src: --tw-shadow: 0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1) — 1 |
| `shadow/blur/bar` | `--blur-bar` | Number | 12 | evidenced | src: --tw-backdrop-blur: blur(12px) — 15 · .header-container, .header-wrapper |
| `shadow/blur/bar-mobile` | `--blur-bar-mobile` | Number | 16 | evidenced | src: --tw-backdrop-blur: blur(16px) — 1 · .header-top_container_mobile |
| `shadow/blur/deep` | `--blur-deep` | Number | 24 | evidenced | src: --tw-backdrop-blur: blur(24px) — 2 |

## Motion

| Variable | Token | Type | Value | Provenance | Source |
|---|---|---|---|---|---|
| `motion/duration/quick` | `--d-quick` | Number (ms) | 150 | evidenced | src: transition-duration: 0.15s — 113 (every transition in the sheet) |
| `motion/easing/standard` | `--ease-standard` | String | cubic-bezier(0.4, 0, 0.2, 1) | evidenced | src: transition-timing-function — 113 (every transition in the sheet) |
| `motion/easing/accel` | `--ease-accel` | String | cubic-bezier(0.8, 0, 1, 1) | evidenced | src: @keyframes bounce 0%,100% animation-timing-function — keyframe only |
| `motion/easing/decel` | `--ease-decel` | String | cubic-bezier(0, 0, 0.2, 1) | evidenced | src: @keyframes bounce 50% animation-timing-function — keyframe only |
| `motion/transition/all` | `--transition-all` | String (alias) | all motion/duration/quick motion/easing/standard | evidenced | src: transition-property: all + the pair above |
| `motion/duration/reduced` | `--d-reduced` | Number (ms) | 0 | derived | DERIVED: the duration every transition takes under prefers-reduced-motion: reduce (theme.css); the source has no such rule. Zero is not a value of the scale |
| `motion/duration/reveal` | `--d-reveal` | Number (ms) | 800 | evidenced | src: rendered — opacity + transform on scroll (the platform's wireframe container), every section |
| `motion/duration/fade` | `--d-fade` | Number (ms) | 300 | evidenced | src: rendered 2026-10-22 — the menu fades in and out: opacity 0.3s ease on its wrapper, display none after |
| `motion/duration/panel` | `--d-panel` | Number (ms) | 200 | evidenced | src: rendered 2026-10-23 — the article TOC widens on hover: width 200ms standard on its panel. ARBITRATED (the owner): kept as the source runs it, a duration of its own beside --d-quick |
| `motion/easing/reveal` | `--ease-reveal` | String | ease-out | evidenced | src: idem — the CSS keyword, verbatim |
| `motion/duration/rotate` | `--d-rotate` | Number (ms) | 12500 | evidenced | src: rendered — .animate-text-slide-5, the home hero's cycle (BUILDS / HACKS / SHIPS …) = 5 × --d-word; kept for the record, the rotator reads --d-word |
| `motion/easing/overshoot` | `--ease-overshoot` | String | cubic-bezier(0.83, -0.5, 0.6, 1.65) | evidenced | src: idem — the rotator's curve, overshooting both ends |
| `motion/duration/pulse` | `--d-pulse` | Number (ms) | 2000 | evidenced | src: rendered — the loading skeleton, Tailwind animate-pulse (home, article, case study) |
| `motion/easing/pulse` | `--ease-pulse` | String | cubic-bezier(0.4, 0, 0.6, 1) | evidenced | src: idem — animate-pulse's curve, verbatim |
| `motion/duration/word` | `--d-word` | Number (ms) | 2500 | evidenced | src: rendered — one word of the rotator: text-slide-N runs N × 2.5s (2s dwell, 0.5s move), N = 2 … 8 |
| `motion/duration/marquee` | `--d-marquee` | Number (ms) | 20000 | evidenced | src: rendered — ekm-loop, the short marquee, linear, infinite |
| `motion/duration/marquee-long` | `--d-marquee-long` | Number (ms) | 91000 | evidenced | src: rendered — ekm-loop, the long marquee (FORGING DIGITAL EXCELLENCE …) |
| `motion/easing/linear` | `--ease-linear` | String | linear | evidenced | src: idem — the marquee's timing, the CSS keyword |

## Component bindings

The component artboards bind to the role Variables, never to a primitive: a button's edge is `color/role/border-accent`, its label `color/role/accent`, its padding `spacing/2` and `spacing/6`, its corner `radius/none`; a card's edge is `color/role/border`; an input's edge `color/role/border-accent` at `border/1` with corner `radius/none`. Each artboard carries the state coverage of DESIGN.md § 3.0.1 (default · hover · focus · active · disabled, plus the component's own rows), one frame per state, named `component/variant/state`. Motion is not a Figma Variable type: `motion/duration/quick` and `motion/easing/standard` are carried as Numbers and Strings for a prototype's Smart Animate settings (150 ms, ease-in-out).

