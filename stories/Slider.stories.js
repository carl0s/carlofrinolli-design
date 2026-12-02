// Componenti/Slider — markup from DESIGN.md § Slider. Styles come from styles/*.css, unchanged.
// The fill and the printed value are the host's script (_behaviours.js).
import { el } from './_dom.js';
import { slider } from './_behaviours.js';

const build = ({ label = 'Volume', disabled = false }) => {
  const root = el('div', { class: 'slider' });
  const head = el('div', { class: 'slider-head' });
  head.append(
    el('label', { class: 'label label-sm', for: 'vol' }, label),
    el('output', { class: 'slider-value', for: 'vol' }, '40'),
  );
  const input = el('input', { class: 'slider-input', id: 'vol', type: 'range', min: '0', max: '100', step: '5', value: '40' });
  input.disabled = disabled;
  const scale = el('div', { class: 'slider-scale', 'aria-hidden': 'true' });
  scale.append(el('span', {}, '0'), el('span', {}, '100'));
  root.append(head, input, scale);
  slider(root);
  return root;
};

export default {
  title: 'Componenti/Slider',
  render: (args) => build(args),
  args: { label: 'Volume' },
};

export const Default = {};
export const Disabled = { args: { disabled: true } };
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.slider-input').focus() };
// move the thumb: the fill and the value follow
export const Drag = {
  play: ({ canvasElement }) => {
    const input = canvasElement.querySelector('.slider-input');
    input.value = '75';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  },
};
