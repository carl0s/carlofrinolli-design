// Componenti/Chip — markup from DESIGN.md § Chip. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';
import { chipDismiss } from './_behaviours.js';

const chip = ({ label = 'Design systems', pressed, disabled = false }) => {
  const b = el('button', { class: 'chip', type: 'button' }, label);
  if (pressed !== undefined) b.setAttribute('aria-pressed', String(pressed));
  b.disabled = disabled;
  return b;
};
const dismissible = (label) => {
  const c = el('span', { class: 'chip' }, `${label} `);
  c.append(el('button', { class: 'chip-dismiss', type: 'button', 'aria-label': `Remove ${label}` }, '×'));
  chipDismiss(c);
  return c;
};

export default {
  title: 'Componenti/Chip',
  render: (args) => chip(args),
  args: { label: 'Design systems' },
};

export const Pressable = { args: { pressed: false } };
export const Selected = { args: { pressed: true } };
export const Link = { render: ({ label }) => el('a', { class: 'chip', href: '/tags/motion' }, label), args: { label: 'Motion' } };
export const Dismissible = {
  render: () => {
    const row = el('div');
    row.append(dismissible('Tooling'), ' ', dismissible('Motion'));
    return row;
  },
  // dismiss the first chip: the second stays
  play: ({ canvasElement }) => canvasElement.querySelector('.chip-dismiss').click(),
};
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.chip').focus() };
export const Disabled = { args: { disabled: true, label: 'Unavailable' } };
