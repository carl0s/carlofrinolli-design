# HANDOFF — CarloFrinolli design system

Updated 2026-10-22, end of the second 2026-10-22 session. The package goes to Carlo now so he can start using it; refinement goes on, page by page.

## For Carlo: start here

1. **Look at it.** Open `index.html` in a browser: every foundation and component, rendered, with its anatomy, its code and its origin (hover a chip to see where a value comes from).
2. **Use it with an AI tool: the MCP server.** `MCP.md` has the setup for Claude, Claude Code, Cursor and VS Code. The quickest way, with Node.js installed and this repo on your computer, in Claude Code:

   ```bash
   claude mcp add --scope user carlofrinolli -- node /path/to/carlofrinolli-design/tools/mcp-stdio.js
   ```

   For Claude on the web, deploy the repo on Vercel and add `https://<project>.vercel.app/mcp` as a custom connector (MCP.md, Remote setup).
3. **Try it.** "Build a contact section in Carlo's style and check it before you show it to me." The agent reads the components, writes token-only code and runs `check_compliance` on it.
4. **Without MCP.** `DESIGN.md` is the whole contract: paste it into a project's instructions. `skill/` is an Agent Skill (`carlofrinolli-frontend`). `llms.txt` says which file goes in which tool.

The system is version 1.0.0 and still being refined. Derived parts (built where the site has nothing) carry the chip `derived`; decisions taken over the evidence carry `authored`.

## Goal

Refine the CarloFrinolli design system (source: carlofrinolli.it, its component sheet and its rendered pages) into the amaca package: tokens, components, the DESIGN.md contract, the docs album (`index.html`), the Figma spec, the gates, and now the MCP server. amaca.design is the reference for every form decision (Amaca MCP: `get_component`, `get_design_section`).

**Mode.** Angelo runs `ds-manager-authoring` and goes page by page. Wait for his pointer and fix exactly that. Render 2 to 4 options side by side before any visual choice, recommend one, wait. Run the gates after every edit.

## Where things are

- **Repo.** `github.com/angelomacaione/carlofrinolli-design`. On Angelo's device: `~/Desktop/Claude Cowork/Deliverable Assets/carlofrinolli-design`, mounted at `$HOME/mnt/carlofrinolli-design` in linked sessions. Not deployed on Vercel yet.
- **Files.**
  - `styles/tokens.css`, `theme.css`, `components.css`. `index.html` embeds copies of tokens.css and components.css: edit both together.
  - `DESIGN.md` (contract, § 3.0 registry, changelog), `skill/SKILL.md` + `skill/HTML.md`, `README.md`, `llms.txt`, `NOTES.md`, `figma/`.
  - MCP: `api/mcp.js` (HTTP, Vercel), `api/_mcp/core.js` (tools), `api/_mcp/compliance.js` (scan), `tools/mcp-stdio.js` (local), `tests/mcp.test.js`, `MCP.md`, `vercel.json` (function + `/mcp` rewrite).
  - Gates: `verify-ds.py`, `tools/verify-album.js`, `tools/gen_figma.py`.
- **Vault.** `_Crafting/Amaca-Compiler/STEER-BACKLOG.md` (every rule decided here, generalised, ratified or proposal) and `_Backlog/2026-10-22 - Amaca 5.3.0 — i container sono regole, non componenti.md` (fixes for amaca.design).

## Standing rules (Angelo)

- Angelo commits. Read git only with `git --no-optional-locks`. When files changed, end the step with a ready Conventional commit message with the attribution lines; never with a proposal.
- Reply in Italian; deliverables in English; no emoji in deliverables; invented sample copy.
- "Come amaca" means amaca's structure exactly.
- He hates terminal commands: run everything yourself.
- Every rule goes to the STEER-BACKLOG; anything amaca should take goes to the 5.3.0 backlog note.

## What was done (2026-10-22)

- **Slider** derived (slot 14): a `--bw-2` line, accent up to `--slider-fill`, `--ink-faint` after; ink thumb that grows on hover. New token `--slider-fill`.
- **Switch**: hover grows the knob; the knob sits on equal gaps (rule: one hover for every knob).
- **Progress** has its own page (slot 23), the bar alone; `.progress-block` became a composition rule; KPI and statistics stay organisms (slot 62); Charts is off. Track stays `--surface-raised` (decision: not a control, the value is printed).
- **Modal**: ink edge under the ink hard shadow; Cancel and Proceed, the confirm a Primary; `max-height` on `100dvh`; one Demo that closes in place and reopens from a button, at a fixed height.
- **Popover**: two demos side by side, a simple one and the arbitrated hint built by the chips' own function; they open on hover and focus, as the chips do (a divergence from amaca, by decision).
- **Tooltip**: no states row.
- **Album**: specimen links no longer jump to the top; `data-name` names a specimen card.
- **Gate 10** in `verify-album.js`: every specimen link is clicked; the page must not move.
- **MCP server** built on the model of amaca.design/mcp: six read-only tools, local and remote, 13 tests. `skill/SKILL.md` no longer lists switch and slider as off-system.

## How to verify

1. `python3 verify-ds.py` → 5 of 5.
2. `node --test tests/mcp.test.js` → 18 pass. (`node --test tests/` with a folder fails on Node 22; pass the file.)
3. Static: no duplicate ids in `index.html`, `node --check` on each inline script.
4. Rendered gate → all checks pass (11 checks at 1440 and 375; check 11, every overlay inside the screen, added 2026-10-22). On the device shell: `cd ~/pw && ./build.sh && CHROME=$HOME/tmp/chromium node verify-album.js site.html` (the `~/pw` folder did not survive into the 2026-10-22 evening session). In the container, which worked that evening: stage `index.html` and `tools/verify-album.js`, add `@fontsource/*` links to a copy of the page, `npm i playwright @fontsource/...`, and launch Chromium with `executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome'`. `build.sh` copies the album with @fontsource links and points Playwright to the npm `@sparticuz/chromium`.
5. Screenshots: Playwright scripts in `~/pw`; print the image as base64 followed by filler so the output lands in a tool-results file, decode it in the container, look at it, send it.

## What worked

- Python replace scripts on the device with `assert s.count(anchor)==1`, applied to both CSS copies.
- Rendering options by injecting CSS (`addStyleTag`) before writing them; `about:blank` between options, since a same-URL hash reload keeps the injected style.
- Turning every regression Angelo spots into a gate check, proven to fail on the broken version.
- Reading amaca's own source (the public repo `angelomacaione/amaca-design`, `api/_mcp/`) to copy a structure exactly.

## What didn't work

- `max-height: calc(100% - …)` on a dialog shown in place: cut at the parent's height.
- A click check that reads the scroll at once: the router scrolls later; wait 250ms.
- Hover as a colour change on a knob: it vanishes into an accent fill.
- An album demo built by the generator loses static JS bindings: use delegated listeners.

## Open items

- **Header, still open (2026-10-22).** The menu is measured at 375, 768 and 1440px (open it in the built-in browser by clicking the icon's div from JavaScript; a coordinate click misses under the emulated viewport). Not drawn yet: the language list (a bone panel, bone 2px edge, Open Sans 700 items, the current one in the accent) and the row of social icons in the accent under the menu links. `.navbar-mobile-top` keeps the sheet's name though it is the bar at every width: a rename is a registry change, ask first.

- **Contract enforcement (2026-10-22 evening).** Law and Conventions carry a Check column; `check_compliance` holds L2–L13 and C2–C8 where a rule is mechanical, the rest is `review`. Both decisions closed the same evening: buttons are square by default and `data-shape="pill"` rounds them all at once (L14, `.btn-pill` retired); a transition is `--d-quick` · `--ease-standard` and an animation one row of the Motion index (L4, `motion-pair`). Versioning: no bump, the system is beta until 1.0.0 closes.

- **Hosting the MCP is Carlo's** (Angelo, 2026-10-22): he deploys and configures it himself. Our side is the code and the instructions: `MCP.md` covers getting the repo and Node, local setup for four clients, the Vercel deploy step by step, troubleshooting and the prompts to try. The URLs stay `<your-project>` placeholders on purpose. Verified 2026-10-22: the stdio server and the HTTP handler on a real Node server answer initialize, tools/call and the 405.
- `.input-strong`: ratify, or move to the Mentioned table. Unanswered.
- The checkbox and radio demos: drop the unchecked row as on the switch? Unanswered.
- Arbitrated source for the button shape: Angelo may give the exact page path.
- Consider a verify-ds check that runs `tests/mcp.test.js`, as amaca's check 107 does.

## Next steps

1. Load `ds-manager-authoring`, read this file, check `git --no-optional-locks status`.
2. Wait for Angelo's pointer; for each page: amaca's version (MCP) → the source → options rendered → his pick into both CSS copies and DESIGN.md → gates → render → commit message → STEER-BACKLOG.
3. When the MCP is deployed, test it from Claude with the prompts in `MCP.md` (Try it).
