// Componenti/Card article — markup from skill/HTML.md § Card. css-only (n=1): a 1px edge and the hard ink offset, the only shadow in the source.
import { plainCard, grid } from './_fixtures.js';

const ARTICLES = [
  ['Why a design system ships as plain CSS', 'Tokens, a theme and a component sheet: three files and no build step.'],
  ['Reading a source site for its rules', 'What the rendered page does, measured, over what its stylesheet says.'],
  ['Accessibility as a floor, not a review', 'The checks that run before the first pixel is approved.'],
];

export default {
  title: 'Componenti/Card article',
  render: ({ title }) => plainCard('card-article', title, ARTICLES[0][1]),
  args: { title: ARTICLES[0][0] },
};

export const Default = {};
export const InGrid = { render: ({ title }) => grid(ARTICLES.map(([t, b], i) => plainCard('card-article', i === 0 ? title : t, b))) };
