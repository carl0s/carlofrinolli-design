'use strict';
// The CarloFrinolli MCP server, tested against the repo it ships with: node --test tests/
// Behaviour, not implementation: every assertion is something a client would see.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { Readable } = require('stream');

const ROOT = path.resolve(__dirname, '..');
const core = require('../api/_mcp/core');
const handler = require('../api/mcp');
const repo = core.load(ROOT);
const VERSION = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf8').match(/^version:\s*(\S+)/m)[1];

const rpc = (method, params, id = 1) => core.handle({ jsonrpc: '2.0', id, method, params }, repo);
const call = (name, args) => rpc('tools/call', { name, arguments: args }).result;
const text = (r) => r.content[0].text;

test('initialize names the server at the version DESIGN.md states', () => {
  const r = rpc('initialize', { protocolVersion: '2025-06-18' }).result;
  assert.equal(r.serverInfo.name, 'carlofrinolli-design');
  assert.equal(r.serverInfo.version, VERSION);
  assert.equal(r.protocolVersion, '2025-06-18');
  assert.match(r.instructions, /DESIGN\.md wins/);
  assert.equal(rpc('initialize', { protocolVersion: '1999-01-01' }).result.protocolVersion, core.PROTOCOL_VERSIONS[0]);
});

test('notifications get no answer; bad messages, methods and tools are JSON-RPC errors', () => {
  assert.equal(core.handle({ jsonrpc: '2.0', method: 'notifications/initialized' }, repo), null);
  assert.deepEqual(rpc('ping').result, {});
  assert.equal(core.handle({ id: 1, method: 'ping' }, repo).error.code, -32600);
  assert.equal(rpc('resources/list').error.code, -32601);
  assert.equal(rpc('tools/call', { name: 'delete_everything' }).error.code, -32602);
});

test('tools/list offers the six tools, all read-only', () => {
  const tools = rpc('tools/list').result.tools;
  assert.deepEqual(tools.map((t) => t.name).sort(),
    ['check_compliance', 'get_component', 'get_design_section', 'get_install', 'get_tokens', 'list_components']);
  for (const t of tools) { assert.equal(t.inputSchema.type, 'object'); assert.equal(t.annotations.readOnlyHint, true); assert.equal(t.run, undefined); }
});

test('list_components is the registry of DESIGN.md, without the off-system row', () => {
  const r = JSON.parse(text(call('list_components', {})));
  const names = r.components.map((c) => c.name);
  for (const n of ['button', 'card', 'modal', 'popover', 'switch', 'slider', 'progress', 'tooltip']) assert.ok(names.includes(n), n);
  // the owner approved the drawer, the date picker and the empty state on 2026-12-02; the stepper and the file upload stay off-system
  assert.deepEqual(r.off_system, ['Stepper', 'File upload']);
  for (const n of ['drawer', 'date-picker', 'empty-state']) assert.ok(names.includes(n), n);
});

test('the drawer, the date picker and the empty state are components; the stepper and the file upload are refused', () => {
  const drawer = JSON.parse(text(call('get_component', { name: 'drawer' })));
  assert.deepEqual(drawer.contract.registry.classes, ['.drawer']);
  assert.ok(drawer.css.includes('.drawer'));
  for (const n of ['date-picker', 'empty-state']) assert.equal(JSON.parse(text(call('get_component', { name: n }))).name, n);
  for (const n of ['stepper', 'file-upload']) { const r = call('get_component', { name: n }); assert.equal(r.isError, true, n); assert.match(text(r), /off-system/); }
});

test('get_component returns the registry row, its DESIGN.md section, its CSS and an HTML example', () => {
  for (const n of ['button', 'modal', 'switch', 'slider', 'progress', 'popover', 'tooltip', 'chip']) {
    const r = JSON.parse(text(call('get_component', { name: n })));
    assert.equal(r.version, VERSION);
    assert.ok(r.contract.registry.classes.length, n + ' classes');
    assert.ok(r.contract.design_md && r.contract.design_md.startsWith('### '), n + ' section');
    assert.ok(r.css && r.css.includes('.' + r.contract.registry.classes[0].slice(1)), n + ' css');
    assert.ok(r.html && /class="/.test(r.html), n + ' html');
  }
  assert.equal(JSON.parse(text(call('get_component', { name: 'checkbox' }))).name, 'checkbox-radio');
  assert.equal(JSON.parse(text(call('get_component', { name: '.btn-ghost' }))).name, 'button');
});

test('an off-system component is refused with the rule, an unknown one with the list', () => {
  const r = call('get_component', { name: 'stepper' });
  assert.equal(r.isError, true);
  assert.match(text(r), /off-system/);
  assert.equal(call('get_component', { name: 'spaceship' }).isError, true);
});

test('get_tokens returns one family, and names the families when asked for a wrong one', () => {
  const t = text(call('get_tokens', { family: 's' }));
  assert.match(t, /--s-4:\s*1rem/);
  assert.doesNotMatch(t, /--sh-/);
  const bad = call('get_tokens', { family: 'nope' });
  assert.equal(bad.isError, true);
  assert.match(text(bad), /Families:/);
});

test('get_design_section finds a section by title and by § number', () => {
  assert.match(text(call('get_design_section', { query: 'Motion' })), /^## Motion/);
  assert.match(text(call('get_design_section', { query: '3.0.1' })), /State grammar/);
  assert.match(text(call('get_design_section', {})), /sections/);
});

test('get_install reads the tool guide of llms.txt, including the MCP server', () => {
  assert.match(text(call('get_install', {})), /MCP/);
  assert.match(text(call('get_install', { tool: 'figma' })), /figma/i);
});

test('check_compliance names the token that fixes each literal', () => {
  const r = JSON.parse(text(call('check_compliance', { code: '.x{color:#FF4500;padding:16px;border-radius:6px;transition:all 150ms ease-in-out}\n<b class="btn-huge"></b>' })));
  const fix = (found) => (r.findings.find((f) => f.found.includes(found)) || {}).fix || '';
  assert.equal(fix('#FF4500'), 'var(--accent)');
  assert.equal(fix('padding: 16px'), 'var(--s-4)');
  assert.equal(fix('border-radius: 6px'), 'var(--r-md)');
  assert.equal(fix('ease-in-out'), 'var(--ease-standard)');
  assert.match(fix('150ms'), /--d-quick/);
  assert.ok(r.findings.some((f) => f.rule === 'class-off-registry' && f.found === 'btn-huge'));
  const clean = JSON.parse(text(call('check_compliance', { code: '.x{color:var(--accent);padding:var(--s-4)}\n<a class="btn btn-primary" href="/work">Go</a>' })));
  assert.equal(clean.findings.length, 0);
});

// one dirty line per rule of the contract's Check column, with the law it enforces
const DIRTY = [
  ['raw-font', 'L2', '.a{font-family:"Open Sans", sans-serif}', 'var(--font-body)'],
  ['raw-weight', 'L2', '.a{font-weight:600}', 'var(--fw-semibold)'],
  ['raw-leading', 'L2', '.a{line-height:1.5}', 'var(--lh-normal)'],
  ['raw-length', 'L2', '.a{letter-spacing:-1px}', 'var(--tr-tight)'],
  ['raw-shadow', 'L2', '.a{box-shadow:0 4px 8px var(--black)}', '--sh-hard'],
  ['raw-length', 'L2', '.a{backdrop-filter:blur(12px)}', 'var(--blur-bar)'],
  ['voice-override', 'L3', '.btn-x{text-transform:none}', 'uppercase'],
  ['voice-override', 'L3', '.rotator{text-transform:lowercase}', 'uppercase'],
  ['reduced-motion', 'L4', '.a{transition:color var(--d-quick) var(--ease-standard)}', 'prefers-reduced-motion'],
  ['hover-lift', 'L5', '.card:hover{transform:translateY(-4px)}', 'icon gap'],
  ['focus-removed', 'L7', '.f:focus-visible{outline:none}', 'ring'],
  ['emoji', 'L8', '<p>Go \u{1F680}</p>', 'no emoji'],
  ['skeleton-accent', 'L10', '.skeleton-line{background:var(--accent)}', '--surface-raised'],
  ['loop-pause', 'L12', '.m{animation:slide var(--d-marquee) var(--ease-linear) infinite}', 'pause'],
  ['floor', 'L13', '<img src="a.png">', 'alt'],
  ['floor', 'L13', '<input type="text" placeholder="Name">', '<label'],
  ['breakpoint', 'C3', '@media (max-width: 600px) { .a{color:var(--ink)} }', 'min-width: 700px'],
  ['important', 'C7', '.a{color:var(--ink) !important}', 'specificity'],
  ['html-semantics', 'C8', '<div onclick="go()">Go</div>', '<button'],
  ['html-semantics', 'C8', '<a class="btn">Go</a>', 'href'],
  ['shape-mix', 'L14', '<button class="btn btn-primary btn-pill" type="button">Go</button>', 'data-shape="pill"'],
  ['shape-mix', 'L14', '.btn-filled{border-radius:var(--r-full)}', 'never one'],
  ['motion-pair', 'L4', '.a{transition:color var(--d-reveal) var(--ease-standard)}', 'var(--transition-all)'],
  ['motion-pair', 'L4', '.m{animation:slide var(--d-marquee) var(--ease-overshoot) infinite}', 'Motion index'],
];

test('check_compliance holds every rule of the Check column, each finding naming its law and its fix', () => {
  for (const [rule, law, code, fix] of DIRTY) {
    const f = JSON.parse(text(call('check_compliance', { code }))).findings.find((x) => x.rule === rule);
    assert.ok(f, `${rule} on ${code}`);
    assert.equal(f.law, law, rule);
    assert.ok(f.fix.includes(fix), `${rule}: ${f.fix}`);
  }
});

test('every cite a finding returns opens with get_design_section', () => {
  const code = DIRTY.map((d) => d[2]).join('\n') + '\n.x{color:#FF4500;background:rgb(0 0 0);padding:16px;border-radius:6px;border-width:3px;font-size:13px;transition:all 150ms ease-in-out}\n<b class="btn-huge"></b>';
  const cites = new Set(JSON.parse(text(call('check_compliance', { code }))).findings.map((f) => f.cite));
  assert.ok(cites.size >= 10);
  for (const c of cites) assert.notEqual(call('get_design_section', { query: c }).isError, true, c);
});

test('get_design_section reads a path, the most specific part first', () => {
  assert.match(text(call('get_design_section', { query: 'Shapes › Radius' })), /^### Radius/);
  assert.match(text(call('get_design_section', { query: 'Motion › Nothing here; Accessibility' })), /^## Accessibility/);
});

test('the rules the scan does not flag: the large button at 600, a ring moved to a part, a loading pulse, line-height 1', () => {
  const quiet = '@media (prefers-reduced-motion: reduce){*{transition-duration:var(--d-reduced)}}\n' +
    '@media (min-width: 1024px){.btn-lg{font-weight:var(--fw-semibold)}}\n.s:focus-visible{outline:none}\n.s:focus-visible::-webkit-slider-thumb{outline:var(--focus-width) solid var(--focus-ring)}\n' +
    '.k{animation:skeleton-pulse var(--d-pulse) var(--ease-pulse) infinite;line-height:1}\n' + '.r{animation:reveal var(--d-reveal) var(--ease-reveal)}\n[data-shape="pill"] .btn-primary{border-radius:var(--r-full)}\n.x{transition:var(--transition-all)}\n<label class="label" for="n">Name</label><input id="n" type="text">\n<img src="a.png" alt="">';
  assert.deepEqual(JSON.parse(text(call('check_compliance', { code: quiet }))).findings, []);
});

test('the system\'s own stylesheet passes its scan, but for the reduced-motion override that lives in theme.css and the crawler\'s flagged loop', () => {
  const css = fs.readFileSync(path.join(ROOT, 'styles/components.css'), 'utf8');
  const rules = JSON.parse(text(call('check_compliance', { code: css }))).findings.map((f) => f.rule);
  // the crawler loops with no pause control but the pointer (DESIGN.md § Flagged, L12): reported, as the rule says, never hidden
  assert.deepEqual([...new Set(rules)], ['reduced-motion', 'loop-pause']);
});

// ---------------------------------------------------------------- the adapters

function fakeReq(method, body) {
  const r = Readable.from(body === undefined ? [] : [Buffer.from(JSON.stringify(body))]);
  r.method = method;
  return r;
}
function fakeRes() {
  return { headers: {}, statusCode: 0, body: '', setHeader(k, v) { this.headers[k.toLowerCase()] = v; }, end(b) { this.body = b || ''; this.done = true; } };
}

test('HTTP: POST answers JSON-RPC with CORS, GET is 405, a notification is 202', async () => {
  let res = fakeRes();
  await handler(fakeReq('POST', { jsonrpc: '2.0', id: 1, method: 'tools/list' }), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.headers['access-control-allow-origin'], '*');
  assert.equal(JSON.parse(res.body).result.tools.length, 6);
  res = fakeRes();
  await handler(fakeReq('GET'), res);
  assert.equal(res.statusCode, 405);
  res = fakeRes();
  await handler(fakeReq('POST', { jsonrpc: '2.0', method: 'notifications/initialized' }), res);
  assert.equal(res.statusCode, 202);
});

test('stdio: one JSON-RPC message per line in, one per line out', async () => {
  const p = spawn(process.execPath, [path.join(ROOT, 'tools/mcp-stdio.js')]);
  let out = '';
  p.stdout.on('data', (d) => { out += d; });
  p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } }) + '\n');
  p.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
  p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'get_component', arguments: { name: 'switch' } } }) + '\n');
  p.stdin.end();
  await new Promise((r) => p.on('close', r));
  const lines = out.trim().split('\n').map((l) => JSON.parse(l));
  assert.equal(lines.length, 2);
  assert.equal(lines[0].result.serverInfo.name, 'carlofrinolli-design');
  assert.equal(JSON.parse(lines[1].result.content[0].text).name, 'switch');
});

test('vercel.json bundles every file the server reads and rewrites /mcp', () => {
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const inc = v.functions['api/mcp.js'].includeFiles;
  for (const f of core.FILES) assert.ok(inc.includes(f), f);
  assert.ok(v.rewrites.some((r) => r.source === '/mcp' && r.destination === '/api/mcp'));
  // the dev-tool package.json must not make Vercel install or detect Storybook
  assert.equal(v.installCommand, '');
  assert.equal(v.framework, null);
});

test('.vercelignore keeps dev tooling out of the deploy and nothing the deploy reads', () => {
  const lines = fs.readFileSync(path.join(ROOT, '.vercelignore'), 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);
  for (const f of ['stories/', '.storybook/', 'package.json', 'yarn.lock', 'vitest.config.mjs', 'storybook-static/']) assert.ok(lines.includes(f), f);
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const inc = v.functions['api/mcp.js'].includeFiles;
  for (const l of lines) assert.ok(!inc.includes(l.replace(/\/$/, '')) && !inc.includes(l), `${l} is needed by the function`);
});
