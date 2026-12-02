// Componenti/Card stacked: DS markup (skill/HTML.md § Card), the list card, shared DS gates. No hover, no press: the DS has none.
import { describe, it, expect } from 'vitest';
import * as stories from './CardStacked.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'List'];
const { mount } = componentSuite({
  title: 'Componenti/Card stacked', stories, names, rows: ['Card · stacked', 'Card'],
  probe: { args: { title: PROBE }, selector: '.card-stacked h3' },
});

describe('Componenti/Card stacked', () => {
  it('Default is one card.card-stacked with a title and a line', () => {
    const cards = mount('Default').canvas.querySelectorAll('article.card.card-stacked');
    expect(cards.length).toBe(1);
    expect(cards[0].children[0].matches('h3.h3')).toBe(true);
    expect(cards[0].children[1].matches('p.text-small')).toBe(true);
  });

  it('List stacks three cards, one below the other, with their own entries', () => {
    const { canvas } = mount('List');
    const cards = [...canvas.querySelectorAll('article.card.card-stacked')];
    expect(cards.length).toBe(3);
    expect(new Set(cards.map((c) => c.querySelector('h3').textContent)).size).toBe(3);
  });

  it('the sheet gives the stacked card no hover and no press', async () => {
    const { default: css } = await import('../styles/components.css?raw');
    expect(css).not.toMatch(/\.card-stacked:(hover|active|focus)/);
  });
});
