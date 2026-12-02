// Componenti/Text input search — markup from skill/HTML.md § Form controls. Styles come from styles/*.css, unchanged.
import { el, svg } from './_dom.js';

const search = ({ label = 'Search' }) => {
  const f = el('label', { class: 'search-field' });
  f.append(
    svg({ class: 'search-icon', viewBox: '0 0 16 16', 'aria-hidden': 'true' }, 'M13.5 13.5l-3.1-3.1'),
    el('input', { class: 'search-input', type: 'search', placeholder: label, 'aria-label': label }),
  );
  // the DS icon is a circle and a stroke
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('cx', '7'); c.setAttribute('cy', '7'); c.setAttribute('r', '4.75');
  f.querySelector('svg').prepend(c);
  return f;
};

export default {
  title: 'Componenti/Text input search',
  render: (args) => search(args),
  args: { label: 'Search' },
};

export const Default = {};
// the focus ring of theme.css goes round the whole bar
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.search-input').focus() };
