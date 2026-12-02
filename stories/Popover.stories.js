// Componenti/Popover — markup from DESIGN.md § Popover and skill/HTML.md. Styles come from styles/*.css, unchanged.
// Simple is the DS example (popover + popovertarget: click opens, the browser light-dismisses and closes on Escape).
// Hint is the owner's rule of 2026-10-22 (popover="manual": hover and focus open it), as the host's script (_behaviours.js).
import { el } from './_dom.js';
import { popoverHint } from './_behaviours.js';

const popover = ({ mode = '', title = 'Arbitrated', body = 'Two readings of the site disagree; the system follows the rendered page.' } = {}) => {
  const wrap = el('div');
  const trigger = el('button', { class: 'btn btn-ghost btn-sm', type: 'button', popovertarget: 'pop-1' }, 'Details');
  const pop = el('div', { class: 'popover', id: 'pop-1', popover: mode });
  pop.append(el('p', { class: 'popover-title' }, title), el('p', { class: 'popover-body' }, body));
  wrap.append(trigger, pop);
  if (mode === 'manual') popoverHint(trigger, pop);
  return wrap;
};

export default {
  title: 'Componenti/Popover',
  render: (args) => popover(args),
  args: { title: 'Arbitrated' },
};

export const Simple = {};
export const Open = { play: ({ canvasElement }) => canvasElement.querySelector('.popover').showPopover() };
export const Hint = { args: { mode: 'manual' } };
