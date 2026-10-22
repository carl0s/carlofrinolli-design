# HANDOFF — CarloFrinolli design system

Updated 2026-10-22, end of the 2026-10-21/22 session. Everything below is committed (HEAD `7a8f4ca`); the working tree was clean at handoff.

## Goal

Refine the CarloFrinolli design system (source: carlofrinolli.it, its component sheet and its rendered pages) into the amaca package: tokens, components, the DESIGN.md contract, the docs album (`index.html`), the Figma spec, and the gates. amaca.design is the reference for every form decision; read it through the Amaca MCP (`get_component`, `get_design_section`, `list_components`).

**Next session's mode:** Angelo runs the `ds-manager-authoring` skill and goes **component by component, making surgical checks**. Wait for his pointer to a page or component, and fix exactly that. Before any visual choice, render the options side by side and get his pick. Run the gates (below) after every edit, because changes to the album's shared JS and CSS break pages you did not touch.

## Where things are

- **Repo:** on Angelo's device at `~/Desktop/Claude Cowork/Deliverable Assets/carlofrinolli-design`. Linked sessions mount it at `$HOME/mnt/carlofrinolli-design` (device shell).
- **Files:**
  - `styles/tokens.css`, `styles/theme.css`, `styles/components.css`.
  - `index.html` is the album. It embeds copies of tokens.css and components.css; always edit both together.
  - `DESIGN.md` (contract, registry, changelog), `skill/`, `README.md`, `llms.txt`, `figma/`.
  - `verify-ds.py`, `tools/verify-album.js`, `tools/gen_figma.py`.
- **Vault:**
  - `_Crafting/Amaca-Compiler/STEER-BACKLOG.md`: the derived engine is BE, the album rules are AX, origins are in CANONICAL-FORMAT. Every rule decided here goes there, written general, marked ratified or proposal.
  - Three addenda were appended at the end of the file on 2026-10-22:
    - AX: arbitrated cites its source (ratified).
    - BE: an album-used derived becomes a component (proposal).
    - AX: the rendered album gate (proposal).
- **Skill:** `ds-manager-authoring`, already saved by Angelo. An improvement was proposed on 2026-10-22: the rendered gate, arbitrated with its source, Swatch as a component, and the motion rules. Check whether Angelo saved it.

## Standing rules (Angelo)

- **Git:** Angelo commits. Never drive git; read it only with `git --no-optional-locks`. When files changed, end each step with a ready Conventional commit message, including the attribution lines from the session's system reminder. Never give one with a proposal.
- **Visual decisions:** render the options side by side (A/B, sometimes C), recommend one, then wait for his pick.
- **Language:** reply in Italian; deliverables in English; no emoji in deliverables; sample copy is invented, never real data.
- **"Come amaca"** means copy amaca's structure exactly.
- **Terminal:** Angelo hates terminal commands. You run everything.

## Current state (what was done this session)

**Components and tokens**
- **Popover** (§ 27) and **Swatch** (§ 40) are derived components. Swatch has three forms, shown three per row:
  - `.swatch`, the inline marker;
  - `.swatch-tile`, fill over meta;
  - `.swatch-tile.is-row`, fill beside meta.
  - The fill comes through `--sw`, declared transparent and kept out of Figma. The token pages use the Swatch component.
- **Inputs unpacked** like amaca: Checkbox § 11, Radio § 12, Text input § 15, Select § 16. Link has its own page (§ 10). Round and icon buttons were folded into Button as its "Icon only" group.
- **Button**
  - Groups: Variants, With icons, Icon only, Sizes, States.
  - The icon is the site's own Material `arrow_forward`, filled, at `--s-6`.
  - Hover moves only the icon (authored · stability): a negative end margin equal to the gap's growth keeps the label still.
  - `.btn-ghost` keeps an 8px icon gap at rest (authored · consistency; the sheet's value is 0).
- **Colour roles:**
  - `--danger` is vermilion-700 (4.45:1), flagged by decision.
  - `--warning` is vermilion-100.
  - `--placeholder-ink` is gray-500 (3.62:1), flagged.
- **Textarea** (authored): five lines at rest, grows with the text, no native grip, an optional `n / max` counter in the corner.
- **Select:** the site's own chevron, as the token `--icon-chevron`.

**Origin chips**
- Every chip explains itself in a hover popover.
- A click on `authored` shows the source and the system side by side.
- `arbitrated` now cites its source: the sheet class with its capture date, and the page path with its render date. These live in `window.__origin.X[key].s`.
- Chips on the token pages carry a `data-x` key so they resolve to the same entries.

**Token pages**
- Values are read live from the tokens, never typed.
- Color, radius and shadow tiles; radius four per row.
- Blur cards: one line of words crosses the bar's edge, sharp above and blurred below, with a 96px disc straddling the edge.
- Spacing and type as rows.
- Motion:
  - Easing cards four per row, aligned by subgrid; the overshoot spans two cells.
  - The balls run ten round trips (50s), then stop.
  - One button pauses, plays and replays them (WCAG 2.2.2), and they restart when the grid comes into view.
- Layout shows the grid per breakpoint in tabs.

**Gates added**
- `tools/verify-album.js` has nine Playwright checks at 1440 and 375px:
  1. no script error;
  2. each easing ball keeps its own curve after Replay;
  3. nothing spills out of a card, and no part is wider than its card;
  4. no sideways page scroll;
  5. anatomy plus a demo on every component page;
  6. no twin variant names;
  7. no dead rail link;
  8. token values read at load;
  9. a button's hover moves its icon, never its label.
- Each check that came from a regression was proven to fail on the broken version.

## How to verify (run these yourself, every step)

1. `python3 verify-ds.py` on the device shell has five checks and must report 5 of 5.
2. Static checks:
   - no duplicate ids in index.html;
   - `node --check` on the inline `<script>` bodies.
3. `python3 tools/gen_figma.py .` whenever tokens change. Map any new token, or exclude a per-instance parameter, as was done for `--sw`.
4. Run the rendered gate in the cloud container. Google Fonts is blocked there, so use `@fontsource`.
   1. Install the fonts: `npm i @fontsource/space-mono @fontsource/open-sans @fontsource/cormorant-garamond @fontsource/fira-code` in a work dir. Playwright and Chromium are preinstalled; never run `playwright install`.
   2. Stage `index.html` from the device with `device_stage_files`. Re-stage after every edit and wait about 2 seconds.
   3. Build `site.html` by injecting font links before `</head>`. Each link is `<link rel="stylesheet" href="node_modules/@fontsource/<family>/<weight>.css">`, for space-mono 400 and 700, open-sans 300, 400, 600 and 700, and cormorant-garamond 300 and 400.
   4. Copy `tools/verify-album.js` from the repo into the work dir and run `node verify-album.js site.html`. It must print `all checks pass`.
   5. Render the touched page or component with a small Playwright script, look at it, and send the image.
5. To edit `tools/verify-album.js`: write it in the container, copy it to `/mnt/user-data/outputs/`, then `device_commit_files` it to the repo path.

## What worked

- Python string-replace scripts run on the device shell, each with `assert s.count(anchor)==1`. They give safe, exact edits to the large index.html and to the CSS twins.
- Reading the live site in the built-in browser with `javascript_tool`. That is how the real arrow icon and the button hover rules were found. Angelo's screenshots of the source are the truth.
- Rendering options by injecting CSS with Playwright (`addStyleTag`) before writing them into the file.
- Turning every regression Angelo spots into a check in `verify-album.js`, then proving the check fails on the broken version.

## What didn't work (don't repeat)

- **Restarting an animation with `style.animation='none'` then `''`.** This wipes inline longhands such as each ball's `animation-timing-function`, so every ball ran `ease`. Use `getAnimations().forEach(a=>{a.cancel();a.play()})`.
- **Generic IIFEs that convert `#motion .ease-tile` into cards.** They also caught the page-motion tiles, and the marquee spilled out of its card. Any card holding a no-wrap line needs `grid-template-columns:minmax(0,1fr)` (or `min-width:0`) plus clipping.
- **Specimens with class `.text` or `.text-small`.** The page generator filters them out everywhere except the Paragraph page. Wide specimens span the full row unless their class is on the generator's "not wide" list (`.swatch-tile` and `p:has(> .swatch)` were added).
- **Inventing an icon.** The album used a thin stroke arrow; the site uses a filled Material arrow. Read the source.
- **Assuming a centred demo behaves like the source.** The source grows the button to the right because it sits left-aligned; a centred demo moved the label.
- **The `.swatch-tile` JS on token pages without a scope.** It also ran on the Swatch page. It is now scoped to `.doc-section:not(#swatch)`.
- **The Obsidian `simple_search` with broad terms.** The output is huge. Append to known paths instead.

## Open items

- **Arbitrated source for the button shape.** It currently reads "every button rendered, 2026-10-20". Angelo may supply the exact page path.
- **`.input-strong`:** option A, ratify it, or option B, move it to the Mentioned table. Still unanswered.
- **Blur cards:** the disc covers part of the words. Angelo accepted that with option A; offer to move the disc right if he raises it.
- **Marquee card:** the stage's inner padding clips the marquee short of the card edge. Minor; check it with Angelo if he looks at Page motions.
- **Skill improvement:** confirm Angelo saved the proposed `ds-manager-authoring` update; if not, re-propose it.

## Next steps

1. Load `ds-manager-authoring` and read this file. Check `git --no-optional-locks status`; it should be clean or contain only Angelo's own edits.
2. Wait for Angelo to name a component or page. For each one:
   1. read amaca's version (MCP);
   2. read the source (live site and sheet);
   3. render the options;
   4. apply his pick to both CSS copies and to DESIGN.md (registry, rules, changelog);
   5. run the gates, render, and send the image;
   6. give the commit message;
   7. generalize the rule to the STEER-BACKLOG.
3. Add a `verify-album.js` check for every new regression class found.
