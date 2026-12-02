// Componenti/Divider — markup from DESIGN.md § Divider. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

const between = (rule, first = 'Today.', second = 'Last week.') => {
  const box = el('div');
  box.append(el('p', { class: 'text' }, first), rule, el('p', { class: 'text' }, second));
  return box;
};

export default {
  title: 'Componenti/Divider',
  render: () => between(el('hr', { class: 'divider' })),
};

export const Horizontal = {};
export const Vertical = {
  render: () => {
    const row = el('p', { class: 'text-small' });
    row.append(el('span', {}, 'One'), el('span', { class: 'divider-vertical' }), el('span', {}, 'Two'));
    return row;
  },
};
export const Label = { render: () => between(el('div', { class: 'divider-label' }, 'Earlier')) };
