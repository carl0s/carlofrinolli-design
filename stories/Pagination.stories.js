// Componenti/Pagination — markup from DESIGN.md § Pagination and skill/HTML.md. Styles come from styles/*.css, unchanged.
// The window is the DS derivation rule: seven boxes (arrow, five pages, arrow), six at the ends, every page when there are five or fewer.
import { el, svg } from './_dom.js';

// the Material chevrons the DS names: next is in the DS example, previous is the one index.html draws
const PREV = 'M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z';
const NEXT = 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z';

const pagination = ({ current = 1, total = 9 } = {}) => {
  const start = total <= 5 ? 1 : Math.min(Math.max(current - 2, 1), total - 4);
  const pages = Array.from({ length: Math.min(total, 5) }, (_, i) => start + i);
  const nav = el('nav', { class: 'pagination', 'aria-label': 'Pages' });
  const list = el('ul', { class: 'pagination-list' });
  const item = (link) => { const li = el('li'); li.append(link); list.append(li); };
  const arrow = (rel, to, label, d) => {
    const a = el('a', { class: 'pagination-link', href: `?p=${to}`, rel, 'aria-label': label });
    a.append(svg({ viewBox: '0 0 24 24', 'aria-hidden': 'true' }, d));
    item(a);
  };
  if (current > 1) arrow('prev', current - 1, 'Previous page', PREV);
  for (const n of pages) {
    const a = el('a', { class: 'pagination-link', href: `?p=${n}` }, String(n));
    if (n === current) a.setAttribute('aria-current', 'page');
    item(a);
  }
  if (current < total) arrow('next', current + 1, 'Next page', NEXT);
  nav.append(list);
  return nav;
};

export default {
  title: 'Componenti/Pagination',
  render: (args) => pagination(args),
  args: { current: 1, total: 9 },
};

// nine pages, as the DS lists them
export const First = {};
export const Second = { args: { current: 2 } };
export const Middle = { args: { current: 5 } };
export const Last = { args: { current: 9 } };
// five pages or fewer: every page
export const Short = { args: { current: 2, total: 3 } };
