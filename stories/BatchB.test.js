// PB-15 batch B (owner approval 2026-12-02): fixes in the stories and their helpers.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as home from './Home.stories.js';
import * as gallery from './CardGallery.stories.js';
import * as header from './HeaderNav.stories.js';
import { mounter, ROOT } from './_component-suite.js';
import { TILES } from './_fixtures.js';

/** The accessible name as far as these cases need it: aria-labelledby, then aria-label, then the content. */
function accName(node) {
  const doc = node.ownerDocument;
  const by = node.getAttribute('aria-labelledby');
  if (by) return by.split(/\s+/).map((id) => doc.getElementById(id)?.textContent ?? '').join(' ').replace(/\s+/g, ' ').trim();
  return node.getAttribute('aria-label') ?? node.textContent.replace(/\s+/g, ' ').trim();
}
const visible = (node) => [...node.childNodes].filter((n) => !(n.nodeType === 1 && n.getAttribute('aria-hidden') === 'true') && !(n.nodeType === 1 && n.tagName === 'IMG'))
  .map((n) => (n.nodeType === 3 ? n.textContent : visible(n))).join(' ').replace(/\s+/g, ' ').trim();

describe('item 8: Label in Name (WCAG 2.5.3)', () => {
  const stories = [['Home CaseStudies', home, 'CaseStudies'], ['Home FullPage', home, 'FullPage'], ['CardGallery Default', gallery, 'Default'], ['CardGallery Single', gallery, 'Single']];
  for (const [label, mod, name] of stories) {
    it(`${label}: each case-study tile is named from its visible text`, () => {
      const { canvas } = mounter(mod)(name);
      const tiles = [...canvas.querySelectorAll('a.card-gallery')];
      expect(tiles.length).toBeGreaterThan(0);
      for (const t of tiles) {
        const lead = t.querySelector('.card-gallery-lead').firstElementChild.textContent.replace(/\s+/g, ' ').trim();
        expect(accName(t)).toContain(lead);
        expect(t.hasAttribute('aria-label')).toBe(false);
        for (const id of t.getAttribute('aria-labelledby').split(/\s+/)) expect(t.querySelector(`#${id}`)).not.toBeNull();
      }
    });
  }

  for (const [label, mod, name] of stories) {
    it(`${label}: the accessible name holds every visible text line of the tile, the client name included`, () => {
      const { canvas } = mounter(mod)(name);
      for (const t of canvas.querySelectorAll('a.card-gallery')) {
        const n = accName(t).replace(/\s+/g, ' ');
        const lines = [...t.querySelectorAll('.card-gallery-text *')].flatMap((e) => [...e.childNodes].filter((c) => c.nodeType === 3).map((c) => c.textContent.replace(/\s+/g, ' ').trim())).filter(Boolean);
        expect(lines.length).toBeGreaterThan(1);
        for (const l of lines) expect(n, l).toContain(l);
        // the client name has its own element in the labelledby list
        const client = TILES.map((x) => x.title).find((c) => n.toLowerCase().includes(c.toLowerCase()));
        expect(client, n).toBeTruthy();
        const listed = t.getAttribute('aria-labelledby').split(/\s+/).map((id) => t.querySelector(`#${id}`));
        expect(listed.some((e) => e.textContent.trim().toLowerCase() === client.toLowerCase() || e.querySelector(`[id]`)?.textContent.toLowerCase() === client.toLowerCase()), `client ${client}`).toBe(true);
      }
    });
  }

  it('the header language button: the name starts with the visible text', () => {
    const { canvas } = mounter(header)('Desktop');
    const lang = canvas.querySelector('.nav-lang');
    expect(accName(lang).toLowerCase().startsWith(visible(lang).toLowerCase())).toBe(true);
    expect(accName(lang)).toBe('IT, language');
  });

  it('skill/HTML.md and DESIGN.md carry the same pattern', () => {
    for (const f of ['skill/HTML.md', 'DESIGN.md']) {
      const text = fs.readFileSync(path.join(ROOT, f), 'utf8');
      expect(text).not.toMatch(/aria-label="Open the case study/);
      expect(text).not.toMatch(/aria-label="Language: /);
    }
  });
});

describe('item 21: _media.js', () => {
  it('atWidth installs theme.css too, between tokens.css and components.css', async () => {
    const { atWidth } = await import('./_media.js');
    const css = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
    const off = atWidth(1440);
    const text = document.head.querySelector('style[data-width="1440"]').textContent;
    off();
    expect(text).toContain('@layer base');
    const at = (needle) => text.indexOf(needle);
    expect(at('--ground')).toBeLessThan(at('@layer base'));
    expect(at('@layer base')).toBeLessThan(at('.btn-primary'));
    expect(css('styles/theme.css')).toContain('@layer base');
  });

  it('cssAt keeps the min-width blocks it can read, drops reduced motion on purpose, and throws on any other media query', async () => {
    const { cssAt } = await import('./_media.js');
    expect(cssAt('@media (min-width: 700px) { .a { x: 1 } } @media (min-width: 1024px) { .b { x: 2 } }', 800)).toMatch(/\.a/);
    expect(cssAt('@media (min-width: 700px) { .a { x: 1 } } @media (min-width: 1024px) { .b { x: 2 } }', 800)).not.toMatch(/\.b/);
    expect(cssAt('@media (prefers-reduced-motion: reduce) { .m { x: 1 } } .k { x: 3 }', 1440)).not.toMatch(/\.m/);
    expect(() => cssAt('@media (max-width: 500px) { .z { x: 1 } }', 1440)).toThrow(/max-width: 500px/);
    expect(() => cssAt('@media print { .z { x: 1 } }', 1440)).toThrow(/print/);
    expect(() => cssAt('@media (min-width: 700px) and (orientation: landscape) { .z { x: 1 } }', 1440)).toThrow(/orientation/);
  });

  it('the DS sheets use only the media queries cssAt recognises', async () => {
    const { cssAt } = await import('./_media.js');
    for (const f of ['styles/tokens.css', 'styles/theme.css', 'styles/components.css']) {
      expect(() => cssAt(fs.readFileSync(path.join(ROOT, f), 'utf8'), 1440), f).not.toThrow();
    }
  });
});

describe('hit areas at 375: tabs, breadcrumb, brand, language items, strong input', () => {
  const html = '<div class="tabs"><button class="tab" type="button">Tab</button></div><nav class="breadcrumb"><a href="/">Home</a></nav>' +
    '<a class="nav-brand" href="/">Brand</a><ul class="nav-lang-menu"><li><a class="nav-lang-item" href="/en">EN</a></li></ul><input class="input input-strong" type="text">';
  const sheetRules = (list = [...document.styleSheets].flatMap((s) => [...s.cssRules])) => list.flatMap((r) => (r.selectorText === undefined && r.cssRules ? sheetRules([...r.cssRules]) : [r]));
  const px = (token) => { const p = document.createElement('div'); p.style.width = `var(${token})`; document.body.append(p); const v = parseFloat(getComputedStyle(p).width); p.remove(); return v; };
  const areaOf = (node, size) => {
    const hit = sheetRules().filter((r) => r.selectorText?.endsWith('::before') && r.selectorText.match(/^:where\((.*)\)::before$/)?.[1].split(/,\s*/).some((item) => node.matches(item)) && r.style.width.startsWith('max('));
    expect(hit.length, node.outerHTML).toBeGreaterThan(0);
    const w = hit[hit.length - 1].style.width;
    expect(w).toContain(`var(${size})`);
    expect(hit[hit.length - 1].style.height).toContain(`var(${size})`);
    return px(size);
  };

  for (const [width, size, min] of [[375, '--nav-size', 44], [1024, '--s-6', 24]]) {
    it(`at ${width}px each of the two gets an invisible area of at least ${min}px`, async () => {
      const { atWidth } = await import('./_media.js');
      const off = atWidth(width);
      try {
        document.body.innerHTML = html;
        for (const sel of ['.breadcrumb a', '.nav-brand']) {
          const node = document.querySelector(sel);
          expect(getComputedStyle(node).position, sel).toBe('relative');
          expect(areaOf(node, size), sel).toBeGreaterThanOrEqual(min);
        }
      } finally { off(); }
    });
  }

  it('the tab and the language item are 44px boxes at 375 (a clipped or overlapping area is no fix), and are out of the ::before lists', async () => {
    const { atWidth } = await import('./_media.js');
    for (const [width, ok] of [[375, true], [1024, false]]) {
      const off = atWidth(width);
      try {
        document.body.innerHTML = html;
        for (const sel of ['.tab', '.nav-lang-item']) {
          const node = document.querySelector(sel);
          expect(parseFloat(getComputedStyle(node).minHeight) >= 44, `${sel} at ${width}`).toBe(ok);
          expect(sheetRules().some((r) => r.selectorText?.endsWith('::before') && r.selectorText.match(/^:where\((.*)\)::before$/)?.[1].split(/,\s*/).includes(sel)), sel).toBe(false);
        }
      } finally { off(); }
    }
  });

  it('.input-strong is a box of at least 44px at 375, the token the search input uses', async () => {
    const { atWidth } = await import('./_media.js');
    const off = atWidth(375);
    try {
      document.body.innerHTML = html;
      const cs = getComputedStyle(document.querySelector('.input-strong'));
      expect(parseFloat(cs.minHeight)).toBeGreaterThanOrEqual(44);
      expect(cs.boxSizing).toBe('border-box');
    } finally { off(); }
  });

  it('DESIGN.md names them in the hit-area section', () => {
    const sec = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf8').split('### Hit areas')[1].split('\n### ')[0];
    for (const w of ['`.nav-brand`', '`.nav-lang-item`', '`.breadcrumb a`', '`.input-strong`', '`.tab`']) expect(sec).toContain(w);
    expect(sec).not.toMatch(/whose tablist clips|is in the rule, but its tablist/);
  });
});
