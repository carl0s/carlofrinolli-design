// Componenti/Card numerals: the figure class (DESIGN.md § Card, Numerals). The DS has no markup example: the stories
// follow the timeline's, a card with the figure first, and the test says so.
import { describe, it, expect } from 'vitest';
import * as stories from './CardNumerals.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'InGrid'];
const { mount } = componentSuite({
  title: 'Componenti/Card numerals', stories, names, rows: ['Card · numerals', 'Card'],
  probe: { args: { title: PROBE }, selector: '.card h3' },
});

describe('Componenti/Card numerals', () => {
  it('Default is a card with a numeral, a title and a line', () => {
    const card = mount('Default').canvas.querySelector('article.card');
    expect(card.children[0].matches('span.card-numeral-num')).toBe(true);
    expect(card.children[1].matches('h3.h3')).toBe(true);
    expect(card.children[2].matches('p.text-small')).toBe(true);
  });

  it('InGrid places three numbered cards in .card-grid, the figures running 01, 02, 03', () => {
    const grid = mount('InGrid').canvas.querySelector('.card-grid');
    expect([...grid.querySelectorAll('.card-numeral-num')].map((n) => n.textContent)).toEqual(['01', '02', '03']);
  });

  it('is not a timeline: no disc, no accent edge', () => {
    const { canvas } = mount('InGrid');
    expect(canvas.querySelector('.card-timeline, .card-timeline-num')).toBeNull();
  });
});
