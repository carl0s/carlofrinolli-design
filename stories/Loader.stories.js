// Componenti/Loader — markup from DESIGN.md § Loader and skill/HTML.md. Styles come from styles/*.css, unchanged.
// The motion is the file assets/loader.svg (served by Storybook at /assets); under reduced motion the <picture> swaps in assets/mark.svg.
import { el } from './_dom.js';

const loader = ({ size = '', label = 'Loading', named = false } = {}) => {
  const l = el('div', { class: ['loader', size].filter(Boolean).join(' '), role: 'status' });
  if (named) l.setAttribute('aria-label', 'Loading');
  const pic = el('picture');
  pic.append(
    el('source', { srcset: 'assets/mark.svg', media: '(prefers-reduced-motion: reduce)' }),
    el('img', { class: 'loader-mark', src: 'assets/loader.svg', alt: '' }),
  );
  l.append(pic);
  if (label) l.append(el('span', { class: 'loader-label' }, label));
  return l;
};

export default {
  title: 'Componenti/Loader',
  render: (args) => loader(args),
  args: { label: 'Loading' },
};

export const Default = {};
export const Large = { args: { size: 'loader-lg' } };
export const ExtraLarge = { args: { size: 'loader-xl' } };
// without a label the .loader carries an aria-label
export const NoLabel = { args: { label: '', named: true } };
