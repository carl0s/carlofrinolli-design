// Componenti/Card stacked — markup from skill/HTML.md § Card and DESIGN.md § Card (Stacked), the journal's list card.
// A 2px edge: bone and rounded on a phone, accent from 700px, square from 1024px. No hover and no press: the DS has none.
import { el } from './_dom.js';
import { plainCard } from './_fixtures.js';

const ENTRIES = [
  ['The accent is a type colour first', 'Why the vermilion carries eyebrows and button edges before it fills a surface.'],
  ['Square everywhere, round only in a circle', 'The one rule that keeps a dark page from going soft.'],
  ['Four voices, one each', 'Space Mono, Open Sans, Cormorant Garamond and Fira Code, each with one job.'],
];

export default {
  title: 'Componenti/Card stacked',
  render: ({ title }) => plainCard('card-stacked', title, ENTRIES[0][1]),
  args: { title: ENTRIES[0][0] },
};

export const Default = {};
export const List = {
  render: ({ title }) => {
    const list = el('div');
    ENTRIES.forEach(([t, b], i) => list.append(plainCard('card-stacked', i === 0 ? title : t, b)));
    return list;
  },
};
