// Componenti/Header nav — markup from DESIGN.md § Header / Nav and skill/HTML.md. Styles come from styles/*.css, unchanged.
// The top bar (.navbar-mobile-top) is the same at every width; the menu (.navbar) is fixed over the page and hidden until the toggle.
// The DS leaves the script to the host: the toggle, the language list (click, click outside, Escape) are in _behaviours.js.
// .navbar-mobile-menu is in the registry and the sheet, with no markup in the DS (the menu is .navbar): not shown.
// The viewport tool is set to the reference widths: 375, 768, 1440 (.storybook/preview.js).
import { el, svg, icon } from './_dom.js';
import { headerNav } from './_behaviours.js';
import { uid, note } from './_fixtures.js';

// Material "language": the globe of the DS example. The chevron is the borrowed expand_more (icon() in _dom.js)
const GLOBE = 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z';
const LANGS = [['en', 'EN', 'English'], ['it', 'IT', 'Italian']];
const LINKS = [['/', 'Home'], ['/about-me', 'About me'], ['/contact', 'Contact']];

const header = ({ brand = 'Carlo Frinolli', current = 'it' } = {}) => {
  const root = el('div');
  const menuId = uid('menu');
  const listId = uid('lang-list');
  const [, code, name] = LANGS.find(([l]) => l === current);

  const lang = el('button', { class: 'nav-lang', type: 'button', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-controls': listId, 'aria-label': `Language: ${name}` });
  const chevron = icon();
  chevron.setAttribute('class', 'nav-lang-chevron');
  lang.append(svg({ viewBox: '0 0 24 24', 'aria-hidden': 'true' }, GLOBE), document.createTextNode(code), chevron);
  const list = el('ul', { class: 'nav-lang-menu', id: listId, 'aria-label': 'Language' });
  for (const [l, c] of LANGS) {
    const a = el('a', { class: 'nav-lang-item', href: `/${l}`, lang: l, hreflang: l }, c);
    if (l === current) a.setAttribute('aria-current', 'true');
    const li = el('li');
    li.append(a);
    list.append(li);
  }
  const group = el('div', { class: 'nav-lang-group' });
  group.append(lang, list);
  const toggle = el('button', { class: 'nav-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': menuId, 'aria-label': 'Menu' });
  toggle.append(el('span'), el('span'));
  const end = el('div', { class: 'nav-end' });
  end.append(group, toggle);
  const brandLink = el('a', { class: 'nav-brand', href: '/' });
  brandLink.append(el('img', { src: '/assets/mark-ink.svg', alt: '' }), document.createTextNode(brand));
  const bar = el('header', { class: 'navbar-mobile-top' });
  bar.append(end, brandLink);

  const menu = el('nav', { class: 'navbar', id: menuId, 'aria-label': 'Main' });
  menu.hidden = true;
  for (const [href, text] of LINKS) menu.append(el('a', { class: 'nav-link', href }, text));
  root.append(bar, menu, note('The menu is .navbar. .navbar-mobile-menu is in the registry with no markup in the DS: not shown. Arrow keys in the language list are not in the DS: Tab walks the links.'));
  headerNav(root);
  return root;
};

const at = (key) => ({ globals: { viewport: { value: key, isRotated: false } } });

export default {
  title: 'Componenti/Header nav',
  render: (args) => header(args),
  args: { brand: 'Carlo Frinolli', current: 'it' },
  parameters: { layout: 'fullscreen' },
};

export const Mobile = at('w375');
export const Tablet = at('w768');
export const Desktop = at('w1440');
// the toggle: the bars turn into an X and the menu fades in over the page
export const MenuOpen = { ...at('w375'), play: ({ canvasElement }) => canvasElement.querySelector('.nav-toggle').click() };
// the language list under the button, the chevron turned over
export const LanguageOpen = { ...at('w1440'), play: ({ canvasElement }) => canvasElement.querySelector('.nav-lang').click() };
// open from the keyboard, focus on the current language; Escape closes it and gives focus back to the button
export const LanguageKeyboard = {
  ...at('w1440'),
  play: ({ canvasElement }) => {
    const lang = canvasElement.querySelector('.nav-lang');
    lang.focus();
    lang.click();
    canvasElement.querySelector('.nav-lang-item[aria-current="true"]').focus();
  },
};
