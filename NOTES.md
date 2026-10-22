# Package notes — CarloFrinolli v1.0.0

What is in the package, where each value comes from, what was renamed from the transcription it was built on, the gate's output, and the questions only the author can answer.

## 1 · Evidenced versus derived

| Layer | Evidenced | Derived | Notes |
|---|---|---|---|
| Component families (registry rows) | 19 | 13 | Derived: badge, chip, alert, toast, modal, tooltip, tabs, table, avatar, skeleton, divider, pagination, breadcrumb |
| Classes in `components.css` | 114 | 51 | 165 in all; the gate holds the registry and the stylesheet to the same set |
| Rules carrying a `src:` trace | 140 | — | Each names the source selector and its n= weight |
| Rules or declarations carrying `DERIVED` | — | 46 | Includes the derived rows added inside evidenced components (the accordion's `<details>` behaviour, the error edge, `accent-color`, hover on the footer glyph and the nav link, the card grid's column counts, the timeline disc's box) |
| `DIVERGENCE` notes | 17 | — | A source value off every scale, recorded at the rule; declared at the nearest step where the part needs a value, otherwise omitted |
| `APPLIED FIX` notes | 5 | — | Caption colour (token), data-viz wrappers (3 rules), progress track |
| Tokens in `tokens.css` | 225 | 7 | Derived tokens are aliases: `--focus-width`, `--focus-offset`, `--focus-ring`, `--opacity-disabled`, `--scrim`, `--d-reduced`. None carries a literal of its own except `--d-reduced: 0s`, which is the absence of a duration, and `--slider-fill: 0%`, the slider's empty share, which the page overwrites (2026-10-22) |
| Figma Variables | 194 | 7 | 201 in eight collections, generated from `tokens.css`; the `-rgb` twins are not projected |

Every value in the package traces to the hand transcription and through it to the site's stylesheet captured on 2026-10-19. No hex, length, duration or easing was invented. The derived set composes existing tokens only; the two compositions that are new as compositions (the accent and the mint at `--tint-faint`, behind an alert) use an alpha the site already applies to the ink.

## 2 · What was renamed from the transcription, and why

| Transcription (v0.1.0) | Package (v1.0.0) | Why |
|---|---|---|
| `.btn-primary` (accent fill, `.basicfull-main`) | `.btn-filled` | Decision 1: the outline square is the primary. The fill is the one fill, named for what it is |
| `.btn` as the only name of the outline square | `.btn-primary` restates `.btn` | Decision 2: six variants named on one grammar; the primary must exist as a class so a generator can ask for it |
| `.btn-ghost-sm` | `.btn-ghost.btn-sm` | Decision 2: one size modifier, composed, instead of a second small class |
| `.btn-ghost-sm.on-accent` | `.btn-ghost.on-accent` | Follows the merge above |
| `.form-cta` "= .btn-primary" | "= .btn-filled" | Follows the rename; the source's `.bannerform-button` is the filled pill |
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
| `.notice-*` without a surface | `.notice` added (derived) | The family's ink-on-accent text implies an accent surface the sheet does not carry; the surface is the one addition |

Nothing else changed name. Token names are the transcription's (`--vermilion-500`, `--abyss-500`, `--bone-500`, `--mint-500`, `--cobalt-500`, the roles, `--s-*`, `--t-*`, `--fw-*`, `--lh-*`, `--tr-*`, `--r-*`, `--bw-*`, `--sh-*`, `--d-quick`, `--ease-*`).

## 3 · The gate

`python3 verify-ds.py` from the package root:

```
id  check                                   result  detail
a   no literal in components.css            pass    0 literal(s)
b   every var() resolves                    pass    0 unresolved
c   every token is read or allowlisted      pass    0 unused, unlisted
d   registry and CSS name the same classes  pass    165 in registry, 165 in CSS
e   colour pairs reach AA                   pass    --ink/--ground 17.06 · --accent/--ground 5.09 · --ink-on-accent/--accent 5.09
5 of 5 checks pass
```

Exit 0. The allowlist of check c is the comment block at the end of `tokens.css`: 51 tokens the site declares and no rule of the package reads (unused ramp steps, the type steps above the ramp the components reach, the page widths the site applies to content that is not a component, the two keyframe-only easings, the unused shadows and blur).

Other checks run while building, not part of the gate: `index.html` parses with Python's `html.parser` with no unclosed or mismatched tag and no duplicate id; the inline site chrome and every `style=""` attribute in `index.html` carry no hex, px, rem or ms literal; the page renders at 400px and 1280px with no horizontal scroll (Chromium headless); the sidebar, scrim, tabs, copy button and the live modal work; no file in the package contains the strings the brief forbids; no file contains an emoji; the skill description is 678 characters with no angle bracket.

## 4 · Open questions for Carlo

1. **Captions.** The site paints every image caption black on the ground (1.20 : 1, 144 rules). The package re-aliases `--caption-ink` to `--ink-muted`. Was the black intended for captions over an image, or is it a generator default? If the former, the caption needs a different anatomy (a child of the image, not a sibling).
2. **The filled button is a pill in the source; the outline is square.** The package keeps both as the site has them (`.btn-filled` rounds, `.btn-primary` does not, `.btn-pill` rounds the primary). Is the mixed shape the intent, or should the fill be square too? **Answered 2026-10-22 (Angelo):** square by default, pill and square never mix; `data-shape="pill"` rounds every button at once, `.btn-pill` retired (DESIGN.md rule L14).
3. **The primary's `:focus` inverts the fill on a pointer click** (the source writes `:focus`, never `:focus-visible`). The package keeps the inversion and adds the ring on `:focus-visible`. Should the inversion move to `:focus-visible` only?
4. **`--danger` is the accent.** An error cannot be told from the default by colour; the package carries it by edge width and text. Is a separate error hue wanted (the source declares `--vermilion-900`, a redder step, unused except as a gradient end)?
5. **`--info` struck (2026-10-22).** The cobalt step had no role in the source and the info alert repeated the plain one; both left the system. The cobalt ramp stays declared.
6. **Small text.** `--t-small` (11.67px) is the most used size on the site. The package keeps the ramp and restricts the step to captions and metadata. Raising it to 12px is a MAJOR change to the ramp; is it wanted?
7. **The data-viz family** is a generator default (raw px, accent on accent). The package makes it legible with four token changes. Is the family in use anywhere, or should it leave the system?
8. **The notice bar** is read as a cookie or notice bar from its colours alone. Confirm.
9. **Voice.** The copy's vocabulary (alchemy, potion, witchcraft, magic) and the uppercase Space Mono register are described, not prescribed. Which of these are rules?
10. **Off-system.** Popover, drawer, switch, slider, stepper, date picker and loader are neither in the site nor derived in v1.0.0. Which of them, if any, should a v1.1.0 derive?
11. **Fonts.** The package loads the four families from Google Fonts; the site serves its own `@font-face` files (152 faces in the bundle). If the package is to be self-hosted, the font files and their licences need to come with it.
12. **The unused declarations.** `--cobalt-*`, `--abyss-100/300/700/900`, `--bone-100/300`, `--mint-100/300/700/900`, `--vermilion-100`, `--font-16xl` to `--font-24xl` and the three shadows the components do not read are kept verbatim and allowlisted. Keep them as a palette for later, or strike them in a MAJOR release?

## 5 · Not done

- No React or Tailwind projection and no DTCG file: `deploy_targets` is `[html, figma]` as the brief set it.
- The Figma spec is a document, not a pushed file: no Figma file was created.
- The page was rendered in Chromium only; the Google Fonts request does not resolve in the build environment, so the screenshots used the fallback `sans-serif` and the type specimens were checked for layout, not for the faces themselves.
- The transcription counts (rule weights, declaration counts) are carried as measured there; they were not re-measured against the site.
