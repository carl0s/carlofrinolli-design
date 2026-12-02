// Componenti/Button round — markup from DESIGN.md § Button · round (Icon only). Styles come from styles/*.css, unchanged.
import { el, icon } from './_dom.js';

const round = ({ label = 'Copy link', extra = '' } = {}) => {
  const b = el('button', { class: ['btn-round', extra].filter(Boolean).join(' '), type: 'button', 'aria-label': label });
  b.append(icon());
  return b;
};

export default {
  title: 'Componenti/Button round',
  render: ({ label }) => round({ label }),
  args: { label: 'Copy link' },
};

// two or more sit in .btn-round-row: the article's share row
export const Row = {
  render: ({ label }) => {
    const row = el('div', { class: 'btn-round-row' });
    const a = el('a', { class: 'btn-round', href: '/share', 'aria-label': 'Share on LinkedIn' });
    a.append(icon());
    row.append(a, round({ label }));
    return row;
  },
};
export const Float = { render: () => round({ label: 'Scroll to top', extra: 'is-float' }) };
export const Filled = { render: () => round({ label: 'Cookie preferences', extra: 'is-filled notice-reopen' }) };
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.btn-round').focus() };
export const Disabled = {
  render: ({ label }) => {
    const b = round({ label });
    b.disabled = true;
    return b;
  },
};
