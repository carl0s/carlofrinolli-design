// Componenti/Avatar — markup from DESIGN.md § Avatar and skill/HTML.md. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

// a stand-in picture: the DS ships no portrait (a transparent 1 x 1 gif)
const PICTURE = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const initials = (size = '', name = 'Dana Vale', text = 'DV') =>
  el('span', { class: ['avatar', size].filter(Boolean).join(' '), role: 'img', 'aria-label': name }, text);

export default {
  title: 'Componenti/Avatar',
  render: () => initials(),
};

export const Initials = {};
export const Small = { render: () => initials('avatar-sm') };
export const Large = { render: () => initials('avatar-lg') };
export const Image = {
  render: () => {
    const a = el('span', { class: 'avatar avatar-lg' });
    a.append(el('img', { class: 'avatar-img', src: PICTURE, alt: 'Dana Vale' }));
    return a;
  },
};
export const Group = {
  render: () => {
    const g = el('div', { class: 'avatar-group' });
    g.append(initials(), initials('', 'Ivo Mar', 'IM'));
    return g;
  },
};
