// Componenti/Timeline: DS markup (DESIGN.md § Timeline), numbered steps in order, shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Timeline.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'Process'];
const { mount } = componentSuite({
  title: 'Componenti/Timeline', stories, names, rows: ['Timeline', 'Card'],
  probe: { args: { title: PROBE }, selector: '.card-timeline h3' },
});

describe('Componenti/Timeline', () => {
  it.each([['Default', 2], ['Process', 4]])('%s is %i steps, each a card with its disc, a title and a line', (name, count) => {
    const steps = [...mount(name).canvas.querySelectorAll('article.card.card-timeline')];
    expect(steps.length).toBe(count);
    for (const s of steps) {
      expect(s.children[0].matches('span.card-timeline-num')).toBe(true);
      expect(s.children[1].matches('h3.h3')).toBe(true);
      expect(s.children[2].matches('p.text-small')).toBe(true);
    }
  });

  it('the numbers are two digits and run in order from 01', () => {
    for (const n of names) {
      const nums = [...mount(n).canvas.querySelectorAll('.card-timeline-num')].map((x) => x.textContent);
      expect(nums, n).toEqual(nums.map((_, i) => String(i + 1).padStart(2, '0')));
    }
  });
});
