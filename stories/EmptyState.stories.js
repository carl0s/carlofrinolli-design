// Componenti/Empty state — markup from DESIGN.md § Empty state and skill/HTML.md: a composition with no class of its own,
// .section.is-centered + .h3 + .text + one button. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

const empty = ({ title = 'No results' } = {}) => {
  const s = el('section', { class: 'section is-centered' });
  s.append(
    el('h3', { class: 'h3' }, title),
    el('p', { class: 'text' }, 'Try another search.'),
    el('button', { class: 'btn btn-primary', type: 'button' }, 'Clear search'),
  );
  return s;
};

export default {
  title: 'Componenti/Empty state',
  render: (args) => empty(args),
  args: { title: 'No results' },
};

export const Default = {};
// where the list would be: under the list's own heading, so the h3 sits one level below it
export const InList = {
  render: (args) => {
    const wrap = el('div');
    wrap.append(el('h2', { class: 'h2' }, 'Notes'), empty(args));
    return wrap;
  },
};
