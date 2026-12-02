// Componenti/Bookmark — markup from DESIGN.md § Bookmark and skill/HTML.md. Styles come from styles/*.css, unchanged.
// Absent below 700px; from 700px a sticky card, from 1024px with an edge and the hard shadow. Pointing at it, or focusing a link in it,
// widens the card to its longest title over the body (CSS). The section in view is the link with aria-current="true".
// The page's script carries the current section with the scroll: Following wires the DS rule. A bookmark sits beside the body on a page;
// that layout is the page's, here the story stacks them. The share row of the sheet's source is not part of the component (DS).
import { el } from './_dom.js';
import { bookmarkFollow } from './_behaviours.js';
import { uid, note } from './_fixtures.js';

const ENTRIES = [
  ['Reading a source site for its rules', 1],
  ['What the rendered page does', 2],
  ['Where the stylesheet disagrees with it, and which of the two the system follows', 2],
  ['What stays on record', 2],
];

const bookmark = ({ title = 'Table of contents', current = 1, ids = [] } = {}) => {
  const nav = el('nav', { class: 'bookmark', 'aria-label': 'Contents' });
  const list = el('ul', { class: 'bookmark-list' });
  ENTRIES.forEach(([text, level], i) => {
    const a = el('a', { class: 'bookmark-link', href: `#${ids[i] ?? uid('entry')}` }, text);
    if (i === current) a.setAttribute('aria-current', 'true');
    const li = el('li', { class: level === 2 ? 'bookmark-item is-sub' : 'bookmark-item' });
    li.append(a);
    list.append(li);
  });
  const panel = el('div', { class: 'bookmark-panel' });
  panel.append(el('p', { class: 'bookmark-title' }, title), list);
  nav.append(panel);
  return nav;
};

const PARAGRAPHS = [
  'A stylesheet says what a page could look like. The rendered page says what it does, and the two part ways more often than anyone expects: a rule that never matches, a value that a later rule undoes, a size set by a line height instead of a size.',
  'So the reading starts from the page as a visitor sees it, at three widths, with the pointer and the scroll worked by hand. Every value that goes into the system has a measure behind it, written next to the rule it explains.',
  'Where the source has no answer, the system says so and keeps the gap on record. A gap that is named can be closed later; a gap that is filled with a guess looks like an answer and is never questioned again.',
];

export default {
  title: 'Componenti/Bookmark',
  render: (args) => bookmark(args),
  args: { title: 'Table of contents' },
};

export const Default = {};
// focus within the card widens it to the longest title (the pointer does the same): the widening is :hover and :focus-within in the sheet
export const Widened = { play: ({ canvasElement }) => canvasElement.querySelectorAll('.bookmark-link')[2].focus() };
// the card beside a body with real headings: the current section follows the scroll, and a click makes an entry current at once
export const Following = {
  render: ({ title }) => {
    const root = el('div');
    const ids = ENTRIES.map(() => uid('section'));
    const nav = bookmark({ title, current: 0, ids });
    const body = el('article');
    ENTRIES.forEach(([text, level], i) => {
      body.append(el(level === 1 ? 'h1' : 'h2', { class: level === 1 ? 'h1' : 'h2', id: ids[i] }, text));
      PARAGRAPHS.forEach((p) => body.append(el('p', { class: 'text' }, p)));
    });
    root.append(nav, note('On a page the bookmark sits beside the body; that layout is the page\'s, so here it is stacked above it. Above the tablet breakpoint it sticks while the article scrolls.'), body);
    bookmarkFollow(nav, root);
    return root;
  },
};
