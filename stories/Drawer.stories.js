// Componenti/Drawer — markup from DESIGN.md § Drawer and skill/HTML.md: the Modal's <dialog> anchored to the end side, opened with showModal().
// The DS example closes with onclick="drw.close()"; here the same calls are listeners (_behaviours.js).
import { el } from './_dom.js';
import { modal } from './_behaviours.js';

const drawer = ({ title = 'Filters' } = {}) => {
  const wrap = el('div');
  const opener = el('button', { class: 'btn btn-primary', type: 'button', 'data-opens': 'drw' }, 'Open filters');
  const dlg = el('dialog', { class: 'modal drawer', id: 'drw', 'aria-labelledby': 'drw-title' });
  const head = el('div', { class: 'modal-head' });
  head.append(
    el('h2', { class: 'modal-title', id: 'drw-title' }, title),
    el('button', { class: 'modal-close', type: 'button', 'aria-label': 'Close', 'data-closes': '' }, '×'),
  );
  const topic = el('select', { class: 'select', id: 'drw-topic' });
  topic.append(el('option', {}, 'Design'), el('option', {}, 'Code'));
  const field = el('div', { class: 'field' });
  field.append(el('label', { class: 'select-label', for: 'drw-topic' }, 'Topic'), topic);
  const channels = el('fieldset', { class: 'check' });
  const option = (value, label) => {
    const row = el('label', { class: 'check-option' });
    row.append(el('input', { type: 'checkbox', name: 'ch', value }), ` ${label}`);
    return row;
  };
  channels.append(el('legend', { class: 'label' }, 'Channels'), option('mail', 'Mail'), option('rss', 'RSS'));
  const body = el('div', { class: 'modal-body' });
  body.append(field, channels);
  const foot = el('div', { class: 'modal-foot' });
  foot.append(
    el('button', { class: 'btn btn-ghost', type: 'button', 'data-closes': '' }, 'Cancel'),
    el('button', { class: 'btn btn-primary', type: 'button', 'data-closes': '' }, 'Proceed'),
  );
  dlg.append(head, body, foot);
  wrap.append(opener, dlg);
  modal(opener, dlg);
  return wrap;
};

export default {
  title: 'Componenti/Drawer',
  render: (args) => drawer(args),
  args: { title: 'Filters' },
};

export const Closed = {};
// open: showModal() puts the dialog on the top layer; the browser traps focus, closes on Escape and gives focus back to the opener
export const Open = { play: ({ canvasElement }) => canvasElement.querySelector('[data-opens]').click() };
