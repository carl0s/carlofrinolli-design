// Componenti/Card article: DS markup (skill/HTML.md § Card), css-only, the hard ink offset, shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './CardArticle.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'InGrid'];
const { mount } = componentSuite({
  title: 'Componenti/Card article', stories, names, rows: ['Card · article', 'Card'],
  probe: { args: { title: PROBE }, selector: '.card-article h3' },
});

describe('Componenti/Card article', () => {
  it('Default is one card.card-article with a title and a line', () => {
    const cards = mount('Default').canvas.querySelectorAll('article.card.card-article');
    expect(cards.length).toBe(1);
    expect(cards[0].children[0].matches('h3.h3')).toBe(true);
    expect(cards[0].children[1].matches('p.text-small')).toBe(true);
  });

  it('InGrid sets three articles in .card-grid', () => {
    expect(mount('InGrid').canvas.querySelectorAll('.card-grid > article.card.card-article').length).toBe(3);
  });

  it('the sheet draws the hard shadow on it, and no other card has one', async () => {
    const { default: css } = await import('../styles/components.css?raw');
    expect(css.match(/\.card-article \{[^}]*box-shadow: var\(--sh-hard\)/)).not.toBeNull();
    expect(css).not.toMatch(/\.card(-stacked|-timeline|-gallery)? \{[^}]*box-shadow/);
  });
});
