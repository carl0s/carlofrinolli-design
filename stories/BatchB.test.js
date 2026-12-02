// PB-15 batch B (owner approval 2026-12-02): fixes in the stories and their helpers.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as home from './Home.stories.js';
import * as gallery from './CardGallery.stories.js';
import * as header from './HeaderNav.stories.js';
import { mounter, ROOT } from './_component-suite.js';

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
        const lead = t.querySelector('.card-gallery-lead').textContent.replace(/\s+/g, ' ').trim();
        expect(accName(t)).toContain(lead);
        expect(t.hasAttribute('aria-label')).toBe(false);
        for (const id of t.getAttribute('aria-labelledby').split(/\s+/)) expect(t.querySelector(`#${id}`)).not.toBeNull();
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
