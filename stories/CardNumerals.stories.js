// Componenti/Card numerals — class from DESIGN.md § Card (Numerals). The DS has no markup example for it: the card follows the timeline's,
// the figure first, then the title and the line. The right rule's width is a GAP in the DS (an empty value in the source): nothing is drawn for it.
import { el } from './_dom.js';
import { plainCard, grid, withNote } from './_fixtures.js';

const ITEMS = [
  ['Read the process', 'Every step is named by the people who do it.'],
  ['Remove a wait', 'The longest wait goes first, whatever it takes.'],
  ['Measure again', 'The same count, a month later, on the same page.'],
];
const NOTE = 'No markup example in the DS for .card-numeral-num: built like the timeline card, the figure first, then the title and the line.';
const numbered = ([title, body], i, override) => plainCard('', override ?? title, body, el('span', { class: 'card-numeral-num' }, String(i + 1).padStart(2, '0')));

export default {
  title: 'Componenti/Card numerals',
  render: ({ title }) => withNote(numbered(ITEMS[0], 0, title), NOTE),
  args: { title: ITEMS[0][0] },
};

export const Default = {};
export const InGrid = { render: ({ title }) => withNote(grid(ITEMS.map((item, i) => numbered(item, i, i === 0 ? title : undefined))), NOTE) };
