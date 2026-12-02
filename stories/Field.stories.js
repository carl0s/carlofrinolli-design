// Componenti/Input textarea select — markup from DESIGN.md § Input · textarea · select and skill/HTML.md § Form controls.
// Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';
import { textareaCount } from './_behaviours.js';

const field = (...children) => {
  const f = el('div', { class: 'field' });
  f.append(...children);
  return f;
};
const input = ({ label = 'Email', help = 'Where the answer goes.' } = {}) =>
  field(
    el('label', { class: 'label', for: 'email' }, label),
    el('p', { class: 'help', id: 'email-help' }, help),
    el('input', { class: 'input', id: 'email', type: 'email', 'aria-describedby': 'email-help' }),
  );
const textarea = ({ id = 'msg', label = 'Message', count } = {}) => {
  const t = el('textarea', { class: 'textarea', id });
  if (count === undefined) { t.setAttribute('rows', '4'); return field(el('label', { class: 'label label-sm', for: id }, label), t); }
  t.setAttribute('maxlength', String(count));
  t.setAttribute('aria-describedby', `${id}-count`);
  const wrap = el('span', { class: 'textarea-wrap' });
  wrap.append(t, el('span', { class: 'textarea-count', id: `${id}-count` }, `0 / ${count}`), el('span', { class: 'textarea-status', 'aria-live': 'polite' }));
  textareaCount(wrap);
  return field(el('label', { class: 'label label-sm', for: id }, label), wrap);
};
const select = ({ disabled = false } = {}) => {
  const s = el('select', { class: 'select', id: 'topic' });
  s.append(el('option', {}, 'Design'), el('option', {}, 'Code'));
  s.disabled = disabled;
  return field(
    el('label', { class: 'select-label', for: 'topic' }, 'Topic'),
    el('p', { class: 'select-help' }, 'I can be useful in'),
    s,
  );
};
// type into a field the way a person does: set the value, fire input
const type = (node, text) => { node.value = text; node.dispatchEvent(new Event('input', { bubbles: true })); };

export default {
  title: 'Componenti/Input textarea select',
  render: (args) => input(args),
  args: { label: 'Email' },
};

export const Input = {};
export const InputStrong = {
  render: () => field(
    el('label', { class: 'label label-sm', for: 'code' }, 'Code'),
    el('input', { class: 'input input-strong', id: 'code' }),
  ),
};
export const Textarea = { render: () => textarea() };
// the optional count: maxlength, the count in the corner the grip left
export const TextareaCount = {
  render: () => textarea({ id: 'bio', label: 'Bio', count: 280 }),
  play: ({ canvasElement }) => type(canvasElement.querySelector('textarea'), 'A few lines about me'),
};
export const TextareaLimit = {
  render: () => textarea({ id: 'tag', label: 'Tagline', count: 20 }),
  play: ({ canvasElement }) => type(canvasElement.querySelector('textarea'), 'x'.repeat(20)),
};
export const Invalid = {
  render: () => field(
    el('label', { class: 'label', for: 'bad' }, 'Name'),
    el('input', { class: 'input', id: 'bad', 'aria-invalid': 'true', 'aria-describedby': 'bad-help' }),
    el('p', { class: 'help is-error', id: 'bad-help' }, 'A name is required.'),
  ),
};
export const TextareaInvalid = {
  render: () => field(
    el('label', { class: 'label label-sm', for: 'msg-bad' }, 'Message'),
    el('textarea', { class: 'textarea', id: 'msg-bad', rows: '4', 'aria-invalid': 'true', 'aria-describedby': 'msg-bad-help' }),
    el('p', { class: 'help is-error', id: 'msg-bad-help' }, 'A message is required.'),
  ),
};
export const SelectInvalid = {
  render: () => {
    const s = el('select', { class: 'select', id: 'topic-bad', 'aria-invalid': 'true', 'aria-describedby': 'topic-bad-help' });
    s.append(el('option', {}, 'Design'), el('option', {}, 'Code'));
    return field(
      el('label', { class: 'select-label', for: 'topic-bad' }, 'Topic'),
      s,
      el('p', { class: 'help is-error', id: 'topic-bad-help' }, 'A topic is required.'),
    );
  },
};
export const Disabled = {
  render: () => {
    const i = el('input', { class: 'input', id: 'off-input' });
    const t = el('textarea', { class: 'textarea', id: 'off-text', rows: '4' });
    i.disabled = true;
    t.disabled = true;
    const box = el('div');
    box.append(
      field(el('label', { class: 'label', for: 'off-input' }, 'Email'), i),
      field(el('label', { class: 'label label-sm', for: 'off-text' }, 'Message'), t),
      select({ disabled: true }),
    );
    return box;
  },
};
export const NativeSelect = { render: () => select() };
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.input').focus() };
