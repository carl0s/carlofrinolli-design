# Package notes — CarloFrinolli v1.0.0 (counts as of 2026-10-23)

What is in the package, where each value comes from, what was renamed from the transcription it was built on, the gate's output, and the questions only the author can answer.

## 1 · What the package holds

| Layer | Count | Notes |
|---|---|---|
| Registry rows (DESIGN.md § 3.0) | 42 | 36 specified, 4 css-only, one `role` row (the type roles), one `rule` row (22 container classes). By origin: read off the site (canonical, arbitrated, mentioned · authored) or derived; each row names it |
| Classes in `components.css` | 239 | The gate holds the registry and the stylesheet to the same set |
| `src:` traces in `components.css` | 232 | Each names the source selector, its n= weight or the rendered page |
| `DERIVED` notes | 75 | Rules built from the tokens where the site draws nothing, and the derived rows inside components read off the site |
| `AUTHORED` notes | 21 | Decisions over the evidence, each with its reason (consistency, accessibility, visual coherence) |
| `DIVERGENCE` notes | 30 | A source value off every scale, recorded at the rule; declared at the nearest step where the part needs a value |
| `APPLIED FIX` notes | 5 | Caption colour (token), data-viz wrappers, progress track |
| Tokens in `tokens.css` | 261 | 10 derived (`--focus-width`, `--focus-offset`, `--focus-ring`, `--opacity-disabled`, `--scrim`, `--d-reduced`, `--danger`, `--warning`, `--sw`, `--slider-fill`); 63 declared by the site and read by no rule, allow-listed with their reason |
| Figma Variables | 234 | Eight collections, generated from `tokens.css` (`tools/gen_figma.py`); the `-rgb` twins are not projected |

Every value in the package traces to the site: its stylesheet captured on 2026-10-19 and its rendered pages, measured at 375, 768 and 1440px through 2026-10-23. No hex, length, duration or easing was invented. The derived set composes existing tokens only; the two compositions that are new as compositions (the accent and the mint at `--tint-faint`, behind an alert) use an alpha the site already applies to the ink.

## 2 · What was renamed from the transcription, and why

| Transcription (v0.1.0) | Package (v1.0.0) | Why |
|---|---|---|
| `.btn-primary` (accent fill, `.basicfull-main`) | `.btn-filled` | Decision 1: the outline square is the primary. The fill is the one fill, named for what it is |
| `.btn` as the only name of the outline square | `.btn-primary` restates `.btn` | Decision 2: six variants named on one grammar; the primary must exist as a class so a generator can ask for it |
| `.btn-ghost-sm` | `.btn-ghost.btn-sm` | Decision 2: one size modifier, composed, instead of a second small class |
| `.btn-ghost-sm.on-accent` | `.btn-ghost.on-accent` | Follows the merge above |
| `.form-cta` "= .btn-primary" | "= .btn-filled" | Follows the rename; the source's `.bannerform-button` is the filled pill. → The form banner left the system on 2026-10-23 |
| `html` / `body` rules inside `tokens.css` (`@layer base`) | moved to `theme.css` | The brief's file split: variables, base layer, components. `tokens.css` is variables only |
| `@media (prefers-reduced-motion)` at the end of `components.css` | global rule in `theme.css`, every transition to `--d-reduced` | One fallback for every transition, including the derived set, instead of a hand-kept selector list |
| `--caption-ink: var(--black)` | `--caption-ink: var(--ink-muted)` | Applied fix 1; the source value is recorded at the token |
| `.kpi`, `.stats`, `.progress-block` with `--accent` fill; `.progress-track` `--accent` | transparent; `--surface-raised` | Applied fix 2; source values recorded at the rules |
| `--swiper-theme-color: #007aff` | dropped | A third-party runtime default declared on `:root` by the carousel bundle, not a design decision. Noted in the changelog |
| `.eyebrow-mono` with no size (12px off the ramp) | `--t-caption` declared, divergence noted | A part with no size inherits the body's 14px, which is further from the source than the ramp step below it |
| `.form-success` with no weight (800 off the scale) | `--fw-bold` declared, divergence noted | Same reasoning |
| `.card-timeline-num` with no box | `--s-10` square, flex-centred | The source sets the disc by a line-height off the scale; without a box the disc is a pill around the digit. Marked derived |
| `.card-grid` with no column count | 2 columns ≥700, 3 ≥1024 | The source grid is percentage columns per card; the modal widths are 33.3333 % and 25 %. Marked derived |
| `.data-viz` sizes omitted (raw px) | nearest ramp step declared, divergence noted | A value, so the family renders; the raw px stays on record |
| `.notice-*` without a surface | `.notice` added (derived) | The family's ink-on-accent text implies an accent surface the sheet does not carry; the surface is the one addition. → Superseded 2026-10-23: the notice bar is the cookie bar the page injects, rebuilt from the render; the `banner-*` family is the crawler |

Nothing else changed name. Token names are the transcription's (`--vermilion-500`, `--abyss-500`, `--bone-500`, `--mint-500`, `--cobalt-500`, the roles, `--s-*`, `--t-*`, `--fw-*`, `--lh-*`, `--tr-*`, `--r-*`, `--bw-*`, `--sh-*`, `--d-quick`, `--ease-*`).

### Renamed and removed since (2026-10-20 to 2026-10-23)

| Before | Now | Why |
|---|---|---|
| `.btn-secondary`, `.btn-link`, `.btn-accent`, `.btn-pill`, `--r-pill`, `data-shape="square"` | `.btn-ghost` (text, the icon optional), one size scale, `data-shape="pill"` on the page | One text button; one shape per page (L14) |
| Headings, Paragraph, Quote (components) | Type roles (one `role` row) | Text is a role, not a component (2026-10-23) |
| KPI and statistics (organisms) | Figures as type roles; `.kpi`, `.stats` and their titles as a container rule | Same day |
| `.toc*` (Table of contents) | `.bookmark*` (Bookmark), without the share row | The owner's name; the share row is not in his render |
| The sheet's `banner-*` read as a notice | `.crawler*` (the home's moving strip) | Read with the pointer on the home |
| `.notice-link`, `.notice-btn` | `.notice-text`, `.notice-scrim`, `.notice-layer`, `.notice-reopen` | The notice bar rebuilt from the injected cookie bar |
| `.footer-logo` | `.footer-top`, `.footer-start`, `.footer-brand*`, `.footer-find`, `.footer-nav`, `.footer-link`, `.footer-bottom` | The footer rebuilt from the render at four widths |
| Form banner (`.form-*`), `--success-ink` | removed | A composition left to the page tool |
| Article template (`.article-*`, `.text-article`, `.byline*`, `--t-article*`, `--t-byline*`) | removed; `.link` and the Bookmark stay | Carlo composes his pages |
| `.alert-info`, `--info` | removed | It repeated the plain alert; cobalt has no role |

## 3 · The gate

`python3 verify-ds.py` from the package root (2026-10-23):

```
id  check                                   result  detail
a   no literal in components.css            pass    0 literal(s)
b   every var() resolves                    pass    0 unresolved
c   every token is read or allowlisted      pass    0 unused, unlisted
d   registry and CSS name the same classes  pass    239 in registry, 239 in CSS
e   colour pairs reach AA                   pass    --ink/--ground 17.06 · --accent/--ground 5.09 · --ink-on-accent/--accent 5.09 · flagged --danger/--ground 4.45 · flagged --placeholder-ink/--ground 3.62
f   containers are rules (C9)               pass    22 rules in the Containers row, none elsewhere · 1 wrapper with behaviour licensed
6 of 6 checks pass
```

Exit 0. The allowlist of check c is the comment block at the end of `tokens.css`: 63 tokens the site declares and no rule of the package reads, each group with its reason.

`node tools/verify-album.js index.html`: thirteen checks on the rendered site (no script error, the easing balls, no spill, no sideways scroll, anatomy and demo on every page, no twin names, no dead rail link, tokens read, hover moves the icon, specimen links stay, overlays inside the screen, no container as an anatomy, no specimen over the bar). Open on 2026-10-23: check 12 fails on Table and Skeleton, whose anatomies start from a container. `node --test tests/mcp.test.js`: 18 tests, all pass.

Other checks run while building, not part of the gate: `index.html` parses with Python's `html.parser` with no unclosed or mismatched tag and no duplicate id; the inline site chrome and every `style=""` attribute in `index.html` carry no hex, px, rem or ms literal; the page renders at 400px and 1280px with no horizontal scroll (Chromium headless); the sidebar, scrim, tabs, copy button and the live modal work; no file in the package contains the strings the brief forbids; no file contains an emoji; the skill description is 678 characters with no angle bracket.

## 4 · Open questions for Carlo

1. **Captions.** The site paints every image caption black on the ground (1.20 : 1, 144 rules). The package re-aliases `--caption-ink` to `--ink-muted`. Was the black intended for captions over an image, or is it a generator default? If the former, the caption needs a different anatomy (a child of the image, not a sibling).
2. **The filled button is a pill in the source; the outline is square.** The package keeps both as the site has them (`.btn-filled` rounds, `.btn-primary` does not, `.btn-pill` rounds the primary). Is the mixed shape the intent, or should the fill be square too? **Answered 2026-10-22 (Angelo):** square by default, pill and square never mix; `data-shape="pill"` rounds every button at once, `.btn-pill` retired (DESIGN.md rule L14).
3. **The primary's `:focus` inverts the fill on a pointer click** (the source writes `:focus`, never `:focus-visible`). The package keeps the inversion and adds the ring on `:focus-visible`. Should the inversion move to `:focus-visible` only?
4. **`--danger` is the accent.** An error cannot be told from the default by colour; the package carries it by edge width and text. Is a separate error hue wanted (the source declares `--vermilion-900`, a redder step, unused except as a gradient end)? **Answered 2026-10-22:** `--danger` moves to the 700 step, the ramp's most legible red (4.45 : 1, flagged); `--warning` added.
5. **`--info` struck (2026-10-22).** The cobalt step had no role in the source and the info alert repeated the plain one; both left the system. The cobalt ramp stays declared.
6. **Small text.** `--t-small` (11.67px) is the most used size on the site. The package keeps the ramp and restricts the step to captions and metadata. Raising it to 12px is a MAJOR change to the ramp; is it wanted?
7. **The data-viz family** is a generator default (raw px, accent on accent). The package makes it legible with four token changes. Is the family in use anywhere, or should it leave the system? **Answered 2026-10-23 (Angelo):** the figures are type roles and the titled block a container rule; Progress keeps its own page.
8. **The notice bar** is read as a cookie or notice bar from its colours alone. Confirm. **Answered 2026-10-23:** it is the cookie bar the page injects while no consent is stored, rebuilt from the render, always docked at the bottom, with the cookie button to reopen it.
9. **Voice.** The copy's vocabulary (alchemy, potion, witchcraft, magic) and the uppercase Space Mono register are described, not prescribed. Which of these are rules?
10. **Off-system.** Popover, drawer, switch, slider, stepper, date picker and loader are neither in the site nor derived in v1.0.0. Which of them, if any, should a v1.1.0 derive? **Partly answered 2026-10-21 to 2026-10-22 (Angelo):** popover, switch, slider and loader are derived; drawer, stepper and date picker stay off-system.
11. **Fonts.** The package loads the four families from Google Fonts; the site serves its own `@font-face` files (152 faces in the bundle). If the package is to be self-hosted, the font files and their licences need to come with it.
12. **The unused declarations.** `--cobalt-*`, `--abyss-100/300/700/900`, `--bone-100/300`, `--mint-100/300/700/900`, `--vermilion-100`, `--font-16xl` to `--font-24xl` and the shadows the components do not read are kept verbatim and allowlisted (`--sh-lift` is read since 2026-10-23, by the cookie button). Keep them as a palette for later, or strike them in a MAJOR release?

## 5 · Not done

- No React or Tailwind projection and no DTCG file: `deploy_targets` is `[html, figma]` as the brief set it.
- The Figma spec is a document, not a pushed file: no Figma file was created.
- The page was rendered in Chromium only; the Google Fonts request does not resolve in the build environment, so the screenshots used the fallback `sans-serif` and the type specimens were checked for layout, not for the faces themselves.
- The transcription counts (rule weights, declaration counts) are carried as measured there; they were not re-measured against the site.
