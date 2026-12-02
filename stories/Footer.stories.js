// Componenti/Footer — markup from DESIGN.md § Footer and skill/HTML.md. Styles come from styles/*.css, unchanged.
// Each width shows its own set: the phone has the brand and no links, the tablet the links and no brand, the desktop both.
// The social icons are the page's: the DS has no icon set and the slot takes any 24-unit SVG in currentColor (Material mail and rss_feed here).
import { el, svg } from './_dom.js';
import { withNote } from './_fixtures.js';

const MAIL = 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z';
const RSS = 'M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19 7.38 20 6.18 20 5 20 4 19 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27zm0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93z';

const footer = ({ name = 'Carlo' } = {}) => {
  const f = el('footer', { class: 'footer' });
  const nav = el('nav', { class: 'footer-nav', 'aria-label': 'Footer' });
  for (const [href, text] of [['/', 'Home page'], ['/about-me', 'About me'], ['/contact', 'Contact me']]) nav.append(el('a', { class: 'footer-link', href }, text));
  const brand = el('a', { class: 'footer-brand', href: '/' });
  const brandName = el('span', { class: 'footer-brand-name' });
  brandName.append(document.createTextNode(name), el('br'), document.createTextNode('Frinolli'));
  brand.append(el('span', { class: 'footer-brand-lead' }, 'So, this was'), brandName, el('span', { class: 'footer-brand-tag' }, 'Design visionary'));
  const start = el('div', { class: 'footer-start' });
  start.append(brand, el('p', { class: 'footer-find' }, 'Find me on the interwebs'));
  const top = el('div', { class: 'footer-top' });
  top.append(nav, start);

  const social = el('div', { class: 'footer-social' });
  for (const [href, label, d] of [['mailto:scrivi@carlofrinolli.it', 'Mail', MAIL], ['/feed.xml', 'RSS feed', RSS]]) {
    const a = el('a', { class: 'footer-social-link', href, 'aria-label': label });
    a.append(svg({ viewBox: '0 0 24 24', 'aria-hidden': 'true' }, d));
    social.append(a);
  }
  const legal = el('p', { class: 'footer-legal' });
  legal.append(document.createTextNode('© 2002 - 2026 - CarloFrinolli - '), el('a', { href: '/privacy' }, 'Privacy Policy'), document.createTextNode(' - '), el('a', { href: '/login' }, 'Login'));
  const bottom = el('div', { class: 'footer-bottom' });
  bottom.append(social, legal);
  f.append(top, bottom);
  return withNote(f, 'The social icons are the page\'s: the DS has no icon set, the slot takes any 24-unit SVG in currentColor (Material mail and rss_feed here).');
};

const at = (key) => ({ globals: { viewport: { value: key, isRotated: false } } });

export default {
  title: 'Componenti/Footer',
  render: (args) => footer(args),
  args: { name: 'Carlo' },
  parameters: { layout: 'fullscreen' },
};

export const Mobile = at('w375');
export const Tablet = at('w768');
export const Desktop = at('w1440');
