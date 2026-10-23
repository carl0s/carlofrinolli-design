# tools/ — gates, servers, generators (not part of the published site)

| Script | What | State on 2026-10-23 |
|---|---|---|
| `verify-album.js` | The rendered site's gate: thirteen checks on `index.html` in a headless browser (Playwright + Chromium). Run: `node tools/verify-album.js index.html` | current; the gate for any change to the site. Open: check 12 (Table, Skeleton) |
| `mcp-stdio.js` | The MCP server, local (stdio): the six tools of `api/_mcp/core.js` for a client that starts a command. Setup in `MCP.md` | current; tested by `tests/mcp.test.js` |
| `gen_figma.py` | Regenerates `figma/carlofrinolli-figma.md` from `styles/tokens.css`. Run: `python3 tools/gen_figma.py .` | current (234 Variables) |
| `capture-motion.js` | Runtime motion harvest of a live page: what actually plays (`document.getAnimations()`, computed timing), the animation rules that match, scroll-reveal libraries (`data-sal`, `data-aos`), script style writes, the page's reduced-motion rules. Flags infinite motion (WCAG 2.2.2) and overshooting curves (springs). Paste into the browser console or run through Playwright's `page.evaluate`: `await captureMotion({ observeMs: 4000, scroll: true })` | current; run on 8 pages on 2026-10-20 |
| `check-site.py` | Headless behaviour check of `index.html` (one page at load, nav click, palette open/search/enter, page errors). Needs Python Playwright + Chromium | superseded by `verify-album.js`, kept as a quick smoke test |
| `shot.py`, `interact.py` | Headless screenshots at desktop and mobile | helpers |
| `build_index.py` | The first generator of `index.html` from `styles/*.css` and its own section templates | RETIRED: `index.html` has been edited by hand since 2026-10-19 (routing, palette, every component page, the origin chips, the demos). Running it overwrites the site with a version from 2026-10-19. Kept for the record; do not run it |

The other gates live at the root: `python3 verify-ds.py` (the contract) and `node --test tests/mcp.test.js` (the MCP server).
