'use strict';
/*
 * check_compliance — the scan of § Code conventions, run by the server. Modelled on
 * Amaca's (amaca.design/mcp), read against this system's own scales.
 *
 * An agent passes the code it wrote (HTML with <style> and style="", a CSS file,
 * React with className and style={{}}, Tailwind arbitrary values) and gets back
 * what is off the system, line by line, with the token that fixes it. Read-only,
 * deterministic, no model in the loop. Every value it compares against is read from
 * tokens.css and the registry of DESIGN.md: nothing here is typed by hand, so a new
 * token or class reaches the scan with the commit.
 *
 * It reports; it does not rewrite. A clean report is not a review.
 */

const SPACING = /^(margin|padding)(-(top|right|bottom|left|inline|block)(-(start|end))?)?$|^(gap|row-gap|column-gap|inset|inset-(inline|block)(-(start|end))?|top|right|bottom|left)$/;
const RADIUS = /^border(-(top|bottom|start|end)-(left|right|start|end))?-radius$/;
const BORDER = /^(border(-(top|right|bottom|left|inline|block))?(-width)?|outline(-width)?)$/;
const MOTION = /^(transition|transition-(duration|delay|timing-function)|animation|animation-(duration|delay|timing-function))$/;
const FALLBACK_EASE = { 'ease': '--ease-standard', 'ease-in-out': '--ease-standard', 'ease-out': '--ease-decel', 'ease-in': '--ease-accel', 'linear': '--ease-linear' };

// the scales, read from tokens.css; rem is read at 16px, a duration in ms
function tokens(css) {
  const raw = {};
  // the base value: a token the ramp redeclares at a breakpoint keeps its first declaration
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)) if (!(('--' + m[1]) in raw)) raw['--' + m[1]] = m[2].trim();
  const t = { color: {}, s: [], r: [], t: [], bw: [], d: [], ease: {}, fw: [], lh: [], tr: [], blur: [], sh: [], font: {} };
  for (const [name, v] of Object.entries(raw)) {
    const fam = name.slice(2).split('-')[0];
    if (/^#[0-9a-f]{3,8}$/i.test(v)) (t.color[v.toUpperCase()] = t.color[v.toUpperCase()] || []).push(name);
    const len = v.match(/^(\d+(?:\.\d+)?)(px|rem)$/);
    const px = len ? +len[1] * (len[2] === 'rem' ? 16 : 1) : null;
    if (px !== null) {
      if (fam === 's') t.s.push({ name, v: px });
      if (fam === 'r' && name !== '--r-full') t.r.push({ name, v: px });
      if (fam === 'font') t.t.push({ name, v: px });
      if (fam === 'bw') t.bw.push({ name, v: px });
    }
    if (fam === 'fw' && /^\d+$/.test(v)) t.fw.push({ name, v: +v });
    if (fam === 'lh' && /^\d*\.?\d+$/.test(v)) t.lh.push({ name, v: +v });
    const trm = v.match(/^(-?\d*\.?\d+)(px|rem)$/);
    if (fam === 'tr' && trm) t.tr.push({ name, v: +trm[1] * (trm[2] === 'rem' ? 16 : 1) });
    if (fam === 'blur' && len) t.blur.push({ name, v: px });
    if (fam === 'sh') t.sh.push(name);
    const face = v.match(/^["']([^"']+)["']\s*,/);
    if (fam === 'font' && face) t.font[face[1].toLowerCase()] = name;
    const dur = v.match(/^(\d*\.?\d+)(ms|s)$/);
    if (dur && fam === 'd' && name !== '--d-reduced') t.d.push({ name, v: Math.round(parseFloat(dur[1]) * (dur[2] === 's' ? 1000 : 1)) });
    if (fam === 'ease') t.ease[v.replace(/\s+/g, '')] = name;
  }
  // a colour role (--accent) is an alias of a ramp step (--vermilion-500): name the role first
  const roles = {};
  for (const [name, v] of Object.entries(raw)) {
    const a = v.match(/^var\((--[a-z0-9-]+)\)$/);
    if (!a || !raw[a[1]] || !/^#/.test(raw[a[1]])) continue;
    const hex = raw[a[1]].toUpperCase();
    if (t.color[hex] && !/^--(gray|transparent)/.test(name)) (roles[hex] = roles[hex] || []).push(name);
  }
  for (const hex of Object.keys(roles)) t.color[hex] = roles[hex].concat(t.color[hex]);
  return t;
}

// the nearest step, and at equal distance the smaller
function nearest(scale, v) {
  let best = null;
  for (const s of scale) {
    const d = Math.abs(s.v - v);
    if (!best || d < best.d || (d === best.d && s.v < best.s.v)) best = { s, d };
  }
  return best && best.s;
}

// the law each rule enforces: DESIGN.md § Do's and Don'ts, Law and Conventions, column Check
const LAW = {
  'colour-literal': 'L2', 'raw-length': 'L2', 'raw-duration': 'L2', 'raw-easing': 'L2', 'raw-delay': 'L2',
  'raw-font': 'L2', 'raw-weight': 'L2', 'raw-leading': 'L2', 'raw-shadow': 'L2',
  'voice-override': 'L3', 'reduced-motion': 'L4', 'hover-lift': 'L5', 'focus-removed': 'L7', 'emoji': 'L8',
  'skeleton-accent': 'L10', 'loop-pause': 'L12', 'floor': 'L13', 'shape-mix': 'L14', 'motion-pair': 'L4',
  'class-off-registry': 'C2', 'breakpoint': 'C3', 'important': 'C7', 'html-semantics': 'C8',
};

// the Motion index of DESIGN.md (§ Motion): one row per motion, its duration and easing tokens — the legal pairs (rule L4)
function motionIndex(design) {
  const lines = String(design || '').split('\n');
  const start = lines.findIndex((l) => /^\|\s*Component\s*\|\s*Trigger\s*\|/.test(l));
  const rows = [];
  if (start < 0) return rows;
  for (let i = start + 2; i < lines.length && lines[i].startsWith('|'); i++) {
    const cell = lines[i].split('|')[4] || '';
    rows.push({ d: [...cell.matchAll(/--d-[a-z-]+/g)].map((m) => m[0]), e: [...cell.matchAll(/--ease-[a-z-]+/g)].map((m) => m[0]), t: /\(transition\)/.test(cell) });
  }
  return rows;
}

function snapFix(scale, v, unit) {
  const n = nearest(scale, v);
  if (!n) return null;
  const shown = Math.round(n.v * 100) / 100;
  return Math.abs(n.v - v) < 0.01 ? `var(${n.name})` : `var(${n.name}) (${shown}${unit}; it snaps from ${v}${unit}, a visible change: check it)`;
}

// the registry's classes, plus every class its HTML examples use
function canonicalClasses(repo) {
  const set = new Set();
  for (const r of repo.registry) for (const c of r.classes) set.add(c);
  for (const m of repo.html.matchAll(/class="([^"]*)"/g)) for (const c of m[1].split(/\s+/)) if (c) set.add(c);
  return set;
}

// the class roots that only this system uses as a prefix (btn, card, modal…), from the registry itself
function roots(set) {
  const generic = new Set(['is', 'on', 'text', 'link', 'help', 'label', 'field', 'input', 'select', 'table', 'section', 'nav', 'h1', 'h2', 'h3', 'lead', 'caption', 'media']);
  const r = new Set();
  for (const c of set) { const root = c.split('-')[0]; if (c.includes('-') && !generic.has(root)) r.add(root); }
  return r;
}

const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

function isTokenDefinition(code, idx) {
  const start = Math.max(code.lastIndexOf(';', idx - 1), code.lastIndexOf('{', idx - 1)) + 1;
  return /^\s*--[a-z0-9-]+\s*:/.test(code.slice(start, idx));
}

function blankComments(code) {
  const blank = (s) => s.replace(/[^\n]/g, ' ');
  return code.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, blank).replace(/(^|[^:'"])\/\/[^\n]*/g, (m, p1) => p1 + blank(m.slice(p1.length)));
}

function check(repo, source) {
  const code = blankComments(String(source || ''));
  const T = repo._tok || (repo._tok = tokens(repo.tokensCss));
  const classes = repo._cls || (repo._cls = canonicalClasses(repo));
  const ROOTS = repo._roots || (repo._roots = roots(classes));
  const starts = [0];
  for (let i = 0; i < code.length; i++) if (code[i] === '\n') starts.push(i + 1);
  const lineOf = (idx) => { let lo = 0, hi = starts.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (starts[m] <= idx) lo = m; else hi = m - 1; } return lo + 1; };
  const out = [];
  const seen = new Set();
  const add = (idx, severity, rule, found, fix, cite) => {
    const line = lineOf(idx);
    const key = `${line}|${rule}|${found}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ line, severity, rule, law: LAW[rule], found, fix, cite });
  };

  // 1 — colour literals
  for (const m of code.matchAll(/(^|[\s:(,'"=])(#[0-9a-fA-F]{8}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3,4})(?=$|[\s;,)\]'"!}])/g)) {
    const idx = m.index + m[1].length;
    if (isTokenDefinition(code, idx)) continue;
    if (/(href|xlink:href|id|for|aria-[a-z]+)=["']?$/.test(code.slice(Math.max(0, idx - 12), idx))) continue;
    const names = T.color[m[2].toUpperCase()];
    add(idx, 'error', 'colour-literal', m[2], names ? `var(${names[0]})` : 'no token has this value: pick a role from get_tokens (accent, ink, ground, border, surface, success, warning, danger)', 'Colors');
  }
  for (const m of code.matchAll(/\b(rgba?|hsla?)\((?!\s*var\()/g)) {
    if (isTokenDefinition(code, m.index)) continue;
    add(m.index, 'error', 'colour-literal', m[0] + '…)', 'a role token, or a ramp with a tint: rgb(var(--ink-rgb) / var(--tint-fill))', 'Tints and opacity');
  }

  // 2 — declarations: CSS and JSX style objects
  const decls = [];
  for (const m of code.matchAll(/(^|[\s{;"'])([a-z][a-z-]*)\s*:\s*([^;{}"]+?)\s*(?=;|}|"|$)/gm)) decls.push({ idx: m.index + m[1].length, prop: m[2], value: m[3] });
  for (const m of code.matchAll(/(^|[\s{,])([a-z]+[A-Z][A-Za-z]*|margin|padding|gap|top|left|right|bottom|transition|animation)\s*:\s*(?:'([^']*)'|"([^"]*)"|(\d+(?:\.\d+)?)(?=\s*[,}\n]))/gm)) {
    const value = m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : m[5] + 'px';
    decls.push({ idx: m.index + m[1].length, prop: kebab(m[2]), value });
  }
  for (const d of decls) {
    const v = d.value;
    const lens = [...v.matchAll(/(-?\d*\.?\d+)(px|rem)\b/g)].map((x) => ({ raw: x[0], px: Math.abs(parseFloat(x[1])) * (x[2] === 'rem' ? 16 : 1) }));
    let fam = null, scale = null;
    if (SPACING.test(d.prop)) { fam = 'spacing'; scale = T.s; }
    else if (RADIUS.test(d.prop)) { fam = 'radius'; scale = T.r; }
    else if (d.prop === 'font-size') { fam = 'type'; scale = T.t; }
    else if (BORDER.test(d.prop)) { fam = 'border width'; scale = T.bw; }
    if (fam) {
      for (const n of lens) {
        if (n.px === 0) continue;
        if (fam === 'radius' && n.px >= 999) { add(d.idx, 'error', 'raw-length', `${d.prop}: ${n.raw}`, 'var(--r-full)', 'Radius'); continue; }
        const fix = snapFix(scale, n.px, 'px');
        add(d.idx, 'error', 'raw-length', `${d.prop}: ${n.raw}`, fam === 'type' && fix ? fix + ' — better, a type role (--t-body, --t-h2…): get_design_section "Type roles"' : fix,
          fam === 'type' ? 'Type roles' : fam === 'radius' ? 'Radius' : fam === 'spacing' ? 'Spacing' : 'Border width');
      }
    }
    if (MOTION.test(d.prop) && !/^\s*none\s*$/.test(v)) {
      for (const item of v.split(',')) {
        const times = [...item.matchAll(/var\(--d-[a-z-]+\)|(\d*\.?\d+)(ms|s)\b/g)];
        times.forEach((x, i) => {
          if (!x[1]) return;
          const ms = Math.round(parseFloat(x[1]) * (x[2] === 's' ? 1000 : 1));
          const delay = /delay$/.test(d.prop) || (i === 1 && /^(transition|animation)$/.test(d.prop));
          if (delay) add(d.idx, 'warning', 'raw-delay', `${d.prop}: ${x[0]} (delay)`, 'compose a delay from tokens, e.g. calc(var(--d-quick) * 2)', 'Motion');
          else add(d.idx, 'error', 'raw-duration', `${d.prop}: ${x[0]}`, snapFix(T.d, ms, 'ms') + (ms === 150 ? '' : ' — the component motion is one pair: var(--transition-all)'), 'Motion');
        });
      }
      for (const x of v.matchAll(/cubic-bezier\([^)]*\)/g)) {
        const name = T.ease[x[0].replace(/\s+/g, '')];
        add(d.idx, 'error', 'raw-easing', x[0], name ? `var(${name})` : 'off the curve set: --ease-standard for every component transition', 'Motion');
      }
      for (const x of v.matchAll(/(^|[\s,:])(ease-in-out|ease-out|ease-in|ease|linear)(?=$|[\s,])/g)) {
        const name = T.ease[x[2]] || FALLBACK_EASE[x[2]];
        add(d.idx, 'error', 'raw-easing', x[2], `var(${name})`, 'Motion');
      }
    }
  }

  // 3 — classes: Tailwind arbitrary values, system-looking classes off the registry
  for (const m of code.matchAll(/\b(?:class|className)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["'`]([^"'`]*)["'`]\s*\})/g)) {
    const base = m.index;
    for (const raw of (m[1] || m[2] || m[3] || '').split(/\s+/).filter(Boolean)) {
      const cls = raw.split(':').pop();
      const arb = cls.match(/^-?([a-z-]+?)-\[(.+)\]$/);
      if (arb) {
        const val = arb[2];
        if (/^#[0-9a-fA-F]{3,8}$/.test(val)) { const n = T.color[val.toUpperCase()]; add(base, 'error', 'colour-literal', raw, n ? `var(${n[0]})` : 'no token has this value', 'Colors'); }
        else if (/^\d*\.?\d+(px|rem)$/.test(val)) add(base, 'error', 'raw-length', raw, 'a token: [var(--s-…)], [var(--r-…)], [var(--t-…)]', 'Code conventions');
        else if (/^\d+m?s$/.test(val)) add(base, 'error', 'raw-duration', raw, '[var(--d-quick)]', 'Motion');
        else if (/cubic-bezier/.test(val)) add(base, 'error', 'raw-easing', raw, '[var(--ease-standard)]', 'Motion');
        continue;
      }
      if (cls === 'btn-pill') { add(base, 'error', 'shape-mix', raw, 'retired: buttons are square; data-shape="pill" on <html> rounds every button at once, never one', 'Button'); continue; }
      if (/^(is|has)-/.test(cls) || classes.has(cls)) continue;
      const root = cls.split('-')[0];
      if (ROOTS.has(root) && cls.includes('-')) {
        const owner = (repo.registry.find((r) => r.classes.some((c) => c === root || c.startsWith(root + '-'))) || {}).name || root;
        add(base, 'warning', 'class-off-registry', cls, `not a CarloFrinolli class: compose the registered ones (list_components, get_component ${owner}); if it is your project's own class, ignore this`, '§ 3.0 Component registry');
      }
    }
  }

  // 3b — the motion pair (L4): a transition is --d-quick · --ease-standard; an animation is one row of the Motion index
  const MI = repo._mi || (repo._mi = motionIndex(repo.design));
  const allD = new Set(MI.flatMap((r) => r.d)), allE = new Set(MI.flatMap((r) => r.e));
  for (const d of decls) {
    if (!MOTION.test(d.prop)) continue;
    const ds = [...d.value.matchAll(/var\((--d-[a-z-]+)\)/g)].map((m) => m[1]).filter((x) => x !== '--d-reduced');
    const es = [...d.value.matchAll(/var\((--ease-[a-z-]+)\)/g)].map((m) => m[1]);
    if (/^transition/.test(d.prop)) {
      const TD = new Set(['--d-quick'].concat(MI.filter((r) => r.t).flatMap((r) => r.d))), TE = new Set(['--ease-standard'].concat(MI.filter((r) => r.t).flatMap((r) => r.e)));
      for (const x of ds) if (!TD.has(x)) add(d.idx, 'error', 'motion-pair', `${d.prop}: … var(${x})`, 'every transition is var(--d-quick) · var(--ease-standard): var(--transition-all)', 'Motion');
      for (const x of es) if (!TE.has(x)) add(d.idx, 'error', 'motion-pair', `${d.prop}: … var(${x})`, 'every transition is var(--d-quick) · var(--ease-standard): var(--transition-all)', 'Motion');
    } else {
      const pairs = MI.map((r) => (r.d.length ? r.d.join(' or ') : '…') + ' · ' + (r.e.length ? r.e.join(' or ') : '…')).filter((x, i, a) => a.indexOf(x) === i).join('; ');
      const ok = d.prop === 'animation'
        ? MI.some((r) => ds.every((x) => r.d.includes(x)) && es.every((x) => r.e.includes(x)))
        : ds.every((x) => allD.has(x)) && es.every((x) => allE.has(x));
      if ((ds.length || es.length) && !ok) add(d.idx, 'error', 'motion-pair', `${d.prop}: ${d.value}`, 'an animation runs on one row of the Motion index: ' + pairs, 'Motion');
    }
  }

  // 4 — the rest of the scales: type, weight, leading, tracking, shadow, blur
  for (const m of code.matchAll(/(font-family|fontFamily)\s*:\s*([^;{}\n]+)/g)) {
    const v = m[2].replace(/^['"`](?=.*['"`]\s*,?\s*$)|['"`]\s*,?\s*$/g, '').trim();
    if (/^(var\(|inherit|initial|unset|revert)/.test(v) || isTokenDefinition(code, m.index)) continue;
    const tok = T.font[v.split(',')[0].replace(/["']/g, '').trim().toLowerCase()];
    add(m.index, 'error', 'raw-font', `font-family: ${v}`, tok ? `var(${tok})` : 'one of the four faces: var(--font-display) speaks, var(--font-body) reads, var(--font-serif) quotes, var(--font-mono) annotates', 'Typography');
  }
  for (const d of decls) {
    const v = d.value.trim();
    if (/^(inherit|initial|unset|revert|none)$/.test(v) || /^var\(/.test(v)) continue;
    if (d.prop === 'font-weight') {
      const n = /^\d+$/.test(v) ? +v : v === 'bold' ? 700 : v === 'normal' ? 400 : null;
      if (n !== null) add(d.idx, 'error', 'raw-weight', `font-weight: ${v}`, snapFix(T.fw, n, ''), 'Type roles');
    } else if (d.prop === 'line-height') {
      const n = v.match(/^(\d*\.?\d+)$/);
      if (n && +n[1] !== 0 && +n[1] !== 1) add(d.idx, 'error', 'raw-leading', `line-height: ${v}`, snapFix(T.lh, +n[1], ''), 'Type roles');
      else if (/\d(px|rem)\b/.test(v)) add(d.idx, 'error', 'raw-leading', `line-height: ${v}`, 'a unitless --lh-* ratio: get_tokens lh', 'Type roles');
    } else if (d.prop === 'letter-spacing') {
      const n = v.match(/^(-?\d*\.?\d+)(px|rem|em)$/);
      if (n && +n[1] !== 0) {
        const px = +n[1] * (n[2] === 'px' ? 1 : 16);
        let best = null; for (const x of T.tr) if (!best || Math.abs(x.v - px) < Math.abs(best.v - px)) best = x;
        add(d.idx, 'error', 'raw-length', `letter-spacing: ${v}`, best ? `var(${best.name})` : 'a --tr-* token', 'Type roles');
      }
    } else if (d.prop === 'box-shadow' && !/^var\(--sh-[a-z-]+\)$/.test(v)) {
      add(d.idx, 'error', 'raw-shadow', `box-shadow: ${v}`, 'a shadow token, verbatim: ' + T.sh.map((x) => `var(${x})`).join(', '), 'Shadow');
    } else if (/^(-webkit-)?(backdrop-)?filter$/.test(d.prop)) {
      for (const b of v.matchAll(/blur\(\s*(\d*\.?\d+)px\s*\)/g)) add(d.idx, 'error', 'raw-length', `${d.prop}: ${b[0]}`, `blur(${snapFix(T.blur, +b[1], 'px')})`, 'Shadow');
    }
  }

  // 5 — rules read as blocks: the selector says what the declarations may not do
  for (const m of code.matchAll(/([^{}@;]+)\{([^{}]*)\}/g)) {
    const sel = m[1].trim(), body = m[2], idx = m.index + m[0].indexOf(sel);
    const val = (prop) => { const x = body.match(new RegExp('(?:^|[;\\s])' + prop + '\\s*:\\s*([^;]+)')); return x && x[1].trim(); };
    if (/:focus/.test(sel)) {
      const o = val('outline'), ow = val('outline-width'), os = val('outline-style');
      // the ring may move to a part (the slider draws it on its thumb): flag only when the code draws it nowhere
      if (((o && /^(none|0)\b/.test(o)) || (ow && /^0/.test(ow)) || (os && /^none/.test(os))) && !/outline\s*:\s*var\(--focus-width\)/.test(code)) add(idx, 'error', 'focus-removed', `${sel} { outline: ${o || ow || os} }`, 'keep the ring theme.css draws on :focus-visible; restyle the inside of the control, never the outline', 'Focus');
    }
    const voice = /\.btn\b|\.btn-[a-z]/.test(sel) ? 'the button' : /\.rotator\b/.test(sel) ? 'the rotator' : null;
    if (voice) {
      const tt = val('text-transform'), ff = val('font-family'), fw = val('font-weight');
      if (tt && tt !== 'uppercase') add(idx, 'error', 'voice-override', `${sel} { text-transform: ${tt} }`, `${voice} is uppercase; remove the override`, voice === 'the button' ? 'Button' : 'Motion');
      if (voice === 'the button' && ff && ff !== 'var(--font-display)') add(idx, 'error', 'voice-override', `${sel} { font-family: ${ff} }`, 'the button speaks in var(--font-display); remove the override', 'Button');
      // the large button is 600 from 1024px, as the site renders it (DESIGN.md § Button, sizes)
      if (voice === 'the button' && fw && !/^(700|bold|var\(--fw-bold\))$/.test(fw) && !(/\.btn-lg\b/.test(sel) && /^(600|var\(--fw-semibold\))$/.test(fw))) add(idx, 'error', 'voice-override', `${sel} { font-weight: ${fw} }`, 'the button is var(--fw-bold); remove the override', 'Button');
    }
    if (/\.btn(-(primary|filled|ghost|icon|sm|lg))?\b/.test(sel) && !/\.btn-round\b/.test(sel) && !/data-shape/.test(sel)) {
      const br = val('border-radius');
      if (br && !/^(0|var\(--r-none\))$/.test(br)) add(idx, 'error', 'shape-mix', `${sel} { border-radius: ${br} }`, 'buttons are square; data-shape="pill" on <html> rounds every button at once, never one', 'Button');
    }
    if (/:hover/.test(sel)) {
      const tr = val('transform'), bs = val('box-shadow');
      if ((tr && /scale|translate/.test(tr)) || (bs && bs !== 'none')) add(idx, 'warning', 'hover-lift', `${sel} { ${tr ? 'transform: ' + tr : 'box-shadow: ' + bs} }`, 'hover does not lift, glow or scale: it opens the icon gap and repaints edge and text', 'One move: the gap opens');
    }
    if (/skeleton/.test(sel)) {
      const bg = val('background') || val('background-color');
      if (bg && /--accent|--vermilion/.test(bg)) add(idx, 'error', 'skeleton-accent', `${sel} { background: ${bg} }`, 'the tone of the text it stands in for: var(--surface-raised) on this ground', 'Skeleton');
    }
  }

  // 6 — media queries: mobile-first, at the two widths
  for (const m of code.matchAll(/@media[^{]*/g)) {
    const q = m[0];
    if (/prefers-|print|hover|pointer|orientation/.test(q) && !/width/.test(q)) continue;
    const bad = /max-width/.test(q) || [...q.matchAll(/min-width\s*:\s*([\d.]+)(px|rem|em)/g)].some((w) => ![700, 1024].includes(Math.round(+w[1] * (w[2] === 'px' ? 1 : 16))));
    if (bad) add(m.index, 'error', 'breakpoint', q.trim(), '@media (min-width: 700px) or (min-width: 1024px), mobile-first, inside the component block', 'Code conventions');
  }

  // 7 — !important, outside the reduced-motion override
  const rm = [];
  for (const m of code.matchAll(/@media[^{]*prefers-reduced-motion[^{]*\{/g)) { let depth = 1, i = m.index + m[0].length; while (i < code.length && depth) { if (code[i] === '{') depth++; else if (code[i] === '}') depth--; i++; } rm.push([m.index, i]); }
  for (const m of code.matchAll(/!important/g)) if (!rm.some(([a, b]) => m.index > a && m.index < b)) add(m.index, 'warning', 'important', '!important', 'components.css carries none: raise specificity or order instead', 'Code conventions');

  // 8 — motion: the reduced-motion fallback, and a pause for loops
  let firstMotion = null;
  for (const d of decls) {
    if (!MOTION.test(d.prop) || /^\s*none\s*$/.test(d.value)) continue;
    if (firstMotion === null) firstMotion = d.idx;
    // a loading indicator (skeleton, loader) runs while something loads, and stops under reduced motion
    if (/^animation(-iteration-count)?$/.test(d.prop) && /\binfinite\b/.test(d.value) && !/skeleton|loader/.test(d.value)) add(d.idx, 'warning', 'loop-pause', `${d.prop}: ${d.value}`, 'motion past 5 seconds needs a pause control on the page (WCAG 2.2.2); the system ships none', 'For the AI agent');
  }
  if (firstMotion !== null && !/prefers-reduced-motion|motion-reduce:|motion-safe:/.test(code)) add(firstMotion, 'warning', 'reduced-motion', 'transition or animation with no prefers-reduced-motion override', 'theme.css stops the system\'s own motion; motion written outside it needs @media (prefers-reduced-motion: reduce) { transition-duration: var(--d-reduced) }', 'Motion');

  // 9 — markup: emoji, semantics, the floor
  for (const m of code.matchAll(/\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/gu)) add(m.index, 'error', 'emoji', m[0], 'no emoji in the interface: a word, or an icon from the set', 'Iconography');
  for (const m of code.matchAll(/<(div|span|li|td|p)\b[^>]*\bonclick\s*=/gi)) add(m.index, 'error', 'html-semantics', `<${m[1]} onclick>`, '<button type="button"> for an action, <a href> for navigation', 'Code conventions');
  for (const m of code.matchAll(/<a\b(?![^>]*\bhref\s*=)[^>]*>/gi)) add(m.index, 'warning', 'html-semantics', m[0].slice(0, 60), '<a> navigates and needs href; an action is a <button>', 'Code conventions');
  for (const m of code.matchAll(/<img\b(?![^>]*\balt\s*=)[^>]*>/gi)) add(m.index, 'error', 'floor', m[0].slice(0, 60), 'every image has alt; a decorative one carries alt=""', 'Floor');
  const labelled = /<label\b/i.test(code);
  for (const m of code.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)) {
    if (/type\s*=\s*["']?(hidden|submit|button|reset|image)/i.test(m[2]) || /aria-label(ledby)?\s*=/i.test(m[2]) || labelled) continue;
    add(m.index, 'error', 'floor', `<${m[1]}> with no <label>`, 'every control has a persistent <label class="label">; a placeholder is not a label', 'Floor');
  }

  out.sort((a, b) => a.line - b.line);
  const errors = out.filter((f) => f.severity === 'error').length;
  return {
    version: repo.version,
    summary: { errors, warnings: out.length - errors, lines: starts.length },
    findings: out,
    note: out.length ? 'Fix the errors with the token named, then run the check again.' : 'No finding. A clean scan is not a review: it cannot see layout, hierarchy or the choice of component.',
  };
}

module.exports = { check, tokens, nearest };
