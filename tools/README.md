# tools/ — generators and checks (not part of the published site)

| Script | What | State on 2026-10-19 |
|---|---|---|
| `build_index.py` | regenerates `index.html` from `styles/*.css` + its own section templates | BEHIND the shipped `index.html`: the page then got, by hand, (1) `:root{color-scheme:dark}` + `html,body{background}` outside `@layer`, (2) page routing (`.doc-section.is-page`, `go()`), (3) the Cmd/Ctrl+K palette, (4) the rail opening at 901px, (5) rail rhythm `--s-2 --s-3` / `--s-6` / `--s-2`. Then on 2026-10-19 (evening), also by hand: (6) the mark in the rail and in § 00.1, the favicon set in `assets/`, the meta row and the author paragraph in Overview; (7) the Colors page rebuilt as one subsection per ramp, roles in three groups, tints table, usage matrix. Do not run it until those are ported into the template, or retire it. |
| `gen_figma.py` | regenerates `figma/carlofrinolli-figma.md` from `styles/tokens.css` | current |
| `check-site.py` | headless behaviour check of `index.html` (one page at load, nav click, palette open/search/enter, page errors). Needs Python Playwright + Chromium | the gate for any change to the site |
| `shot.py`, `interact.py` | headless screenshots at desktop/mobile | helpers |

Run from the repo root: `python3 tools/check-site.py`.
