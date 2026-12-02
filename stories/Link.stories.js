// Componenti/Link — markup from skill/HTML.md § Link. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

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
