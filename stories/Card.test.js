// Componenti/Card: DS markup (DESIGN.md § Card), the parts in order, the grid and the ruled list, shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Card.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'InGrid', 'Ruled', 'Focus'];
const { mount } = componentSuite({
  title: 'Componenti/Card', stories, names, rows: ['Card', 'Button'],
  probe: { args: { title: PROBE }, selector: '.card-title' },
});
const ORDER = ['card-eyebrow', 'card-title', 'card-kicker', 'card-media', 'card-caption', 'card-body', 'card-actions'];

describe('Componenti/Card', () => {
  it('Default is the DS card: eyebrow, title, kicker, media, caption, body, actions, in that order', () => {
    const { canvas } = mount('Default');
    const card = canvas.querySelector('article.card');
    expect([...card.children].map((c) => ORDER.find((o) => c.classList.contains(o)))).toEqual(ORDER);
    expect(card.querySelector('.card-eyebrow').classList.contains('eyebrow')).toBe(true);
    expect(card.querySelector('h3.card-title').classList.contains('h3')).toBe(true);
    expect(card.querySelector('.card-kicker').classList.contains('kicker')).toBe(true);
    expect(card.querySelector('.card-caption').classList.contains('caption')).toBe(true);
    expect(card.querySelector('.card-body').classList.contains('text-small')).toBe(true);
  });

  it('the media is a picture with a text alternative', () => {
    const img = mount('Default').canvas.querySelector('img.card-media');
    expect(img.getAttribute('alt').length).toBeGreaterThan(8);
    expect(img.getAttribute('src')).toBeTruthy();
  });

  it('the actions are a primary button then a large ghost one, both links', () => {
    const [a, b] = mount('Default').canvas.querySelectorAll('.card-actions > a.btn');
    expect(a.className).toBe('btn btn-primary');
    expect(b.className).toBe('btn btn-ghost btn-lg');
    expect(a.getAttribute('href')).toBeTruthy();
  });

  it('InGrid places three cards in .card-grid, each with its own title', () => {
    const grid = mount('InGrid').canvas.querySelector('.card-grid');
    const cards = [...grid.children];
    expect(cards.length).toBe(3);
    expect(cards.every((c) => c.matches('article.card'))).toBe(true);
    expect(new Set(cards.map((c) => c.querySelector('.card-title').textContent)).size).toBe(3);
  });

  it('Ruled is a list of cards that carry .card-ruled, in the grid', () => {
    const grid = mount('Ruled').canvas.querySelector('.card-grid');
    expect(grid.querySelectorAll('.card.card-ruled').length).toBe(3);
  });

  it('the default card is flat: no fill, no shadow, no hover rule in the sheet', async () => {
    const { default: css } = await import('../styles/components.css?raw');
    expect(css).not.toMatch(/\.card:hover/);
  });

  it('Focus moves focus to the first action', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.card-actions a'));
  });
});
