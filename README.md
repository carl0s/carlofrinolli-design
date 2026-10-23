# CarloFrinolli — Design System

> Ciao Carlo, 50 sono una cifra importante, volevo farti qualcosa che potesse esserti utile, che ti rimanesse e che potessi usare tutti i giorni, quindi ti ho cucito un design system tutto per te.
>
> — Angelo

**It is yours.** This repository is a gift. Download it, clone it, change it, rename it, give it away, sell it, keep it private or delete it: no permission, no credit, nothing owed. The terms are written out in full in [`LICENSE`](LICENSE) (§ A gift).

The design system of Carlo Frinolli, read off carlofrinolli.it and written as a contract. Dark ground, one vermilion accent, four typefaces with one job each, one interaction pair. Token-only, AI-readable.

**Version** 1.0.0 · released 2026-10-19 · refined through 2026-10-23

---

## What this is

Not a UI kit for download. A source of truth: every token and every component read off the site is traced to its stylesheet and its rendered pages, and every component the site does not have is built from those tokens and marked as such. The system ships as a machine-readable spec (`DESIGN.md`), three stylesheets, a documentation site (`index.html`), a Figma Variables spec, an installable Agent Skill, an MCP server and the gates that hold them to one another.

Every part carries an origin. Four are sources:

- **canonical** — measured from the site; the component sheet and the rendered page agree. The CSS rule carries a `src:` comment naming the selector.
- **arbitrated** — measured from the site, two readings that disagree; the system follows the rendered page and keeps the sheet's value on record.
- **mentioned** — named in the component sheet, on no page; kept only when ratified, the rest listed under Mentioned.
- **derived** — no rule of the site draws it; built from the tokens, marked `DERIVED`. A derived component introduces no value.

One is an overstate: **authored**, a decision taken over the evidence (a fix, a version, a rule), always on top of a source.

## Use it

Three files, in this order. No build step.

```html
<link rel="stylesheet" href="styles/tokens.css">
<link rel="stylesheet" href="styles/theme.css">
<link rel="stylesheet" href="styles/components.css">
```

`tokens.css` declares the variables. `theme.css` is the base layer: the ground, selection, the focus ring, the reduced-motion fallback. `components.css` is every class in the registry. Fonts load from Google Fonts: Space Mono, Open Sans, Cormorant Garamond, Fira Code.

## Use it with AI

**The MCP server.** `tools/mcp-stdio.js` (local) and `api/mcp.js` (deployed, at `/mcp`): six read-only tools that serve the registry, each component with its rules, CSS and example, the tokens, any section of DESIGN.md, and a compliance check of generated code. Setup for Claude, Claude Code, Cursor and VS Code: `MCP.md`.

**The spec.** `DESIGN.md` — tokens, components with their states, principles, conventions, law, motion, accessibility, the GAPS. Flat Markdown with YAML frontmatter on the `design.md` standard. Paste it into a system prompt, a rules file or a project's instructions.

**The skill.** `skill/SKILL.md` (`carlofrinolli-frontend`) with `skill/HTML.md` — an Agent Skills bundle: read the spec, write `var(--token)` only, use the button types and the type roles, run the gate before handing over.

**Figma.** `figma/carlofrinolli-figma.md` — every token as a Variable in eight collections, generated from `tokens.css`.

**The entry point for models.** `llms.txt` says which file for which tool.

## What's inside

**Foundations** — colour (five ramps, the roles measured from the site), typography (four faces, a ramp redeclared at each breakpoint, the type roles), spacing (the 4px grid, in rem), radius, border, shadow, motion (one interaction pair, a few motions of their own, the page's reveal, rotator and crawler), layout (two breakpoints, 700 and 1024, and the container rules), stacking.

**Read off the site** — button (outline, filled, text; one size scale; one shape per page) and the round button, link, card (flat, numerals, stacked, the work tile, article card), timeline, accordion, input, textarea and select with its listbox, checkbox and radio, header, footer, notice bar with the cookie button, crawler, bookmark, avatar, breadcrumb, the hero word rotator, progress, skeleton.

**Derived** — icon button, search field, badge, chip, alert, toast, modal, tooltip, popover, switch, slider, swatch, tabs, table, loader, divider, pagination.

**Rules, not components** — the type roles (headings, paragraphs, quotes, figures) and the containers (grids, rows, stacks, the section shell): they give text its voice or place components, and draw nothing of their own.

**Applied** — five defects of the source addressed (captions, data-viz contrast, focus, disabled, small text), with the source value kept on record at every rule.

## The gates

```
python3 verify-ds.py                      # the contract: six checks on the CSS and the registry
node tools/verify-album.js index.html     # the rendered album: thirteen checks (Playwright)
node --test tests/mcp.test.js             # the MCP server: eighteen tests
```

`verify-ds.py`, stdlib only: no literal in `components.css`; every `var()` resolves; every token is read or allowlisted; the registry and the stylesheet name the same classes; the three load-bearing colour pairs reach AA; containers are rules (C9). Each exits 1 on any failure.

## Repository structure

```
├── index.html               # The documentation site: foundations and every component, rendered
├── DESIGN.md                # The contract — source of truth for AI runtimes
├── README.md
├── LICENSE                  # A gift: the terms
├── llms.txt                 # Which file for which tool
├── NOTES.md                 # Counts, renames, open questions for Carlo
├── MCP.md                   # The MCP server: tools and setup
├── verify-ds.py             # The contract's gate
├── vercel.json              # The deploy: the site and /mcp
├── api/mcp.js               # The MCP server over HTTP (Vercel, /mcp)
├── api/_mcp/                # Its core and the compliance scan
├── styles/
│   ├── tokens.css           # Variables, every value traced
│   ├── theme.css            # Base layer
│   └── components.css       # Components, token-only
├── skill/
│   ├── SKILL.md             # carlofrinolli-frontend, Agent Skills format
│   └── HTML.md              # The HTML reference: class list, one example per component
├── figma/
│   └── carlofrinolli-figma.md    # Figma Variables, generated from tokens.css
├── assets/                  # The mark, the liquid brand mark and the loader, the favicons
├── lab/                     # The scripts that bake the animated SVGs
├── tests/mcp.test.js        # The MCP server's tests
└── tools/                   # The album gate, the local MCP server, the Figma generator, the harvest scripts (tools/README.md)
```

## Running locally

No build step. Open `index.html` in a browser. For font loading over `file://` some browsers need a local server: `python3 -m http.server 8000`.

## Versioning

Strict SemVer, one stream. MAJOR for a token rename, removal or value change; MINOR for a token, component or principle added; PATCH for wording and recounts. The version line in `DESIGN.md` is the source of truth. History, by date, in `DESIGN.md` § Changelog.

## A gift

This work was made by Angelo Macaione for Carlo Frinolli's 50th birthday and given to him. Every right in it is Carlo's: he can use it, copy it, change it, publish it, relicense it or destroy it, without asking and without credit. The name, the brand, the mark and the copy of carlofrinolli.it were always his. The typefaces keep their own licences (SIL Open Font License). Everyone else may use the work under the MIT licence, copyright Carlo Frinolli, until Carlo decides otherwise. The full terms: [`LICENSE`](LICENSE).

## Credits

Values and components read off carlofrinolli.it (stylesheet captured 2026-10-19, rendered pages measured through 2026-10-23). Typefaces: Space Mono (Colophon Foundry), Open Sans (Steve Matteson), Cormorant Garamond (Christian Thalmann), Fira Code (Nikita Prokopov).
