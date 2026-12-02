// Componenti/Date picker — markup from DESIGN.md § Date picker and skill/HTML.md: the native <input type="date"> in .input, in a .field.
// A composition with no class of its own and no calendar of the system's. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

const picker = ({ label = 'Date', help, invalid = false, disabled = false } = {}) => {
  const f = el('div', { class: 'field' });
  const i = el('input', { class: 'input', id: 'when', type: 'date' });
  const note = (cls, text) => el('p', { class: cls, id: 'when-help' }, text);
  f.append(el('label', { class: 'label', for: 'when' }, label));
  if (help) f.append(note('help', help));
  i.disabled = disabled;
  f.append(i);
  if (invalid) f.append(note('help is-error', 'A date is required.'));
  if (help || invalid) i.setAttribute('aria-describedby', 'when-help');
  if (invalid) i.setAttribute('aria-invalid', 'true');
  return f;
};

export default {
  title: 'Componenti/Date picker',
  render: (args) => picker(args),
  args: { label: 'Date' },
};

export const Default = {};
export const WithHelp = { args: { help: 'Pick a day.' } };
export const Invalid = { args: { invalid: true } };
export const Disabled = { args: { disabled: true } };
