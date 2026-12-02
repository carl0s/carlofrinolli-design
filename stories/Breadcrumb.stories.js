// Componenti/Breadcrumb — markup from DESIGN.md § Breadcrumb and skill/HTML.md. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

const trail = (links, current) => {
  const nav = el('nav', { 'aria-label': 'Breadcrumb' });
  const ol = el('ol', { class: 'breadcrumb' });
  for (const [label, href] of links) {
    const li = el('li');
    li.append(el('a', { href }, label));
    ol.append(li, el('li', { class: 'breadcrumb-sep', 'aria-hidden': 'true' }, '/'));
  }
  ol.append(el('li', { 'aria-current': 'page' }, current));
  nav.append(ol);
  return nav;
};

export default {
  title: 'Componenti/Breadcrumb',
  render: ({ current }) => trail([['Home', '/'], ['Work', '/work']], current),
  args: { current: 'Potion' },
};

export const Default = {};
export const TwoLevels = { render: ({ current }) => trail([['Home', '/']], current) };
