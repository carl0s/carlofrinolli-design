// Componenti/Modal — markup from DESIGN.md § Modal and skill/HTML.md: a <dialog>, opened with showModal().
// The DS example closes with onclick="dlg.close()"; here the same calls are listeners (_behaviours.js).
import { el } from './_dom.js';
import { modal } from './_behaviours.js';

const dialog = ({ title = 'Delete this note?', body = 'The note and its drafts are removed.' } = {}) => {
  const wrap = el('div');
  const opener = el('button', { class: 'btn btn-primary', type: 'button', 'data-opens': 'dlg' }, 'Delete note');
  const dlg = el('dialog', { class: 'modal', id: 'dlg', 'aria-labelledby': 'dlg-title' });
  const head = el('div', { class: 'modal-head' });
  head.append(
    el('h2', { class: 'modal-title', id: 'dlg-title' }, title),
    el('button', { class: 'modal-close', type: 'button', 'aria-label': 'Close', 'data-closes': '' }, '×'),
  );
  const foot = el('div', { class: 'modal-foot' });
  foot.append(
    el('button', { class: 'btn btn-ghost', type: 'button', 'data-closes': '' }, 'Cancel'),
    el('button', { class: 'btn btn-primary', type: 'button', 'data-closes': '' }, 'Proceed'),
  );
  dlg.append(head, el('div', { class: 'modal-body' }, body), foot);
  wrap.append(opener, dlg);
  modal(opener, dlg);
  return wrap;
};

export default {
  title: 'Componenti/Modal',
  render: (args) => dialog(args),
  args: { title: 'Delete this note?' },
};

export const Closed = {};
// open: showModal() puts the dialog on the top layer; the browser traps focus, closes on Escape and gives focus back to the opener
export const Open = { play: ({ canvasElement }) => canvasElement.querySelector('[data-opens]').click() };
