// Componenti/Card — markup from DESIGN.md § Card and skill/HTML.md. Styles come from styles/*.css, unchanged.
// The default card is flat: no fill, no edge, no hover. The grid separates cards, not a surface. The DS ships no photograph: the picture is the DS mark.
// .card-heading and .card-text are in the registry and the sheet, with no markup in the DS: not shown.
import { card, cards, CASES, grid } from './_fixtures.js';

export default {
  title: 'Componenti/Card',
  render: (args) => card({ ...CASES[0], ...args }),
  args: { title: CASES[0].title },
};

export const Default = {};
// .card-grid: one column, two from 700px, three from 1024px
export const InGrid = { render: () => grid(cards()) };
// .card-ruled: from 1024px a list card takes a hairline on its end and bottom
export const Ruled = { render: () => grid(cards({ ruled: true })) };
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.card-actions a').focus() };
