# CarloFrinolli — Design System

The design system of Carlo Frinolli, read off carlofrinolli.it and written as a contract. Dark ground, one vermilion accent, four typefaces with one job each, one motion pair. Token-only, AI-readable.

**Version** 1.0.0 · 2026-10-19 · MIT

---

## What this is

Not a UI kit for download. A source of truth: every token and every evidenced component is traced to a rule of the site's stylesheet, and every component the site does not have is built from those tokens and marked as such. The whole system ships as a machine-readable spec (`DESIGN.md`), three stylesheets, a Figma Variables spec, an installable Agent Skill and a gate that holds them to one another.

Two provenances run through every file:

- **evidenced** — measured from the site; the CSS rule carries a `src:` comment naming the selector it came from.
- **derived** — no rule of the site draws it; built from the tokens, marked `DERIVED` in the CSS and in the registry of `DESIGN.md`. A derived component introduces no value.

## Use it

Three files, in this order. No build step.

```html
<link rel="stylesheet" href="styles/tokens.css">
<link rel="stylesheet" href="styles/theme.css">
<link rel="stylesheet" href="styles/components.css">
```

`tokens.css` declares the variables. `theme.css` is the base layer: the ground, selection, the focus ring, the reduced-motion fallback. `components.css` is every class in the registry. Fonts load from Google Fonts: Space Mono, Open Sans, Cormorant Garamond, Fira Code.

## Use it with AI

**The spec.** `DESIGN.md` — tokens, components with their states, principles, motion, accessibility, the GAPS. Flat Markdown with YAML frontmatter on the `design.md` standard. Paste it into a system prompt, a rules file or a project's instructions.

**The skill.** `skill/SKILL.md` (`carlofrinolli-frontend`) with `skill/HTML.md` — an Agent Skills bundle: read the spec, write `var(--token)` only, apply the four button types with one size scale and the reduced-motion rule, run the gate before handing over.

**Figma.** `figma/carlofrinolli-figma.md` — every token as a Variable in eight collections, generated from `tokens.css`.

**The MCP server.** `tools/mcp-stdio.js` (local) and `api/mcp.js` (deployed, at `/mcp`): six read-only tools that serve the registry, each component with its CSS and example, the tokens, any section of DESIGN.md, and a compliance check of generated code. Modelled on amaca.design/mcp. Setup for Claude, Claude Code, Cursor and VS Code: `MCP.md`.

**The entry point for models.** `llms.txt` says which file for which tool.

## What's inside

**Foundations** — colour (five ramps, the roles measured from the site), typography (four faces, a 20-step ramp redeclared at each breakpoint, the responsive type roles), spacing (28 atoms on the 4px grid, in rem), radius, border, shadow, motion (one component duration and easing, plus the page's reveal, rotator and marquee as tokens), layout (two breakpoints, 700 and 1024), stacking.

**Components** — 23 evidenced families: button (six variants), headings, paragraph, quote, card (flat, timeline, numerals, stacked, gallery, article, accordion), input, textarea, select, checkbox, radio, form banner, header, footer, notice banner, data viz, section shell, the article page (title, heading, text, link, byline, table of contents), avatar, breadcrumb, the hero word rotator. 13 derived families: badge, chip, alert, toast, modal, popover, swatch, tooltip, tabs, table, skeleton, divider, pagination.

**Applied** — seven defects of the source addressed (captions, data-viz contrast, focus, disabled, small text, code outside the mono, a hover that moves the layout), with the source value kept on record at every rule.

## The gate

```
python3 verify-ds.py
node tools/verify-album.js index.html   # the rendered album (Playwright)
```

Five checks, stdlib only: no literal in `components.css`; every `var()` resolves; every token is read or allowlisted; the registry and the stylesheet name the same classes; the three load-bearing colour pairs reach AA. Exit 1 on any failure.

## Repository structure

```
├── index.html               # The document: foundations and every component, rendered
├── DESIGN.md                # The contract — source of truth for AI runtimes
├── README.md
├── llms.txt                 # Which file for which tool
├── NOTES.md                 # What is evidenced, what is derived, what was renamed, open questions
├── verify-ds.py             # The gate
├── MCP.md                   # The MCP server: tools and setup
├── api/mcp.js               # The MCP server over HTTP (Vercel, /mcp)
├── api/_mcp/                # Its core and the compliance scan
├── tools/mcp-stdio.js       # The MCP server, local (stdio)
├── tests/mcp.test.js        # Its tests: node --test tests/mcp.test.js
├── styles/
│   ├── tokens.css           # Variables, every value traced
│   ├── theme.css            # Base layer
│   └── components.css       # Components, token-only
├── skill/
│   ├── SKILL.md             # carlofrinolli-frontend, Agent Skills format
│   └── HTML.md              # The HTML reference: class list, one example per component
└── figma/
    └── carlofrinolli-figma.md    # Figma Variables, generated from tokens.css
```

## Running locally

No build step. Open `index.html` in a browser. For font loading over `file://` some browsers need a local server: `python3 -m http.server 8000`.

## Versioning

Strict SemVer, one stream. MAJOR for a token rename, removal or value change; MINOR for a token, component or principle added; PATCH for wording and recounts. The version line in `DESIGN.md` is the source of truth. History in `DESIGN.md` § Changelog.

## License

MIT. The name and the site's copy belong to Carlo Frinolli. The typefaces are served by Google Fonts under their own licences (SIL Open Font License).

## Credits

Values and components read off carlofrinolli.it, captured 2026-10-19. Typefaces: Space Mono (Colophon Foundry), Open Sans (Steve Matteson), Cormorant Garamond (Christian Thalmann), Fira Code (Nikita Prokopov).
