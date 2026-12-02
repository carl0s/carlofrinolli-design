// Componenti/Swatch — markup from DESIGN.md § Swatch. Styles come from styles/*.css, unchanged.
// The fill is a colour token, set through --sw on the instance.
import { el } from './_dom.js';

const TOKEN = 'var(--accent)';
const marker = () => {
  const p = el('p');
  p.append(el('span', { class: 'swatch', style: `--sw:${TOKEN}` }), ' Accent');
  return p;
};
const tile = (extra = '') => {
  const t = el('div', { class: ['swatch-tile', extra].filter(Boolean).join(' ') });
  const meta = el('div', { class: 'swatch-tile-meta' });
  meta.append(el('span', { class: 'swatch-tile-name' }, 'Accent'), el('span', { class: 'swatch-tile-hex' }, '--accent'));
  t.append(el('div', { class: 'swatch-tile-fill', style: `--sw:${TOKEN}` }), meta);
  return t;
};

export default {
  title: 'Componenti/Swatch',
  render: () => marker(),
};

export const Marker = {};
export const Tile = { render: () => tile() };
export const TileRow = { render: () => tile('is-row') };
