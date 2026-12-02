// Componenti/Badge — markup from DESIGN.md § Badge. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

export default {
  title: 'Componenti/Badge',
  render: ({ label, variant = '' }) => el('span', { class: ['badge', variant].filter(Boolean).join(' ') }, label),
  args: { label: 'Live' },
};

export const Default = {};
export const Filled = { args: { variant: 'badge-filled', label: 'Featured' } };
export const Accent = { args: { variant: 'badge-accent', label: 'Shipped' } };
export const Muted = { args: { variant: 'badge-muted', label: 'Archive' } };
