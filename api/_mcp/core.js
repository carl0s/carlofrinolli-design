'use strict';
/*
 * CarloFrinolli MCP server — the core. Modelled on the Amaca MCP server
 * (amaca.design/mcp): same tools, same transport, same rules.
 *
 * A remote MCP server (Streamable HTTP, stateless, JSON responses) that answers
 * from the files this repo already ships: DESIGN.md (the contract and the component
 * registry), styles/tokens.css, styles/components.css, skill/HTML.md (one example per
 * component) and the tool guide in llms.txt. It reads, it never writes, and it holds
 * no value of its own: every answer is a file of the commit that deployed it.
 *
 * No dependency and no build step. api/mcp.js is the HTTP adapter (Vercel),
 * tools/mcp-stdio.js the local one (any MCP client, no deploy); tests/mcp.test.js
 * runs the core and both adapters with `node --test tests/`.
 */
const fs = require('fs');
const path = require('path');
const compliance = require('./compliance');

const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const MAX_TEXT = 60000;

// every file the server reads, relative to the repo root; vercel.json bundles the same list
const FILES = ['DESIGN.md', 'llms.txt', 'styles/tokens.css', 'styles/components.css', 'skill/HTML.md'];

const INSTRUCTIONS =
  'CarloFrinolli is a dark-ground, token-only design system read off carlofrinolli.it. Before writing ' +
  'a component, read it with get_component: its row in the registry (state, origin), its section of ' +
  'DESIGN.md, its CSS and its HTML example. Reference every value by name, var(--token); never hardcode ' +
  'a hex, a px, a rem, a duration or an easing. A component the registry does not list is off-system: ' +
  'say so and offer the nearest listed one, never invent it. Use get_design_section for a rule the ' +
  'component cites, get_tokens for the scales, and get_install when the user asks how to use the system ' +
  'in their own tool. Before handing code over, run check_compliance on it and fix every error with the ' +
  'token it names. On conflict, DESIGN.md wins.';

// ---------------------------------------------------------------- the files

const norm = (s) => String(s).toLowerCase().replace(/[`*_]/g, '').replace(/\s+/g, ' ').trim();
const slug = (s) => norm(s).replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const words = (s) => slug(s).split('-').filter(Boolean).map((w) => w.replace(/s$/, ''));

function headings(md) {
  const out = [];
  let fence = false;
  md.split('\n').forEach((line, i) => {
    if (/^```/.test(line)) fence = !fence;
    if (fence) return;
    const m = line.match(/^(#{2,4})\s+(.*\S)\s*$/);
    if (m) out.push({ level: m[1].length, title: m[2], line: i });
  });
  return out;
}

function section(md, hs, h) {
  const lines = md.split('\n');
  const next = hs.find((o) => o.line > h.line && o.level <= h.level);
  return lines.slice(h.line, next ? next.line : lines.length).join('\n');
}

// the component registry of DESIGN.md (§ 3.0): | Component | Classes | State | Origin | Source family |
function registry(design) {
  const lines = design.split('\n');
  const start = lines.findIndex((l) => /^\|\s*Component\s*\|\s*Classes\s*\|/.test(l));
  if (start < 0) throw new Error('DESIGN.md has no component registry');
  const rows = [];
  for (let i = start + 2; i < lines.length && lines[i].startsWith('|'); i++) {
    const c = lines[i].split('|').slice(1, -1).map((x) => x.trim());
    if (c.length < 5 || c[2] === 'off-system') continue;
    const classes = [...c[1].matchAll(/`\.([a-z0-9-]+)`/g)].map((m) => m[1]);
    rows.push({ name: slug(c[0]), title: c[0], classes, state: c[2], origin: c[3], source: c[4] });
  }
  const off = lines.slice(start + 2).find((l) => /\|\s*off-system\s*\|/.test(l));
  return { rows, offSystem: off ? off.split('|')[1].split('·').map((s) => s.trim()) : [] };
}

// the heading whose words best match a component's name; ties go to the first
function bestHeading(hs, title, level) {
  const want = words(title);
  let best = null;
  for (const h of hs) {
    if (level && h.level !== level) continue;
    const have = words(h.title.split(' — ')[0]);
    const score = want.filter((w) => have.includes(w)).length;
    const exact = have.join('-') === want.join('-') ? 0.5 : 0;
    if (score && (!best || score + exact > best.score)) best = { h, score: score + exact };
  }
  return best && best.h;
}

// components.css as a list of { sel, text } rules; at-rules keep their prelude around the inner rule
function rules(css) {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  const out = [];
  (function walk(s, wrap) {
    let i = 0;
    while (i < s.length) {
      const open = s.indexOf('{', i);
      if (open < 0) break;
      const sel = s.slice(i, open).trim();
      let depth = 1, j = open + 1;
      while (j < s.length && depth) { if (s[j] === '{') depth++; else if (s[j] === '}') depth--; j++; }
      const body = s.slice(open + 1, j - 1);
      if (sel.startsWith('@media') || sel.startsWith('@supports') || sel.startsWith('@container')) walk(body, wrap.concat(sel));
      else if (!sel.startsWith('@')) {
        const rule = `${sel} {${body.replace(/\s+/g, ' ').replace(/\s*$/, ' ')}}`;
        out.push({ sel, text: wrap.reduceRight((acc, w) => `${w} { ${acc} }`, rule) });
      }
      i = j;
    }
  })(src, []);
  return out;
}

function load(root) {
  const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
  const design = read('DESIGN.md');
  const version = (design.match(/^version:\s*(\S+)/m) || [])[1] || 'unknown';
  const html = read('skill/HTML.md');
  const reg = registry(design);
  return {
    name: (design.match(/^name:\s*(.+)$/m) || [])[1] || 'CarloFrinolli',
    version,
    design,
    designHeadings: headings(design),
    html,
    htmlHeadings: headings(html),
    registry: reg.rows,
    offSystem: reg.offSystem,
    tokensCss: read('styles/tokens.css'),
    rules: rules(read('styles/components.css')),
    llms: read('llms.txt'),
  };
}

const json = (v) => JSON.stringify(v, null, 2);

function cap(text, hint) {
  if (text.length <= MAX_TEXT) return text;
  return text.slice(0, MAX_TEXT) + `\n\n[truncated at ${MAX_TEXT} characters. ${hint}]`;
}

class ToolError extends Error {}

// ---------------------------------------------------------------- the tools

function listComponents(repo) {
  return repo.registry.map((r) => ({ name: r.name, title: r.title, state: r.state, origin: r.origin, classes: r.classes.map((c) => '.' + c) }));
}

function findComponent(repo, raw) {
  const q = slug(String(raw || '').replace(/^\./, ''));
  if (!q) throw new ToolError('name is required: one of ' + repo.registry.map((r) => r.name).join(', '));
  const exact = repo.registry.find((r) => r.name === q);
  if (exact) return exact;
  const byWord = repo.registry.filter((r) => r.name.split('-').includes(q) || r.classes.includes(q));
  if (byWord.length) return byWord[0];
  if (repo.offSystem.some((o) => slug(o) === q || words(o).includes(q.replace(/s$/, '')))) {
    throw new ToolError(`"${raw}" is off-system: not in the source and not derived. Tell the user, and offer the nearest listed component. Components: ${repo.registry.map((r) => r.name).join(', ')}.`);
  }
  const near = repo.registry.filter((r) => r.name.includes(q) || q.includes(r.name)).map((r) => r.name);
  throw new ToolError(`No component named "${raw}".` + (near.length ? ` Did you mean: ${near.join(', ')}?` : '') +
    ` A component the registry does not list is off-system. Components: ${repo.registry.map((r) => r.name).join(', ')}.`);
}

function componentCss(repo, row) {
  const own = row.classes.filter((c) => !/^is-/.test(c));
  if (!own.length) return '';
  const re = new RegExp(`\\.(${own.map((c) => c.replace(/-/g, '\\-')).join('|')})(?![a-z0-9-])`);
  return repo.rules.filter((r) => re.test(r.sel)).map((r) => r.text).join('\n');
}

// the example: the block of skill/HTML.md that uses the component's classes; else the one in its DESIGN.md section
function componentHtml(repo, row) {
  const own = row.classes.filter((c) => !/^is-/.test(c));
  const uses = (b) => own.some((c) => new RegExp(`class="[^"]*\\b${c.replace(/-/g, '\\-')}(?![a-z0-9-])`).test(b));
  const blocksOf = (text) => [...text.matchAll(/```html\n([\s\S]*?)```/g)].map((m) => m[1].trim());
  const h = bestHeading(repo.htmlHeadings.filter((x) => x.level === 3), row.title);
  let blocks = h ? blocksOf(section(repo.html, repo.htmlHeadings, h)).filter(uses) : [];
  if (!blocks.length) blocks = blocksOf(repo.html).filter(uses);
  if (!blocks.length) {
    const d = bestHeading(repo.designHeadings.filter((x) => x.level === 3), row.title);
    if (d) blocks = blocksOf(section(repo.design, repo.designHeadings, d)).filter(uses);
  }
  return blocks.length ? blocks.join('\n\n') : null;
}

function getComponent(repo, args) {
  const row = findComponent(repo, args && args.name);
  const want = new Set((args && args.include) || ['contract', 'css', 'html']);
  const out = { name: row.name, title: row.title, version: repo.version };
  if (want.has('contract')) {
    const h = bestHeading(repo.designHeadings.filter((x) => x.level === 3), row.title);
    out.contract = {
      registry: { classes: row.classes.map((c) => '.' + c), state: row.state, origin: row.origin, source_family: row.source },
      design_md: h ? section(repo.design, repo.designHeadings, h) : null,
    };
  }
  if (want.has('css')) out.css = componentCss(repo, row) || null;
  if (want.has('html')) out.html = componentHtml(repo, row);
  return cap(json(out), 'Ask for one part with include: ["contract"], ["css"] or ["html"].');
}

const inFamily = (name, family) => name === family || name.startsWith(family + '-');

function getTokens(repo, args) {
  const family = String((args && args.family) || '').trim().replace(/^--/, '');
  if (!family) return cap(repo.tokensCss, 'Ask for one family with the family argument.');
  const lines = repo.tokensCss.split('\n');
  const names = lines.map((l) => (l.match(/^\s*--([a-z0-9-]+)\s*:/) || [])[1]).filter(Boolean);
  const picked = lines.filter((l) => { const m = l.match(/^\s*--([a-z0-9-]+)\s*:/); return m && inFamily(m[1], family); });
  if (!picked.length) {
    const fams = [...new Set(names.map((n) => n.split('-')[0]))].sort();
    throw new ToolError(`No token family "${family}". Families: ${fams.join(', ')}.`);
  }
  return `/* ${repo.name} ${repo.version} · tokens.css · family --${family} */\n` + picked.map((l) => l.trim()).join('\n');
}

function getDesignSection(repo, args) {
  const q = String((args && args.query) || '').trim();
  const hs = repo.designHeadings;
  if (!q) {
    const toc = hs.filter((h) => h.level <= 3).map((h) => `${h.level === 2 ? '' : '  '}- ${h.title}`);
    return `DESIGN.md ${repo.version} — sections (ask for one by title or § number)\n\n` + toc.join('\n');
  }
  const nq = norm(q);
  let h = null;
  const num = q.match(/^§?\s*(\d+(?:\.\d+)*)\s*$/);
  if (num) h = hs.find((o) => norm(o.title).startsWith('§ ' + num[1] + ' ') || norm(o.title) === '§ ' + num[1]);
  h = h || hs.find((o) => norm(o.title) === nq) || hs.find((o) => norm(o.title).startsWith(nq)) || hs.find((o) => norm(o.title).includes(nq));
  // a path ("Motion › Duration", "Colors; Code conventions"): the most specific part that resolves
  if (!h && /[›;]/.test(q)) {
    for (const part of q.split(/[›;]/).map((x) => norm(x.replace(/\(§[^)]*\)/g, ''))).filter(Boolean).reverse()) {
      h = hs.find((o) => norm(o.title) === part) || hs.find((o) => norm(o.title).startsWith(part)) || hs.find((o) => norm(o.title).includes(part));
      if (h) break;
    }
  }
  if (!h) throw new ToolError(`No section matches "${q}". Call get_design_section with no query for the list.`);
  const text = section(repo.design, hs, h);
  const subs = hs.filter((o) => o.line > h.line && o.level === h.level + 1 && text.includes(o.title)).map((o) => o.title);
  return cap(text, subs.length ? 'Ask for a subsection: ' + subs.join(' · ') : 'Ask for a narrower section.');
}

function getInstall(repo, args) {
  const a = repo.llms.indexOf('<!-- toolguide -->');
  const b = repo.llms.indexOf('<!-- /toolguide -->');
  if (a < 0 || b < 0) throw new ToolError('The tool guide is missing from llms.txt.');
  const guide = repo.llms.slice(a + '<!-- toolguide -->'.length, b).trim();
  const tool = String((args && args.tool) || '').trim().toLowerCase();
  if (!tool) return guide;
  const rows = guide.split('\n').filter((l) => l.startsWith('- ') && l.toLowerCase().includes(tool));
  return rows.length ? rows.join('\n') : `No line names "${args.tool}". The whole guide:\n\n${guide}`;
}

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

const TOOLS = [
  {
    name: 'list_components',
    title: 'List CarloFrinolli components',
    description: 'Every component of the CarloFrinolli design system, from the registry of DESIGN.md: name, title, state (specified, css-only, template, rule, role), origin (canonical, arbitrated, mentioned, derived, authored) and classes. A component not listed is off-system.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    run: (repo) => json({ version: repo.version, components: listComponents(repo), off_system: repo.offSystem }),
  },
  {
    name: 'get_component',
    title: 'Get a CarloFrinolli component',
    description: 'One component: its registry row (classes, state, origin, source family) and its section of DESIGN.md, its CSS from components.css, and its HTML example from skill/HTML.md. Read it before writing the component.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'The component name from list_components, e.g. "button", "card", "modal", "switch"; a class name works too.' },
        include: { type: 'array', items: { type: 'string', enum: ['contract', 'css', 'html'] }, description: 'What to return. Default: all three.' },
      },
      required: ['name'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    run: getComponent,
  },
  {
    name: 'get_tokens',
    title: 'Get CarloFrinolli tokens',
    description: 'The design tokens as CSS custom properties (tokens.css), whole or one family: vermilion, abyss, bone, mint, cobalt (ramps), accent, ink, ground, border, surface (roles), s (space), r (radius), bw (border width), font and t (type), lh, fw, tr, d and ease (motion), sh (shadow), z, tint.',
    inputSchema: {
      type: 'object',
      properties: { family: { type: 'string', description: 'A token family, e.g. "s", "t", "accent", "ease". Omit for every token.' } },
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    run: getTokens,
  },
  {
    name: 'get_design_section',
    title: 'Read a section of DESIGN.md',
    description: 'One section of the CarloFrinolli spec, DESIGN.md, by title ("Motion", "Button", "State grammar", "Accessibility") or by § number ("3.0", "§ 3.0.1"). With no query, the list of sections.',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string', description: 'A section title or a § number. Omit for the list.' } },
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    run: getDesignSection,
  },
  {
    name: 'check_compliance',
    title: 'Check code against CarloFrinolli',
    description: 'A deterministic scan of code you wrote (HTML with <style> and style="", CSS, React with className and style={{}}, Tailwind arbitrary values). Returns, line by line, colour literals, px or rem off the spacing / radius / type / border scales, raw durations and easings, and CarloFrinolli-looking classes that are not in the registry, each with the token or class that fixes it. Reports, never rewrites; a clean scan is not a design review.',
    inputSchema: {
      type: 'object',
      properties: { code: { type: 'string', description: 'The code to check, as written. Up to 200,000 characters.' } },
      required: ['code'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    run: (repo, args) => {
      const code = String((args && args.code) || '');
      if (!code.trim()) throw new ToolError('code is required: the HTML, CSS or JSX to check');
      if (code.length > 200000) throw new ToolError('code is longer than 200,000 characters: check one file or one component at a time');
      return json(compliance.check(repo, code));
    },
  },
  {
    name: 'get_install',
    title: 'How to install CarloFrinolli in a tool',
    description: 'Which CarloFrinolli file to give a user for the tool they build with (Claude, Claude Code, Cursor, Figma, plain HTML, ChatGPT…), and how to install it. Ask the user for their tool first.',
    inputSchema: {
      type: 'object',
      properties: { tool: { type: 'string', description: 'The user\'s tool, e.g. "cursor", "figma", "claude". Omit for the whole guide.' } },
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    run: getInstall,
  },
];

// ---------------------------------------------------------------- JSON-RPC

const rpcError = (id, code, message) => ({ jsonrpc: '2.0', id: id === undefined ? null : id, error: { code, message } });
const rpcResult = (id, result) => ({ jsonrpc: '2.0', id, result });

/** One JSON-RPC message in, one response out; null for a notification. */
function handle(msg, repo) {
  if (!msg || typeof msg !== 'object' || Array.isArray(msg) || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return rpcError(msg && msg.id, -32600, 'Invalid Request');
  }
  if (!('id' in msg)) return null;
  const { id, method } = msg;
  const params = msg.params || {};
  switch (method) {
    case 'initialize': {
      const asked = params.protocolVersion;
      return rpcResult(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'carlofrinolli-design', title: 'CarloFrinolli design system', version: repo.version },
        instructions: INSTRUCTIONS,
      });
    }
    case 'ping':
      return rpcResult(id, {});
    case 'tools/list':
      return rpcResult(id, { tools: TOOLS.map(({ run, ...t }) => t) });
    case 'tools/call': {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) return rpcError(id, -32602, `Unknown tool: ${params.name}`);
      try {
        return rpcResult(id, { content: [{ type: 'text', text: tool.run(repo, params.arguments || {}) }], isError: false });
      } catch (e) {
        if (e instanceof ToolError) return rpcResult(id, { content: [{ type: 'text', text: e.message }], isError: true });
        return rpcError(id, -32603, 'Internal error');
      }
    }
    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

module.exports = { load, handle, TOOLS, FILES, PROTOCOL_VERSIONS, rpcError };
