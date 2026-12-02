// Componenti/Link — markup from skill/HTML.md § Link. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';
import { disabledLink } from './_behaviours.js';

const link = ({ label = 'the source' }) => {
  const p = el('p', { class: 'text' }, 'Read ');
  p.append(el('a', { class: 'link', href: '/source' }, label), ' before the summary.');
  return p;
};

export default {
  title: 'Componenti/Link',
  render: (args) => link(args),
  args: { label: 'the source' },
};

export const Default = {};
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.link').focus() };
// a link has no disabled attribute: aria-disabled="true" dims it as the button, the page stops the click
export const Disabled = {
  render: ({ label }) => {
    const p = link({ label });
    const a = p.querySelector('.link');
    a.setAttribute('aria-disabled', 'true');
    disabledLink(a);
    return p;
  },
};
