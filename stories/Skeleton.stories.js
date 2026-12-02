// Componenti/Skeleton — markup from DESIGN.md § Skeleton and skill/HTML.md. Styles come from styles/*.css, unchanged.
// The pulse stops under reduced motion (theme.css), which the browser applies from the system setting.
import { el } from './_dom.js';

const stack = (...shapes) => {
  const s = el('div', { class: 'skeleton-stack', role: 'status', 'aria-busy': 'true', 'aria-label': 'Loading' });
  s.append(...shapes.map((c) => el('div', { class: c })));
  return s;
};

export default {
  title: 'Componenti/Skeleton',
  render: () => stack('skeleton-line', 'skeleton-line is-short', 'skeleton-block'),
};

export const Stack = {};
export const Circle = { render: () => stack('skeleton-circle') };
