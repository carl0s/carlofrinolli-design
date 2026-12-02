// Componenti/Checkbox radio — markup from skill/HTML.md § Form controls. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

const option = (kind, name, value, label, { checked = false, disabled = false } = {}) => {
  const row = el('label', { class: `${kind}-option` });
  const i = el('input', { type: kind === 'check' ? 'checkbox' : 'radio', name, value });
  i.checked = checked;
  i.disabled = disabled;
  row.append(i, ` ${label}`);
  return row;
};
const group = (kind, legend, ...options) => {
  const f = el('fieldset', { class: kind });
  f.append(el('legend', { class: 'label' }, legend), ...options);
  return f;
};
const checks = (state = {}) => group('check', 'Channels', option('check', 'ch', 'mail', 'Mail', state.mail), option('check', 'ch', 'rss', 'RSS', state.rss));
const radios = (state = {}) => group('radio', 'Size', option('radio', 'sz', 's', 'Small', { checked: true, ...state.s }), option('radio', 'sz', 'l', 'Large', state.l));

export default {
  title: 'Componenti/Checkbox radio',
  render: () => checks(),
};

export const Checkbox = {};
export const Radio = { render: () => radios() };
export const Checked = { render: () => checks({ mail: { checked: true } }) };
export const Disabled = {
  render: () => {
    const box = el('div');
    box.append(
      checks({ mail: { disabled: true }, rss: { disabled: true, checked: true } }),
      radios({ s: { disabled: true }, l: { disabled: true } }),
    );
    return box;
  },
};
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('input').focus() };
