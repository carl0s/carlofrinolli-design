// Componenti/Tooltip — markup from DESIGN.md § Tooltip and skill/HTML.md. Styles come from styles/*.css, unchanged.
// The stylesheet shows the note on hover and on focus-within; Escape is the host's script (_behaviours.js).
import { el } from './_dom.js';
import { tooltipDismiss } from './_behaviours.js';

const tooltip = ({ text = 'Opens in a new tab' } = {}) => {
  const wrap = el('span', { class: 'tooltip-wrap' });
  wrap.append(
    el('button', { class: 'btn btn-ghost btn-sm', type: 'button', 'aria-describedby': 'tip-1' }, '?'),
    el('span', { class: 'tooltip', role: 'tooltip', id: 'tip-1' }, text),
  );
  tooltipDismiss(wrap);
  return wrap;
};

const key = (node, k) => node.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

export default {
  title: 'Componenti/Tooltip',
  // room above the trigger: the note opens upwards
  render: (args) => { const box = el('div', { class: 'section' }); box.append(tooltip(args)); return box; },
  args: { text: 'Opens in a new tab' },
};

export const Default = {};
// focus shows it, as hover does (focus-within on the wrap)
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.tooltip-wrap button').focus() };
// focus, then Escape: the note goes and the focus stays
export const Dismissed = {
  play: ({ canvasElement }) => {
    const b = canvasElement.querySelector('.tooltip-wrap button');
    b.focus();
    key(b, 'Escape');
  },
};
