// Componenti/Select listbox — markup from DESIGN.md § Input · textarea · select (Select · listbox) and skill/HTML.md § Form controls.
// Styles come from styles/*.css, unchanged. The keyboard contract is the host's script (_behaviours.js).
import { el, svg } from './_dom.js';
import { listbox } from './_behaviours.js';

const OPTIONS = ['Design', 'Code', 'Research', 'Strategy'];
const CHECK = 'M7 12.5l3 3 7-7.5';

let seq = 0; // ids are unique per render: two selects on one page share none
const select = ({ label = 'Topic', disabled = false } = {}) => {
  const id = `topic${++seq}`;
  const field = el('div', { class: 'field' });
  field.append(el('span', { class: 'select-label', id: `${id}-l` }, label));
  const wrap = el('div', { class: 'select-wrap' });
  const trigger = el('button', {
    class: 'select select-trigger', type: 'button', role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false',
    'aria-labelledby': `${id}-l ${id}-v`, 'aria-controls': `${id}-m`,
  });
  trigger.disabled = disabled;
  trigger.append(el('span', { class: 'select-value', id: `${id}-v` }, OPTIONS[0]));
  const menu = el('ul', { class: 'select-menu', role: 'listbox', id: `${id}-m`, 'aria-labelledby': `${id}-l` });
  menu.hidden = true;
  OPTIONS.forEach((name, i) => {
    const o = el('li', { class: 'select-option', role: 'option', id: `${id}-o${i}`, 'aria-selected': String(i === 0) });
    o.append(el('span', {}, name), svg({ class: 'select-check', viewBox: '0 0 24 24', 'aria-hidden': 'true' }, CHECK));
    menu.append(o);
  });
  wrap.append(trigger, menu);
  field.append(wrap);
  listbox(wrap);
  return field;
};

export default {
  title: 'Componenti/Select listbox',
  render: (args) => select(args),
  args: { label: 'Topic' },
};

const key = (node, k) => node.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

export const Closed = {};
// open: the menu under the trigger, the selected option active, the chevron turned
export const Open = { play: ({ canvasElement }) => canvasElement.querySelector('.select-trigger').click() };
// the keyboard contract end to end: Down opens, Down moves, Enter commits
export const Keyboard = {
  play: ({ canvasElement }) => {
    const t = canvasElement.querySelector('.select-trigger');
    t.focus();
    for (const k of ['ArrowDown', 'ArrowDown', 'Enter']) key(t, k);
  },
};
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.select-trigger').focus() };
export const Disabled = { args: { disabled: true } };
