// Componenti/Timeline — markup from DESIGN.md § Timeline. Styles come from styles/*.css, unchanged.
// Steps in an order, numbered in two digits; items without an order are cards.
import { el } from './_dom.js';
import { plainCard } from './_fixtures.js';

const STEPS = [
  ['Listen', 'Two weeks with the people who run the process today.'],
  ['Map', 'The process drawn as it is, every hand-off and every wait.'],
  ['Build', 'The smallest tool that removes the longest wait.'],
  ['Hand over', 'The team runs it alone, and the manual steps are retired.'],
];
const steps = (count, first) => {
  const wrap = el('div');
  STEPS.slice(0, count).forEach(([title, body], i) => {
    wrap.append(plainCard('card-timeline', i === 0 && first ? first : title, body, el('span', { class: 'card-timeline-num' }, String(i + 1).padStart(2, '0'))));
  });
  return wrap;
};

export default {
  title: 'Componenti/Timeline',
  render: ({ title }) => steps(2, title),
  args: { title: 'Listen' },
};

export const Default = {};
export const Process = { render: ({ title }) => steps(4, title) };
