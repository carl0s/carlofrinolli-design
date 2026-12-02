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
