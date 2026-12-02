// PB-15 batch A (owner approval 2026-12-02): the DS rules and values that the accessibility audit found failing.
// The sheets are read as text and parsed; contrast is computed from the token values, never typed here.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './_component-suite.js';
import { contrast } from './_foundations.js';

const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const tokensSrc = read('styles/tokens.css');
const componentsSrc = read('styles/components.css');
const design = read('DESIGN.md');
const html = read('skill/HTML.md');

/** Flat list of { sel, body, media } with @media nesting kept as the prelude. */
function parseRules(src, media = null) {
  const out = [];
  let depth = 0, start = 0, bodyStart = 0, prelude = '';
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === '{') { if (depth === 0) { prelude = src.slice(start, i).trim(); bodyStart = i + 1; } depth++; }
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        const body = src.slice(bodyStart, i);
        start = i + 1;
        if (/^@media/.test(prelude)) out.push(...parseRules(body, prelude));
        else if (!prelude.startsWith('@')) out.push({ sel: prelude, body, media });
      }
    } else if (ch === ';' && depth === 0) start = i + 1;
  }
  return out;
}
const tokenRules = parseRules(strip(tokensSrc));
const rules = parseRules(strip(componentsSrc));

const minWidth = (media) => (media ? +media.match(/min-width:\s*(\d+)px/)[1] : 0);
const decl = (body, prop) => {
  const all = [...body.matchAll(new RegExp(`(?:^|;|\\s)${prop}\\s*:\\s*([^;]+)`, 'g'))];
  return all.length ? all[all.length - 1][1].trim() : undefined;
};
const sels = (sel) => sel.split(',').map((s) => s.trim());

/** The value a property takes on a selector at a viewport width: last declaring rule in source order. */
function cascade(sel, prop, width) {
  let v;
  for (const r of rules) {
    if (!sels(r.sel).includes(sel) || width < minWidth(r.media)) continue;
    const d = decl(r.body, prop);
    if (d !== undefined) v = d;
  }
  return v;
}
/** A token at a width, followed down its var() aliases to a literal. */
function token(name, width) {
  let v;
  for (const r of tokenRules) {
    if (!sels(r.sel).includes(':root') || width < minWidth(r.media)) continue;
    const d = decl(r.body, name);
    if (d !== undefined) v = d;
  }
  const alias = v?.match(/^var\(\s*(--[a-z0-9-]+)\s*\)$/);
  return alias ? token(alias[1], width) : v;
}
const resolve = (value, width) => {
  const alias = value.match(/^var\(\s*(--[a-z0-9-]+)\s*\)$/);
  return alias ? token(alias[1], width) : value;
};
const px = (value, width) => parseFloat(resolve(value, width));

const WIDTHS = [375, 699, 700, 1023, 1024, 1440];
/** WCAG 1.4.3 large text: 24px, or 18.66px bold. */
const isLarge = (size, weight) => size >= 24 || (size >= 18.66 && weight >= 700);

describe('on-accent buttons keep the ink-on-accent text on hover and focus (1)', () => {
  const states = rules.filter((r) => sels(r.sel).some((s) => s.includes('.on-accent') && /:(hover|focus|active)(?!-)/.test(s)));

  it('the sheet has the on-accent state rules', () => {
    expect(states.length).toBeGreaterThanOrEqual(2);
  });

  it('every on-accent hover, focus and active rule sets the text to --ink-on-accent', () => {
    for (const r of states) {
      const c = decl(r.body, 'color');
      expect(c, r.sel).toBe('var(--ink-on-accent)');
    }
  });

  it('that text reads at 4.5:1 on the accent', () => {
    expect(contrast(token('--ink-on-accent', 375), token('--accent', 375))).toBeGreaterThanOrEqual(4.5);
  });

  it('DESIGN.md: the state row names --ink-on-accent for hover and focus, and records the exception', () => {
    const row = design.split('\n').find((l) => l.startsWith('| `.btn-primary.on-accent` | hover · focus'));
    expect(row.split('|')[5]).toContain('`--ink-on-accent`');
    expect(design).toMatch(/On an accent surface, hover and focus keep[^\n]*`--ink-on-accent`[^\n]*3\.35 : 1[^\n]*owner approval 2026-12-02/);
  });
});

describe('the footer lead and the gallery title are large text (2, 3)', () => {
  it.each(WIDTHS)('.footer-brand-lead at %ipx is ≥24px, light colour kept', (w) => {
    expect(isLarge(px(cascade('.footer-brand-lead', 'font-size', w), w), +cascade('.footer-brand-lead', 'font-weight', w))).toBe(true);
    expect(cascade('.footer-brand-lead', 'color', w)).toBe('var(--ink)');
  });

  it.each(WIDTHS)('.card-gallery-title at %ipx is large text, accent kept', (w) => {
    const size = px(cascade('.card-gallery-title', 'font-size', w), w);
    expect(isLarge(size, +cascade('.card-gallery-title', 'font-weight', w)), `${size}px`).toBe(true);
    expect(cascade('.card-gallery-title', 'color', w)).toBe('var(--accent)');
  });

  it('both sizes come from the type scale', () => {
    for (const s of ['.footer-brand-lead', '.card-gallery-title']) expect(cascade(s, 'font-size', 375)).toMatch(/^var\(--(t|font)-[a-z0-9-]+\)$/);
  });

  it('DESIGN.md no longer flags the footer lead as a failing pair', () => {
    const flagged = design.split('### Flagged warnings')[1].split('\n### ')[0];
    expect(flagged).not.toMatch(/`\.footer-brand-lead`/);
    const pairs = design.split('### Contrast pairs')[1].split('\n### ')[0];
    const row = pairs.split('\n').find((l) => l.includes('footer brand'));
    expect(row).toMatch(/pass \(large\)/);
    expect(row).not.toMatch(/flagged/);
  });
});

describe('--danger reaches 4.5:1 on every surface it is used on (4)', () => {
  const hex = (n) => token(n, 375);
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const toHex = (c) => '#' + c.map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
  const ground = hex('--ground');
  const wash = +token('--tint-faint', 375);
  const alertBg = toHex(rgb(ground).map((g, i) => g * (1 - wash) + rgb(hex('--accent'))[i] * wash));
  const surfaces = { ground, 'toast background (--ground)': hex('--ground'), 'field (transparent on --ground)': ground, 'alert background (--accent at --tint-faint)': alertBg };

  it('--danger resolves to a colour', () => {
    expect(hex('--danger')).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it.each(Object.entries(surfaces))('on the %s', (_name, bg) => {
    expect(contrast(hex('--danger'), bg)).toBeGreaterThanOrEqual(4.5);
  });

  it('every surface the sheet paints under --danger text is in the list above', () => {
    const danger = rules.filter((r) => decl(r.body, 'color') === 'var(--danger)');
    expect(danger.map((r) => r.sel)).toEqual(['.help.is-error', '.alert-danger .alert-title', '.toast-danger .alert-title']);
    expect(decl(rules.find((r) => r.sel === '.alert-danger').body, 'background-color')).toBe('rgb(var(--accent-rgb) / var(--tint-faint))');
    expect(decl(rules.find((r) => r.sel === '.toast').body, 'background-color')).toBe('var(--ground)');
  });

  it('only the token changed: the red ramp keeps its values', () => {
    expect(hex('--vermilion-700')).toBe('#ff1200');
    expect(hex('--accent-deep')).toBe('#ff1200');
  });

  it('DESIGN.md changelog records the old and the new value; the front matter and the pair table agree', () => {
    const log = design.split('## Changelog')[1];
    expect(log).toMatch(/owner approval 2026-12-02[^\n]*`--danger` moves from `#ff1200`/i);
    expect(log).toContain(hex('--danger'));
    expect(design.split('---')[1]).toContain(`danger: "${hex('--danger').toUpperCase()}"`);
    const row = design.split('\n').find((l) => l.startsWith('| `--danger` on `--ground`') && l.includes(' : 1 |'));
    expect(row).toMatch(/\| pass/);
  });
});

describe('hit areas of small targets (5, 6)', () => {
  const group = ['.chip-dismiss', '.chip', '.btn', '.btn-round', '.nav-toggle', '.nav-lang', '.footer-social-link', '.footer-link', '.footer-legal a', '.switch', '.check-option', '.radio-option'];
  const where = (r) => r.sel.match(/^:where\(([^)]*)\)(::before)?$/);
  const inGroup = (r) => (where(r) ? sels(where(r)[1]) : []);
  const anchor = rules.find((r) => where(r) && !where(r)[2]);
  const before = rules.filter((r) => where(r)?.[2] && !r.media);
  const beforeMd = rules.filter((r) => where(r)?.[2] && r.media);

  it('the group is positioned, at zero specificity, so a rule that positions a target still wins', () => {
    expect(anchor, ':where(…) { position: relative }').toBeTruthy();
    expect(decl(anchor.body, 'position')).toBe('relative');
  });

  it.each(group)('%s has the invisible hit area', (s) => {
    expect(inGroup(anchor)).toContain(s);
    expect(before.length).toBe(1);
    expect(inGroup(before[0])).toContain(s);
    expect(beforeMd.length).toBe(1);
    expect(inGroup(beforeMd[0])).toContain(s);
  });

  it('below the tablet width the area is at least --nav-size square, from it at least --s-6', () => {
    const b = before[0].body;
    expect(decl(b, 'content')).toBe('""');
    expect(decl(b, 'position')).toBe('absolute');
    expect(decl(b, 'width')).toBe('max(100%, var(--nav-size))');
    expect(decl(b, 'height')).toBe('max(100%, var(--nav-size))');
    expect(minWidth(beforeMd[0].media)).toBe(700);
    expect(decl(beforeMd[0].body, 'width')).toBe('max(100%, var(--s-6))');
    expect(decl(beforeMd[0].body, 'height')).toBe('max(100%, var(--s-6))');
    expect(token('--nav-size', 375)).toBe('44px');
    expect(token('--s-6', 375)).toBe('1.5rem');
  });

  it('the area is centred on the target and takes no layout space', () => {
    const b = before[0].body;
    expect(decl(b, 'inset')).toBe('50% auto auto 50%');
    expect(decl(b, 'translate')).toBe('-50% -50%');
  });

  it('the search input and the slider are boxes of their own, at least --nav-size high, without changing the bar or the track', () => {
    expect(decl(rules.find((r) => r.sel === '.search-input').body, 'min-height')).toBe('var(--nav-size)');
    expect(decl(rules.find((r) => r.sel === '.search-input').body, 'box-sizing')).toBe('border-box');
    expect(decl(rules.find((r) => r.sel === '.slider-input').body, 'height')).toBe('var(--nav-size)');
    expect(decl(rules.find((r) => r.sel === '.slider-input').body, 'margin-block')).toBe('calc((var(--s-8) - var(--nav-size)) / 2)');
  });

  it('DESIGN.md records the rule, and the small-targets flag no longer names the chip dismiss', () => {
    expect(design).toMatch(/### Hit areas/);
    expect(design.split('### Hit areas')[1].split('\n### ')[0]).toMatch(/2\.5\.8[\s\S]*owner approval 2026-12-02/);
    const flagged = design.split('### Flagged warnings')[1].split('\n### ')[0];
    expect(flagged).not.toMatch(/`\.chip-dismiss`/);
  });
});

describe('pagination wraps at 320px (9)', () => {
  it('the list wraps', () => {
    expect(decl(rules.find((r) => r.sel === '.pagination-list').body, 'flex-wrap')).toBe('wrap');
  });
});

describe('the language button is a disclosure, not a menu (10)', () => {
  it('skill/HTML.md has no aria-haspopup on .nav-lang', () => {
    const line = html.split('\n').find((l) => l.includes('class="nav-lang"'));
    expect(line).toBeTruthy();
    expect(line).not.toContain('aria-haspopup');
  });
  it('DESIGN.md has none either', () => {
    expect(design.split('\n').filter((l) => l.includes('class="nav-lang"')).join('')).not.toContain('aria-haspopup');
  });
});

describe('the textarea counter does not announce every keystroke (11)', () => {
  it('the visible count has no aria-live in DESIGN.md and skill/HTML.md; a separate status part has', () => {
    for (const [name, src] of [['DESIGN.md', design], ['skill/HTML.md', html]]) {
      const count = src.split('\n').find((l) => l.includes('class="textarea-count"'));
      expect(count, name).toBeTruthy();
      expect(count, name).not.toContain('aria-live');
      expect(src, name).toMatch(/<span class="textarea-status" aria-live="polite"><\/span>/);
    }
  });
  it('.textarea-status is a registered part, hidden visually with tokens only', () => {
    expect(design).toMatch(/`\.textarea-count` `\.is-full`[^|]*`\.textarea-status`/);
    const r = rules.find((x) => x.sel === '.textarea-status');
    expect(r).toBeTruthy();
    expect(decl(r.body, 'position')).toBe('absolute');
    expect(decl(r.body, 'clip-path')).toBe('inset(50%)');
    expect(decl(r.body, 'width')).toBe('var(--bw-1)');
  });
});

describe('the crawler links carry the h3 role (12)', () => {
  it('skill/HTML.md and DESIGN.md show the links and the connective with .h3', () => {
    for (const [name, src] of [['DESIGN.md', design], ['skill/HTML.md', html]]) {
      const line = src.split('\n').find((l) => l.includes('class="crawler-links"'));
      expect(line, name).toContain('<a class="crawler-link h3" href="/process">');
      expect(line, name).toContain('<span class="h3">or</span>');
      expect(line, name).toContain('<a class="crawler-link h3" href="/contact">');
    }
  });
  it('DESIGN.md no longer calls the crawler links flagged', () => {
    const rule = design.split('\n').find((l) => l.startsWith('- `.crawler-links`'));
    expect(rule).toMatch(/`\.h3`/);
    expect(rule).not.toMatch(/flagged/);
    const known = design.split('### Contrast pairs')[1].split('\n### ')[0];
    expect(known.split('\n').find((l) => l.includes('`.crawler-link`'))).toMatch(/pass \(large\)/);
  });
  it.each([700, 1024])('the h3 role is large text at %ipx, where the hover layer exists', (w) => {
    expect(isLarge(px(cascade('.h3', 'font-size', w), w), +cascade('.h3', 'font-weight', w))).toBe(true);
  });
});

describe('the drawer fits the viewport (13)', () => {
  it('.drawer sets max-width: 100%, against the browser cap on a modal dialog', () => {
    expect(decl(rules.find((r) => r.sel === '.drawer').body, 'max-width')).toBe('100%');
  });
  it('the comment names the width as --s-72 + --s-16', () => {
    expect(componentsSrc).toMatch(/at most --s-72 \+ --s-16 wide/);
    expect(componentsSrc).not.toMatch(/at most --s-72 wide/);
  });
});

describe('.is-centered wording names only .h1 (20)', () => {
  it('DESIGN.md and components.css say that only .h1 sets its own start alignment', () => {
    expect(design).toMatch(/only `\.h1` sets its own start alignment/);
    expect(design).not.toMatch(/the type roles set their own start alignment/);
    expect(componentsSrc).toMatch(/only \.h1 sets text-align: start on itself/);
    expect(componentsSrc).not.toMatch(/the type roles set text-align: start/);
  });
  it('and it is true: no other type role sets text-align', () => {
    for (const s of ['.h2', '.h3', '.lead', '.text', '.kicker']) expect(cascade(s, 'text-align', 375), s).toBeUndefined();
    expect(cascade('.h1', 'text-align', 375)).toBe('start');
  });
});
