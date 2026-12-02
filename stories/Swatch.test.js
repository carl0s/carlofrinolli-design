// Componenti/Swatch: DS markup (DESIGN.md § Swatch) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Swatch.stories.js';
import { componentSuite } from './_component-suite.js';

const names = ['Marker', 'Tile', 'TileRow'];
const { mount } = componentSuite({
  title: 'Componenti/Swatch', stories, names, rows: ['Swatch'],
});

describe('Componenti/Swatch', () => {
  it('Marker is a .swatch with --sw from a token, beside its name', () => {
    const p = mount('Marker').canvas.querySelector('p');
    const s = p.querySelector('span.swatch');
    expect(s.getAttribute('style')).toBe('--sw:var(--accent)');
    expect(p.textContent.trim()).toBe('Accent');
  });

  it.each(['Tile', 'TileRow'])('%s has a fill on a token and a meta with the name and the token', (name) => {
    const t = mount(name).canvas.querySelector('.swatch-tile');
    expect(t.querySelector('.swatch-tile-fill').getAttribute('style')).toBe('--sw:var(--accent)');
    const meta = t.querySelector('.swatch-tile-meta');
    expect(meta.querySelector('.swatch-tile-name').textContent).toBe('Accent');
    expect(meta.querySelector('.swatch-tile-hex').textContent).toBe('--accent');
  });

  it('TileRow is the .is-row tile; Tile is not', () => {
    expect(mount('TileRow').canvas.querySelector('.swatch-tile').classList.contains('is-row')).toBe(true);
    expect(mount('Tile').canvas.querySelector('.swatch-tile').classList.contains('is-row')).toBe(false);
  });

  it('a swatch repeats a name, it never carries meaning alone', () => {
    for (const n of names) {
      const c = mount(n).canvas;
      expect(c.textContent.trim().length, n).toBeGreaterThan(0);
    }
  });
});
