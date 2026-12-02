// Componenti/Switch — markup from DESIGN.md § Switch. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

const sw = ({ label = 'Show dates', checked = false, disabled = false }) => {
  const l = el('label', { class: 'switch' });
  const i = el('input', { type: 'checkbox', role: 'switch' });
  i.checked = checked;
  i.disabled = disabled;
  l.append(i, ` ${label}`);
  return l;
};

export default {
  title: 'Componenti/Switch',
  render: (args) => sw(args),
  args: { label: 'Show dates' },
};

export const Off = {};
export const On = { args: { checked: true } };
export const Disabled = { args: { disabled: true } };
export const DisabledOn = { args: { disabled: true, checked: true } };
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('input').focus() };
// it commits on change: one click on the label turns it on
export const Toggle = { play: ({ canvasElement }) => canvasElement.querySelector('label').click() };
