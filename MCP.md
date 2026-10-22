# CarloFrinolli — MCP server

An MCP server that gives any AI client the CarloFrinolli design system as tools. It is modelled on the Amaca server ([amaca.design/mcp](https://www.amaca.design/mcp)): the same six tools, the same rules, read-only, no key, no dependency. It answers from the files of this repo, so it always serves the system as it is: `DESIGN.md`, `styles/tokens.css`, `styles/components.css`, `skill/HTML.md`, `llms.txt`.

## The tools

| Tool | What the agent gets |
|---|---|
| `list_components` | Every component of the registry (§ 3.0 of DESIGN.md): name, state, origin, classes. And the off-system list: what does not exist. |
| `get_component` | One component: its registry row, its section of DESIGN.md, its CSS, its HTML example. A class name works as the name (`.btn-ghost` → button). An off-system name is refused with the rule. |
| `get_tokens` | `tokens.css`, whole or one family (`s`, `t`, `accent`, `ease`…). |
| `get_design_section` | One section of DESIGN.md, by title (`Motion`) or § number (`3.0.1`). No query: the table of contents. |
| `check_compliance` | A scan of code the agent wrote, against the rules of DESIGN.md whose Check column names it: literals off every scale (colour, length, duration, easing, face, weight, line-height, tracking, shadow, blur), an override of the button's or the rotator's voice, a removed focus ring, a hover that lifts, an accent skeleton, motion with no reduced-motion override, a loop with no pause, emoji, media queries off the two widths, `!important`, a `<div onclick>`, an image with no `alt`, a control with no label, classes that look like the system's but are not in the registry. Each finding names its law, the fix and a section `get_design_section` opens. |
| `get_install` | Which file of the package to use in which tool (the guide in `llms.txt`). |

The server also tells the client how to use them: read the component before writing it, `var(--token)` only, an unlisted component is off-system, run `check_compliance` before handing code over.

## Two ways to run it

- **Local** — `tools/mcp-stdio.js`. The client starts it as a command. Nothing to deploy; it needs [Node.js](https://nodejs.org) 18 or later and a copy of this repo on the computer. It reads the files on disk, so an edit to DESIGN.md is served at the next call.
- **Remote** — `api/mcp.js` on Vercel, at `https://<your-project>.vercel.app/mcp`. Anyone with the URL can add it, from any device, also in Claude on the web. It serves the commit that was deployed.

Start local. Go remote when you want it in Claude on the web or want to give it to someone else.

## Local setup

In every example, replace `/path/to/carlofrinolli-design` with the folder of the repo on your computer (on a Mac, drag the folder into the Terminal to get its path).

**Claude Code**

```bash
claude mcp add --scope user carlofrinolli -- node /path/to/carlofrinolli-design/tools/mcp-stdio.js
```

`--scope user` makes it available in every project. Check it with `claude mcp list`, then inside Claude Code with `/mcp`.

**Claude desktop app**

Open the app's developer settings and edit its configuration file (`claude_desktop_config.json`); add the server, save, and restart the app:

```json
{
  "mcpServers": {
    "carlofrinolli": {
      "command": "node",
      "args": ["/path/to/carlofrinolli-design/tools/mcp-stdio.js"]
    }
  }
}
```

If the file already has an `mcpServers` block, add the `carlofrinolli` entry inside it.

**Cursor** — `.cursor/mcp.json` in a project, or `~/.cursor/mcp.json` for all of them:

```json
{ "mcpServers": { "carlofrinolli": { "command": "node", "args": ["/path/to/carlofrinolli-design/tools/mcp-stdio.js"] } } }
```

**VS Code** — `.vscode/mcp.json`:

```json
{ "servers": { "carlofrinolli": { "type": "stdio", "command": "node", "args": ["/path/to/carlofrinolli-design/tools/mcp-stdio.js"] } } }
```

## Remote setup

1. **Deploy.** On [vercel.com](https://vercel.com), create a new project from this GitHub repo. No framework, no build command: `vercel.json` already declares the function and the `/mcp` route. Every push to the main branch redeploys.
2. **Check it.** Opening `https://<your-project>.vercel.app/mcp` in a browser answers *405 Method not allowed*: that is right, the server only takes POSTs. From a terminal:

   ```bash
   curl -s -X POST https://<your-project>.vercel.app/mcp -H 'Content-Type: application/json' \
     -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
   ```

   It returns the six tools.
3. **Add it.**
   - **Claude** (web, desktop, mobile): add a custom connector with the URL `https://<your-project>.vercel.app/mcp`. No authentication.
   - **Claude Code**: `claude mcp add --scope user --transport http carlofrinolli https://<your-project>.vercel.app/mcp`
   - **Cursor**: `{ "mcpServers": { "carlofrinolli": { "url": "https://<your-project>.vercel.app/mcp" } } }`
   - **VS Code**: `{ "servers": { "carlofrinolli": { "type": "http", "url": "https://<your-project>.vercel.app/mcp" } } }`

## Try it

Ask the client, in a new conversation:

- "Which components does the CarloFrinolli design system have?"
- "Build a contact section in Carlo's style: a title, a text input, a textarea and the primary button. Check it before you show it to me."
- "Is there a drawer?" — it should answer that it is off-system and offer the nearest component.
- "Show me the motion rules of the system."

## For whoever maintains it

- The tests: `node --test tests/mcp.test.js` (Node 18+). They run the tools against this repo, the HTTP adapter and the stdio adapter, and check that `vercel.json` bundles every file the server reads.
- The server reads the component registry of DESIGN.md (the table under § 3.0): a component added there is served at once. Its CSS is every rule of `components.css` that names one of its classes; its example is the block of `skill/HTML.md` that uses them, or the one in its DESIGN.md section.
- A new file read by the server goes in `FILES` (`api/_mcp/core.js`) and in `includeFiles` (`vercel.json`); the test fails otherwise.
