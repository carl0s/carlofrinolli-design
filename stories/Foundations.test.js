// Fondamenta/*: every token and type role of the DS is on its page, values come from the tokens,
// the documented contrast pairs hold, and the pages pass axe and the DS gates.
import { describe, it, expect, beforeEach, beforeAll } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import axe from 'axe-core';
import tokensCss from '../styles/tokens.css?raw';
import designMd from '../DESIGN.md?raw';
import componentsCss from '../styles/components.css?raw';
import { esc } from './_foundations.js';
import * as colori from './Colori.stories.js';
import * as tipografia from './Tipografia.stories.js';
import * as spazi from './Spazi.stories.js';
import * as raggi from './Raggi.stories.js';
import * as focus from './Focus.stories.js';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const core = require('../api/_mcp/core');
const compliance = require('../api/_mcp/compliance');

const pages = { colori, tipografia, spazi, raggi, focus };
const titles = {
  colori: 'Fondamenta/Colori', tipografia: 'Fondamenta/Tipografia', spazi: 'Fondamenta/Spazi',
  raggi: 'Fondamenta/Raggi', focus: 'Fondamenta/Focus',
};

// ---- the token source, parsed here on its own (not through the stories' helper) ----
const decl = new Map();
for (const m of tokensCss.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
  if (!decl.has(m[1])) decl.set(m[1], m[2].trim());
}
const resolve = (name, seen = new Set()) => {
  let v = decl.get(name);
  if (v === undefined || seen.has(name)) return undefined;
  seen.add(name);
  // substitute every var(--x) with the value it resolves to, as the browser does
  return v.replace(/var\(\s*(--[a-z0-9-]+)\s*\)/g, (_, n) => resolve(n, new Set(seen)) ?? `var(${n})`);
};
const all = [...decl.keys()];
const isHex = (v) => /^#[0-9a-f]{3,8}$/i.test(v ?? '');
// Every custom property of tokens.css is a colour token unless it sits in this allow-list of
// non-visual families (each prefix is a family that is not a colour). Written here, not derived
// from the stories' filter: a new colour token must show up on Colori, a new family must be listed.
const NOT_COLOUR = [
  /-rgb$/,                                   // triplet twins of a colour: the colour itself is the token
  /^--font-/, /^--t-/, /^--fw-/, /^--lh-/, /^--tr-/,   // type: faces, sizes, weights, leading, tracking
  /^--s-/,                                   // space (Spazi)
  /^--r-/,                                   // radius (Raggi)
  /^--focus-/,                               // focus (Focus)
  /^--bw-/, /^--sh-/, /^--blur-/,            // border width, shadow, blur
  /^--d-/, /^--ease-/, /^--transition-/,     // motion
  /^--z-/,                                   // stacking
  /^--tint-/, /^--opacity-disabled$/,        // alpha numbers, not colours
  /^--content-max/, /^--col-/, /^--bp-/, /^--nav-size$/,   // layout measures
  /^--icon-/, /^--sw$/, /^--slider-fill$/,   // an icon url, the swatch hook, a slider share
];
const colourTokens = all.filter((n) => !NOT_COLOUR.some((re) => re.test(n)));
const spaceTokens = all.filter((n) => n.startsWith('--s-'));
const radiusTokens = all.filter((n) => n.startsWith('--r-'));
const focusTokens = all.filter((n) => n.startsWith('--focus-'));

// ---- DESIGN.md ----
const typeRoleRow = designMd.split('\n').find((l) => l.startsWith('| Type roles |'));
const typeRoleClasses = [...typeRoleRow.split('|')[2].matchAll(/`\.([a-zA-Z][\w-]*)`/g)].map((m) => m[1]);
const pairSection = designMd.split('### Contrast pairs')[1].split('\n### ')[0];
const docPairs = pairSection.split('\n').map((l) => l.split('|').map((s) => s.trim()))
  .filter((c) => c.length >= 6 && /^`--/.test(c[1]))
  .map((c) => {
    const [fg, bg] = [...c[1].matchAll(/`(--[a-z0-9-]+)`/g)].map((m) => m[1]);
    return { fg, bg, nonText: /non-text/.test(c[1]), ratio: parseFloat(c[2]), aa: c[4].replace(/\*\*/g, '') };
  });

// ---- WCAG 2.x, written again here: the test does not trust the stories' formula ----
const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (hex) => {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((x) => x + x).join('');
  const [r, g, b] = [0, 2, 4].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratioOf = (fg, bg) => {
  const [a, b] = [lum(resolve(fg)), lum(resolve(bg))].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
};
// what the DS says passes: normal text 4.5, large text / UI edges 3, no claim
const floorOf = ({ aa, nonText }) => {
  if (/^pass/.test(aa)) return nonText ? 3 : 4.5;
  if (/pass \([^)]*(large|edges)/.test(aa)) return 3;
  return null;
};
const violations = (pairs) => pairs.filter((p) => {
  const f = floorOf(p);
  return f !== null && ratioOf(p.fg, p.bg) < f;
});

// ---- mounting ----
function mount(page, name) {
  const story = pages[page][name];
  const meta = pages[page].default;
  const canvas = document.createElement('div');
  document.body.replaceChildren(canvas);
  const out = (story.render ?? meta.render)({ ...meta.args, ...story.args }, { canvasElement: canvas });
  if (typeof out === 'string') canvas.innerHTML = out; else canvas.append(out);
  return { story, canvas };
}
async function mountPlayed(page, name) {
  const m = mount(page, name);
  const play = m.story.play ?? pages[page].default.play;
  if (play) await play({ canvasElement: m.canvas });
  return m;
}
const storyNames = (page) => Object.keys(pages[page]).filter((k) => k !== 'default');
const everyStory = Object.keys(pages).flatMap((p) => storyNames(p).map((n) => [p, n]));
const pageText = (page) => storyNames(page).map((n) => mount(page, n).canvas.innerHTML).join('\n');

beforeAll(() => {
  // jsdom does not resolve custom properties through var(): hand the root the values a browser
  // would compute from tokens.css, so the stories' own getComputedStyle read is what is tested.
  for (const n of all) {
    const v = resolve(n);
    if (v !== undefined) document.documentElement.style.setProperty(n, v);
  }
});
beforeEach(() => { document.body.replaceChildren(); });

describe('Fondamenta: structure', () => {
  it.each(Object.keys(pages))('%s has the right title and at least one story', (p) => {
    expect(pages[p].default.title).toBe(titles[p]);
    expect(storyNames(p).length).toBeGreaterThan(0);
  });
});

describe('Fondamenta: every token is on its page', () => {
  it('the token source has tokens to check', () => {
    expect(colourTokens.length).toBeGreaterThan(30);
    expect(colourTokens).toContain('--gradient-accent');
    expect(colourTokens).toContain('--transparent');
    expect(spaceTokens.length).toBeGreaterThan(20);
    expect(radiusTokens.length).toBe(8);
    expect(focusTokens.length).toBe(3);
  });

  it.each([
    ['colori', () => colourTokens],
    ['spazi', () => spaceTokens],
    ['raggi', () => radiusTokens],
    ['focus', () => focusTokens],
  ])('%s lists its tokens by name and as var(--token)', (p, list) => {
    const html = pageText(p);
    for (const t of list()) {
      expect(html, `${t} name`).toContain(`>${t}<`);
      expect(html, `${t} var()`).toContain(`var(${t})`);
    }
  });

  it('the hex shown is the one the browser resolves from the token, read at runtime', async () => {
    for (const n of storyNames('colori')) {
      const { canvas } = await mountPlayed('colori', n);
      for (const el of canvas.querySelectorAll('[data-read]')) {
        expect(el.textContent, el.dataset.read).toBe(resolve(el.dataset.read));
      }
    }
    const { canvas } = await mountPlayed('colori', 'Rampe');
    const ground = canvas.querySelector('[data-read="--abyss-500"]');
    expect(ground.textContent).toMatch(/^#[0-9a-f]{3,8}$/i);
  });

  it('no story source types a hex, a px, a rem or a ms value', async () => {
    const files = import.meta.glob(['./Colori.stories.js', './Tipografia.stories.js', './Spazi.stories.js',
      './Raggi.stories.js', './Focus.stories.js', './_foundations.js'], { query: '?raw', import: 'default' });
    for (const [file, load] of Object.entries(files)) {
      const src = (await load()).replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
      expect(src, file).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
      expect(src, file).not.toMatch(/\d(px|rem|ms)\b/);
    }
  });
});

describe('Fondamenta/Tipografia: the type roles of DESIGN.md', () => {
  it('the registry row lists roles', () => {
    expect(typeRoleClasses).toContain('h1');
    expect(typeRoleClasses.length).toBeGreaterThan(20);
  });

  it('every role class has a sample that carries it', () => {
    const html = storyNames('tipografia').map((n) => mount('tipografia', n).canvas);
    for (const c of typeRoleClasses) {
      const hit = html.some((cv) => cv.querySelector(`.${c}`));
      expect(hit, `.${c}`).toBe(true);
    }
  });

  it('a modifier is shown on a role that components.css gives it to', () => {
    const cv = storyNames('tipografia').map((n) => mount('tipografia', n).canvas);
    for (const c of typeRoleClasses.filter((x) => x.startsWith('is-'))) {
      const el = cv.map((x) => x.querySelector(`.${c}`)).find(Boolean);
      const base = [...el.classList].find((k) => k !== c);
      expect(componentsCss, `.${base}.${c}`).toMatch(new RegExp(`\\.${base}\\.${c}(?![\\w-])`));
    }
  });

  it('each sample reads its size, leading, tracking and weight from the class', async () => {
    const { canvas } = await mountPlayed('tipografia', storyNames('tipografia')[0]);
    const reads = canvas.querySelectorAll('[data-measure]');
    expect(reads.length).toBeGreaterThan(0);
    for (const r of reads) expect(r.dataset.measure).toBe('font-size line-height letter-spacing font-weight');
  });
});

describe('Fondamenta/Colori: documented contrast pairs', () => {
  it('DESIGN.md documents pairs', () => {
    expect(docPairs.length).toBeGreaterThan(10);
  });

  it('the page lists every documented pair with a ratio computed from the token values', async () => {
    const cv = [];
    for (const n of storyNames('colori')) cv.push((await mountPlayed('colori', n)).canvas);
    const rows = cv.flatMap((c) => [...c.querySelectorAll('tr[data-fg]')]);
    expect(rows.length).toBe(docPairs.length);
    docPairs.forEach((p, i) => {
      const row = rows[i];
      expect([row.dataset.fg, row.dataset.bg], `row ${i}`).toEqual([p.fg, p.bg]);
      expect(row.textContent).toContain(`var(${p.fg})`);
      expect(row.textContent).toContain(`var(${p.bg})`);
      const shown = row.querySelector('[data-ratio]').textContent;
      expect(shown, `${p.fg} on ${p.bg}`).toBe(`${ratioOf(p.fg, p.bg).toFixed(2)} : 1`);
    });
  });

  it('the documented ratios match the ones computed from tokens.css', () => {
    for (const p of docPairs) {
      expect(Math.abs(ratioOf(p.fg, p.bg) - p.ratio), `${p.fg} on ${p.bg}`).toBeLessThan(0.011);
    }
  });

  it('every pair documented as passing reaches 4.5:1 (3:1 for large text and UI)', () => {
    expect(violations(docPairs).map((p) => `${p.fg} on ${p.bg} ${ratioOf(p.fg, p.bg).toFixed(2)} < ${floorOf(p)}`)).toEqual([]);
  });

  it('the check does fail a pair documented as passing that is under the floor', () => {
    const bad = [{ fg: '--ink-faint', bg: '--ground', nonText: false, aa: 'pass' }];
    expect(violations(bad)).toHaveLength(1);
    const largeOk = [{ fg: '--accent-deep', bg: '--ground', nonText: false, aa: 'fail (normal) · pass (large)' }];
    expect(violations(largeOk)).toHaveLength(0);
  });
});

describe('Fondamenta: review fixes', () => {
  it('Tipografia measures the role element, not the tile around it', async () => {
    const st = document.createElement('style');
    st.textContent = '[data-sample]{font-size:10px;font-weight:100} .h1{font-size:77px;font-weight:700}';
    document.head.append(st);
    try {
      const { canvas } = await mountPlayed('tipografia', 'Ruoli');
      const read = canvas.querySelector('[data-sample]:has(.h1) [data-measure]').textContent;
      expect(read).toContain('font-size 77px');
      expect(read).not.toContain('10px');
    } finally { st.remove(); }
  });

  it('every is-* role is rendered on a base role taken from components.css', () => {
    const { canvas } = mount('tipografia', 'Ruoli');
    for (const c of typeRoleClasses.filter((x) => x.startsWith('is-'))) {
      const el = canvas.querySelector(`.${c}`);
      expect(el.classList.length, `.${c}`).toBeGreaterThan(1);
    }
  });

  it('values are read again when the viewport resizes', async () => {
    const { canvas } = await mountPlayed('spazi', 'Scala');
    const el = canvas.querySelector('[data-read="--s-4"]');
    const before = el.textContent;
    document.documentElement.style.setProperty('--s-4', '99rem');
    window.dispatchEvent(new Event('resize'));
    expect(el.textContent).toBe('99rem');
    document.documentElement.style.setProperty('--s-4', before);
    window.dispatchEvent(new Event('resize'));
    expect(el.textContent).toBe(before);
  });

  it('a pair that contradicts its documented claim is visible on the page', async () => {
    const { canvas } = await mountPlayed('colori', 'Contrasto');
    const row = canvas.querySelector('tr[data-fg="--ink"][data-bg="--ground"] [data-verdict]');
    expect(row.textContent).not.toMatch(/contraddice/);
    document.documentElement.style.setProperty('--ink', resolve('--ground'));
    window.dispatchEvent(new Event('resize'));
    expect(row.textContent).toMatch(/contraddice/);
    document.documentElement.style.setProperty('--ink', resolve('--ink'));
  });

  // DESIGN.md has no "<" in its contrast table, so the page can't show whether text is escaped: esc() is tested directly
  it('esc() turns markup in documented text into text, and & first so an entity is not read twice', () => {
    const probe = '<img src=x onerror=alert(1)>';
    const out = esc(probe);
    expect(out).not.toContain('<');
    const box = document.createElement('div');
    box.innerHTML = `<td>${out}</td>`;
    expect(box.querySelector('img')).toBeNull();
    expect(box.textContent).toBe(probe);
    expect(esc('a &lt; b')).toBe('a &amp;lt; b');
  });

  it('every ramp family of tokens.css has its own group on Colori', () => {
    const { canvas } = mount('colori', 'Rampe');
    const fams = new Set(all.filter((n) => /^--[a-z]+-\d{3}$/.test(n) && isHex(decl.get(n))).map((n) => n.match(/^--([a-z]+)-/)[1]));
    expect(fams.size).toBeGreaterThanOrEqual(5);
    for (const f of fams) expect(canvas.querySelector(`#ramp-${f}`), f).not.toBeNull();
  });
});

describe('Fondamenta: accessibility and DS gates', () => {
  it.each(everyStory)('%s / %s has no axe violations', async (p, n) => {
    await mountPlayed(p, n);
    // jsdom has no layout or computed colours: contrast is covered by the pair test and verify-ds.py check e
    const r = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } });
    expect(r.violations.map((v) => v.id)).toEqual([]);
  });

  it('markup carries only classes, tokens and token-only inline styles', () => {
    for (const [p, n] of everyStory) {
      const { canvas } = mount(p, n);
      const html = canvas.innerHTML;
      expect(html, `${p}/${n}`).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      expect(html, `${p}/${n}`).not.toMatch(/\d(px|rem|ms)\b/i);
      for (const el of canvas.querySelectorAll('[style]')) {
        for (const d of el.getAttribute('style').split(';').map((s) => s.trim()).filter(Boolean)) {
          expect(d, `${p}/${n} style`).toMatch(/^[a-z-]+\s*:\s*var\(--[a-z0-9-]+\)$|^--sw\s*:\s*var\(--[a-z0-9-]+\)$/);
        }
      }
    }
  });

  it('markup passes the DS compliance check', () => {
    const repo = core.load(ROOT);
    for (const [p, n] of everyStory) {
      const { canvas } = mount(p, n);
      const res = compliance.check(repo, canvas.innerHTML);
      expect(res.findings.filter((f) => f.severity === 'error'), `${p}/${n}`).toEqual([]);
    }
  });

  it('Focus: the elements shown take focus when the story plays', async () => {
    const target = 'Anello';
    expect(pages.focus[target]).toBeTruthy();
    const { canvas } = mount('focus', target);
    await pages.focus[target].play({ canvasElement: canvas });
    expect(canvas.contains(document.activeElement)).toBe(true);
    expect(document.activeElement).not.toBe(document.body);
  });

  it('verify-ds.py passes', () => {
    const out = execFileSync('python3', ['verify-ds.py'], { cwd: ROOT, encoding: 'utf8' });
    expect(out).toMatch(/6 of 6 checks pass/);
  });
});
