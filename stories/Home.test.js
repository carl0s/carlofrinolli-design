// Pattern/Home: the home page built from DS components only, with the fixes of the 2026-12-02 audit (C1-C3, I1-I11).
// jsdom reads a style sheet without the widths: _media.js cuts the DS sheets to the width under test (375, 1440), then the
// computed size, weight, colour and line-height of the real elements are read.
import { describe, it, expect } from 'vitest';
import * as stories from './Home.stories.js';
import preview from '../.storybook/preview.js';
import { componentSuite, mounter } from './_component-suite.js';
import { atWidth, contrast, isLarge, textElements, rgba } from './_media.js';
import { declared, resolveDeclared } from './_foundations.js';

const names = ['Hero', 'Strip', 'StripLinks', 'CaseStudies', 'AboutMe', 'Footer', 'CookieNotice', 'FullPage'];
componentSuite({
  title: 'Pattern/Home', stories, names,
  rows: ['Rotator', 'Crawler', 'Button', 'Button · round (Icon only)', 'Card · gallery', 'Footer', 'Notice bar', 'Containers (rules)'],
});

const mount = mounter(stories);
/** Mounts a story with the DS sheets cut to `width`, runs fn on its canvas, cleans up. */
const at = (width, name, fn) => {
  const off = atWidth(width);
  try { fn(mount(name).canvas); } finally { off(); }
};
const px = (n) => parseFloat(getComputedStyle(n).fontSize);
const weight = (n) => Number(getComputedStyle(n).fontWeight);
const INK = [252, 252, 252];
const ACCENT = [255, 69, 0];
const GROUND = [1, 29, 34];
const rgbOf = (n, prop) => rgba(getComputedStyle(n)[prop]).slice(0, 3);

describe('Pattern/Home: structure', () => {
  it('is one group: a story per section and one full page, each on a reference width of the viewport tool', () => {
    expect(stories.default.title).toBe('Pattern/Home');
    for (const n of names) {
      const key = stories[n].globals.viewport.value;
      expect(Object.keys(preview.parameters.viewport.options), n).toContain(key);
    }
  });

  it('invents nothing the live home does not say: no Loquis anywhere on the pages', () => {
    for (const n of names) expect(mount(n).canvas.textContent, n).not.toMatch(/loquis/i);
  });

  it('the full page is the sections in the order of the home: hero, strip, about me, design leader, case studies, footer, cookie notice', () => {
    const c = mount('FullPage').canvas;
    expect(c.querySelector('h1.h1').textContent).toBe('Carlo Frinolli');
    const order = ['.section-hero', '.crawler', 'a.btn-lg', '.card-grid', 'footer.footer', '.notice'];
    const all = [...c.querySelectorAll('*')];
    const pos = order.map((sel) => all.indexOf(c.querySelector(sel)));
    expect(pos.every((p) => p >= 0)).toBe(true);
    expect(pos).toEqual([...pos].sort((x, y) => x - y));
    expect(c.querySelectorAll('h2').length).toBeGreaterThanOrEqual(3);
  });
});

describe('C1: the strip links stay light on the accent and are large text', () => {
  it.each([700, 1024, 1440])('at %i the links and their connective are >= 24px or 18.66px bold, light, 3:1 or more', (w) => {
    at(w, 'Strip', (c) => {
      const parts = [...c.querySelectorAll('.crawler-links a, .crawler-links span')];
      expect(parts.length).toBe(3);
      for (const n of parts) {
        expect(rgbOf(n, 'color'), n.textContent).toEqual(INK);
        expect(rgbOf(c.querySelector('.crawler-hover'), 'backgroundColor')).toEqual(ACCENT);
        expect(isLarge(n), `${n.textContent}: ${px(n)}px ${weight(n)}`).toBe(true);
        expect(contrast(n), n.textContent).toBeGreaterThanOrEqual(3);
      }
    });
  });

  it('the roles are the DS type scale: the h3 role (--t-h3 .. --t-h3-lg, 700), no value of its own', () => {
    const c = mount('Strip').canvas;
    for (const n of c.querySelectorAll('.crawler-links a, .crawler-links span')) expect(n.classList.contains('h3'), n.textContent).toBe(true);
    expect(c.innerHTML).not.toMatch(/style=/);
  });
});

describe('C2: the case-study result text reaches AA on the raised surface', () => {
  it.each([375, 768, 1440])('at %i every text of a card is 4.5:1 or large text at 3:1', (w) => {
    at(w, 'CaseStudies', (c) => {
      const leads = c.querySelectorAll('.card-gallery-lead');
      expect(leads.length).toBeGreaterThanOrEqual(3);
      for (const n of textElements(c.querySelector('.card-grid'))) {
        const r = contrast(n);
        expect(r, `${n.textContent}: ${r.toFixed(2)}`).toBeGreaterThanOrEqual(isLarge(n) ? 3 : 4.5);
      }
    });
  });

  it('the pair is the existing one: ink on --surface-raised (12.96:1 on the ground), not the accent', () => {
    at(375, 'CaseStudies', (c) => {
      const lead = c.querySelector('.card-gallery-lead');
      expect(rgbOf(lead, 'color')).toEqual(INK);
      expect(contrast(lead)).toBeGreaterThan(12);
      expect(c.querySelector('.card-gallery-title')).toBeNull();
    });
  });

  it('shows why the tile has no title: a note, as a small muted paragraph', () => {
    const n = mount('CaseStudies').canvas.querySelector('p[data-note]');
    expect(n.className).toBe('text-small text-muted');
    expect(n.textContent).toMatch(/card-gallery-title/);
  });
});

describe('C3 and I1-I3: the About me button is the DS button', () => {
  const button = (c) => c.querySelector('a.btn');
  it('is .btn .btn-primary .btn-lg and nothing else: no override of padding, spacing, line height or colour', () => {
    const b = button(mount('AboutMe').canvas);
    expect([...b.classList].sort()).toEqual(['btn', 'btn-lg', 'btn-primary']);
    expect(b.hasAttribute('style')).toBe(false);
    expect(b.textContent.trim()).toBe('May I help?');
  });

  it.each([375, 1440])('at %i the keyboard focus inverts the fill: the accent fill, the ground text', (w) => {
    at(w, 'AboutMe', (c) => {
      const b = button(c);
      expect(rgbOf(b, 'color')).toEqual(ACCENT);
      expect(rgba(getComputedStyle(b).backgroundColor)[3]).toBe(0);
      b.focus();
      expect(document.activeElement).toBe(b);
      expect(rgbOf(b, 'backgroundColor')).toEqual(ACCENT);
      expect(rgbOf(b, 'color')).toEqual(GROUND);
    });
  });

  it('the arrow is in the button, as in every DS button', () => {
    expect(button(mount('AboutMe').canvas).querySelector(':scope > svg[aria-hidden="true"]')).not.toBeNull();
  });
});

describe('I5-I8: one role, one value', () => {
  const sizes = (nodes) => [...new Set([...nodes].map((n) => `${px(n)}/${weight(n)}`))];
  it.each([375, 1440])('at %i every h2 is .h2: one size, bold', (w) => {
    at(w, 'FullPage', (c) => {
      const h = c.querySelectorAll('h2:not(.notice-title)');
      expect(h.length).toBeGreaterThanOrEqual(3);
      for (const n of h) expect(n.className, n.textContent).toBe('h2');
      expect(sizes(h)).toHaveLength(1);
      expect(weight(h[0])).toBe(700);
    });
  });

  it.each([375, 1440])('at %i the two kickers are .kicker: one size, bold, one tracking', (w) => {
    at(w, 'FullPage', (c) => {
      const k = c.querySelectorAll('.kicker');
      expect(k.length).toBe(2);
      expect(sizes(k)).toHaveLength(1);
      expect(weight(k[0])).toBe(700);
      expect(new Set([...k].map((n) => getComputedStyle(n).letterSpacing)).size).toBe(1);
    });
  });

  it('the eyebrows are .eyebrow (Space Mono 400), not .eyebrow-mono and not light', () => {
    at(1440, 'FullPage', (c) => {
      const e = c.querySelectorAll('.eyebrow');
      expect(e.length).toBe(2);
      expect(c.querySelector('.eyebrow-mono')).toBeNull();
      for (const n of e) expect(weight(n)).toBe(400);
      expect(sizes(e)).toHaveLength(1);
    });
  });

  it.each([375, 1440])('at %i every lede is .lead: one size, one weight, one line height', (w) => {
    at(w, 'FullPage', (c) => {
      const l = c.querySelectorAll('.lead');
      expect(l.length).toBeGreaterThanOrEqual(4);
      expect(new Set([...l].map((n) => `${px(n)}/${weight(n)}/${getComputedStyle(n).lineHeight}`)).size).toBe(1);
      expect(weight(l[0])).toBe(w < 700 ? 500 : 300);
    });
  });
});

describe('I9: no carousel, no pause button of its own', () => {
  it('the case studies are a DS grid: no button, no off-token fill; a note says where the pause would come from', () => {
    const c = mount('CaseStudies').canvas;
    expect(c.querySelector('button')).toBeNull();
    expect(c.querySelector('[data-note]').textContent).toMatch(/carousel/i);
  });
});

describe('I11: line heights are on the scale', () => {
  const scale = new Set([...declared].filter(([k]) => /^--lh-/.test(k)).map(([k]) => Number(resolveDeclared(k))));
  it.each([375, 1440])('at %i every text sets a DS line-height token', (w) => {
    at(w, 'FullPage', (c) => {
      let checked = 0;
      for (const n of textElements(c)) {
        if (n.closest('svg')) continue;
        checked++;
        const lh = getComputedStyle(n).lineHeight;
        const v = /px$/.test(lh) ? parseFloat(lh) / px(n) : Number(lh);
        expect(scale.has(Math.round(v * 1000) / 1000) || scale.has(v), `${n.className || n.tagName}: ${lh} (${v})`).toBe(true);
      }
      expect(checked).toBeGreaterThan(20);
    });
  });
});

// DESIGN.md § Accessibility, flagged (the owner, 2026-10-23): the footer brand's first line is bone on the accent, 3.35 : 1, as the reference draws it.
// It belongs to the DS footer, not to this page, and is the only text left under AA; the strip links, flagged with it, are fixed by C1.
const FLAGGED = '.footer-brand-lead';
describe('contrast of every text on every page', () => {
  it.each(names.flatMap((n) => [[n, 375], [n, 1440]]))('%s at %i: 4.5:1, or 3:1 for large text', (name, w) => {
    at(w, name, (c) => {
      for (const n of textElements(c)) {
        if (n.closest('svg, [data-note]')) continue;
        const r = contrast(n);
        if (n.matches(FLAGGED)) { expect(r).toBeCloseTo(3.35, 1); continue; }
        expect(r, `${n.className || n.tagName} "${n.textContent.slice(0, 30)}": ${r.toFixed(2)}`).toBeGreaterThanOrEqual(isLarge(n) ? 3 : 4.5);
      }
    });
  });
});

describe('the pause controls the DS asks the page to add (L12) are on the pages that move', () => {
  it('the hero pauses its rotator, the strip pauses its loop: the DS rule reads data-paused', () => {
    for (const [name, target] of [['Hero', '.rotator-list'], ['Strip', '.crawler']]) {
      const c = mount(name).canvas;
      const b = c.querySelector('button.btn-ghost');
      expect(b.textContent).toBe('Pause motion');
      b.click();
      expect(c.querySelector(target).hasAttribute('data-paused'), name).toBe(true);
    }
  });
});

describe('owner review of 2026-12-02', () => {
  it('StripLinks shows the DS state that reveals the links: the play puts the keyboard focus on a link, :focus-within lifts the hover layer', async () => {
    const off = atWidth(1440);
    try {
      const { story, canvas } = mount('StripLinks');
      const layer = canvas.querySelector('.crawler-hover');
      expect(getComputedStyle(layer).opacity).toBe('0');
      await story.play({ canvasElement: canvas });
      expect(document.activeElement).toBe(canvas.querySelector('.crawler-link'));
      expect(getComputedStyle(layer).opacity).toBe('1');
      expect(getComputedStyle(layer).display).not.toBe('none');
      expect(stories.StripLinks.globals.viewport.value).toBe('w1440');
    } finally { off(); }
  });

  const columns = (n) => { const t = getComputedStyle(n).gridTemplateColumns; const r = t.match(/repeat\((\d+)/); return r ? Number(r[1]) : t.split(/\s+/).filter(Boolean).length || 1; };
  it.each([[375, 1], [768, 2], [1440, 3]])('the case studies are the DS card grid: at %i, %i column(s)', (w, n) => {
    at(w, 'CaseStudies', (c) => {
      const g = c.querySelector('.card-grid');
      expect(g.querySelectorAll('.card-gallery').length).toBe(3);
      expect(columns(g)).toBe(n);
    });
  });
});

describe('the hero is a centred section (owner approval 2026-12-02)', () => {
  it.each([375, 1440])('at %i the title and the lede are centred, by the DS modifier', (w) => {
    at(w, 'Hero', (c) => {
      expect(c.querySelector('section.section-hero').classList.contains('is-centered')).toBe(true);
      for (const sel of ['.h1', '.lead']) expect(getComputedStyle(c.querySelector(sel)).textAlign, sel).toBe('center');
    });
  });
});
