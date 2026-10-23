---
name: carlofrinolli-frontend
description: Build HTML and CSS that complies with the CarloFrinolli design system (DESIGN.md at the package root). Use when the user asks for a page, a component or a mockup in Carlo Frinolli's style, names CarloFrinolli, or works inside a repo that ships styles/tokens.css, theme.css and components.css. The skill reads DESIGN.md first, writes var(--token) references only (no hex, px, rem, ms or cubic-bezier literal), applies the button grammar (three types on one size scale, one shape per page: btn-primary is the outline square, btn-filled the one fill), sets text with the type roles, keeps the reduced-motion rule, uses only registered classes and marks any derived part, then runs verify-ds.py and hands over on exit 0 only. Surfaces a gap instead of inventing a value.
version: 1.0.0
---

# carlofrinolli-frontend

The procedure an agent follows to build with the CarloFrinolli design system. The spec is `DESIGN.md`; this file is the workflow. On conflict, `DESIGN.md` wins.

## 1 · Read the spec first

Open `DESIGN.md` at the package root and read, in this order: the cheat sheet (§ Overview), § Colors · semantic, § Typography · Type roles, § Components · § 3.0 Component registry and § 3.0.1 State index, § Do's and Don'ts · For the AI agent, § GAPS. Do not start from `components.css`: the CSS is the implementation, the spec is the contract.

Then read `HTML.md` beside this file for the class list and one example per component.

## 2 · Map the request to the registry

For each thing the user asks for, find its row in the component registry.

- **Listed, evidenced or derived** → use the class as the registry names it. Do not restyle it, do not add a variant.
- **Listed as `css-only`** → use it as-is; never extend it.
- **Not listed** (drawer, stepper, date picker, empty state, file upload) → it is `off-system`. Stop and tell the user. Offer the nearest listed component. Do not invent it.

## 3 · Write token-only code

- Every colour, length, radius, weight, duration and easing is `var(--token)` from `styles/tokens.css`. No hex, no px, no rem, no ms, no `cubic-bezier`. The only numbers outside `var()` are `0`, `100%`, `1fr`, a percentage of a box, and `@media (min-width: 700px)` / `(min-width: 1024px)`, the two breakpoint values.
- A value that is not in a scale is a gap: stop and ask. Do not snap it silently.
- A composite value (`--sh-hard`, a font stack) is reproduced verbatim, by its token.
- Mark every rule you add that the spec does not have with `/* DERIVED: ... */` and say so in the hand-over.

## 4 · Apply the button grammar

| Need | Class | Note |
|---|---|---|
| Any action on the page | `.btn .btn-primary` | The outline square. The default |
| The one affirmative action of a form | `.btn .btn-filled` | Accent fill; the hover drains it to the outline |
| A secondary action inside a card | `.btn .btn-ghost .btn-lg` | Text with its arrow; grows from 1024px and opens its gap |
| A tertiary action, with or without an icon | `.btn .btn-ghost` | Text: no edge, the icon optional |

Sizes: `.btn-sm`, md (default), `.btn-lg` — one scale for every type; a size changes measures only. Shape: one per page, square by default; `<html data-shape="pill">` rounds every button with a box at once (ask the user which one the page uses). Never round one button among square ones, never a `border-radius` on a button (rule L14). Labels never break. Icon-only: `.btn-round` (the site's) or `.btn-icon` (square, derived). A skeleton takes the tone of the text it replaces (rule L10). A ghost on an accent surface adds `.on-accent`. Disabled is the `disabled` attribute. Never a second fill colour, never a shadow on a button, never a bold label removed: Space Mono 700 uppercase is the label.

## 4.5 · Text is a role; containers are rules

- A heading, a paragraph, a quote or a figure is a type role (`.h1` … `.caption`, `.quote`, `.kpi-value`), not a component: put it inside a component or a container, never give it states (DESIGN.md § Typography · Roles in markup).
- A class that only places components (`.card-grid`, `.card-actions`, `.section`, `.notice-layer`) is a container rule: use it as written, never style it as a part (C9).
- The notice bar is always docked at the bottom (`.notice-layer`); the cookie button (`.btn-round.is-filled.notice-reopen`) reopens it after a choice.

## 5 · Keep the states and the motion

- `hover`, `focus` (fill inversion), `active` (mint) come from the site and live in `components.css`. `focus-visible` (the ring), `disabled` and `error` are global: do not restate them per component.
- Every component transition is `var(--transition-all)` (150 ms, `--ease-standard`); a few motions keep a pair of their own, listed in the Motion index of DESIGN.md (the bookmark's widening on `--d-panel`, the menu's fade on `--d-fade`). The page motions the site renders are components: the word rotator (`.rotator`, `.rotator-list.is-N`, on `--d-word` and `--ease-overshoot`) and the crawler (`.crawler`, on `--d-marquee` and `--ease-linear`); the reveal exists only as tokens (`--d-reveal`, `--ease-reveal`).
- `theme.css` sets every transition to `--d-reduced` under `prefers-reduced-motion: reduce`. A transition written outside the three stylesheets must carry the same fallback.
- State is mirrored in the markup: `aria-pressed`, `aria-selected`, `aria-current`, `aria-invalid`, `disabled`.

## 6 · Write canonical HTML

Close every element; double-quote every attribute. `<a>` for navigation, `<button>` for actions, `<label>` for every field, `<dialog>` for a modal, `<details>` for an accordion row, `<nav>` around pagination and breadcrumb. Every image has `alt`. No emoji. No placeholder copy.

## 7 · Run the gate, then hand over

```
python3 verify-ds.py
```

Exit 0 is the condition for delivery. On a failure, fix what the table names, never the gate. In the hand-over list: the components used (by registry name), any `DERIVED` rule added, any gap surfaced and the choice offered to the user.
