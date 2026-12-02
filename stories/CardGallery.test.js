// Componenti/Card gallery: DS markup (DESIGN.md § Card, Gallery), the whole tile is the link, shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './CardGallery.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'Single', 'Focus'];
const { mount } = componentSuite({
  title: 'Componenti/Card gallery', stories, names, rows: ['Card · gallery'],
  probe: { args: { title: PROBE }, selector: '.card-gallery-title' },
});

describe('Componenti/Card gallery', () => {
  it('Default is .card-gallery-grid holding four tiles that are links', () => {
    const grid = mount('Default').canvas.querySelector('.card-gallery-grid');
    const tiles = [...grid.children];
    expect(tiles.length).toBe(4);
    expect(tiles.every((t) => t.matches('a.card-gallery[href]'))).toBe(true);
  });

  it('a tile is the picture then the text: the lead with a tag line, then the title', () => {
    const tile = mount('Single').canvas.querySelector('a.card-gallery');
    expect(tile.children[0].matches('img.card-gallery-media')).toBe(true);
    expect(tile.children[1].matches('div.card-gallery-text')).toBe(true);
    const [lead, title] = tile.querySelector('.card-gallery-text').children;
    expect(lead.matches('p.card-gallery-lead')).toBe(true);
    expect(lead.querySelector('br + strong').textContent).toMatch(/·/);
    expect(title.matches('p.card-gallery-title')).toBe(true);
  });

  it('the link says where it goes, the picture says what it shows, and the picture has its size', () => {
    const tile = mount('Single').canvas.querySelector('a.card-gallery');
    expect(tile.getAttribute('aria-label')).toMatch(/^Open the case study: .+/);
    const img = tile.querySelector('img');
    expect(img.getAttribute('alt').length).toBeGreaterThan(8);
    expect(img.getAttribute('width')).toBeTruthy();
    expect(img.getAttribute('height')).toBeTruthy();
  });

  it('Single is a tile inside the grid rule too: the rule is the container, the tile never sits bare', () => {
    expect(mount('Single').canvas.querySelector('.card-gallery-grid > .card-gallery')).not.toBeNull();
  });

  it('Focus moves focus to the first tile', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('a.card-gallery'));
  });
});
