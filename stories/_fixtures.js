// Shared by the Componenti/* card, container and type-role stories. Not a story file and not a test file.
// Real DS markup built with createElement and textContent. The DS ships no photograph: the picture is the DS's own mark.
import { el } from './_dom.js';

export const PICTURE = '/assets/brand-mark.svg';
export const PICTURE_ALT = 'The CarloFrinolli mark';

let seq = 0;
/** A unique id per render, so two stories on one page never share a target. */
export const uid = (prefix) => `${prefix}${++seq}`;

export const CASES = [
  { eyebrow: 'Service design', title: 'Nine thousand six hundred minutes down to ten', kicker: 'Accredia', caption: 'The monthly process, before the rebuild.', body: 'A manual process of 9,600 minutes a month, rebuilt without AI and on open source products.' },
  { eyebrow: 'Accessibility', title: 'Five products shipped accessible by design', kicker: 'Caffeina', caption: 'One team of fourteen, five products.', body: 'Accessibility moved from the final review to the first sketch, product by product.' },
  { eyebrow: 'Community', title: 'Two thousand designers around one table', kicker: 'WUDRome', caption: 'Meetups in Rome since 2014.', body: 'A community of over 2,000 professionals that still meets in person.' },
];

const link = (cls, href, text) => el('a', { class: cls, href }, text);

/** The DS card (DESIGN.md § Card): eyebrow, title, kicker, media, caption, body, actions. */
export function card({ eyebrow, title, kicker, caption, body, ruled = false, slug = 'case' } = CASES[0]) {
  const a = el('article', { class: ruled ? 'card card-ruled' : 'card' });
  const actions = el('div', { class: 'card-actions' });
  actions.append(link('btn btn-primary', `/work/${slug}`, 'Open'), link('btn btn-ghost btn-lg', `/work/${slug}#details`, 'Details'));
  a.append(
    el('p', { class: 'card-eyebrow eyebrow' }, eyebrow),
    el('h3', { class: 'card-title h3' }, title),
    el('p', { class: 'card-kicker kicker' }, kicker),
    el('img', { class: 'card-media', src: PICTURE, alt: PICTURE_ALT }),
    el('p', { class: 'card-caption caption' }, caption),
    el('p', { class: 'card-body text-small' }, body),
    actions,
  );
  return a;
}

/** The three cards of the grid, each with its own slug. */
export const cards = ({ title, ruled } = {}) => CASES.map((c, i) => card({ ...c, ...(i === 0 && title ? { title } : {}), ruled, slug: `case-${i + 1}` }));

/** A short note under a story, shown in Storybook: how it was built where the DS has no example, or a warning the DS states. */
export const note = (text) => el('p', { class: 'text-small text-muted', 'data-note': '' }, text);
/** The node, then its note, in one box. */
export const withNote = (node, text) => { const d = el('div'); d.append(node, note(text)); return d; };

/** The work tile (DESIGN.md § Card, Gallery): the whole tile is the link. */
export const TILES = [
  { title: 'Accredia', lead: 'Nine thousand six hundred minutes down to ten', tags: 'SERVICE DESIGN · OPEN SOURCE' },
  { title: 'Caffeina', lead: 'Five products, accessible by design', tags: 'ACCESSIBILITY · PRODUCT' },
  { title: 'WUDRome', lead: 'A community in Rome since 2014', tags: 'COMMUNITY · EVENTS' },
  { title: 'DESaiN', lead: 'A podcast and a newsletter on AI and design', tags: 'PODCAST · NEWSLETTER' },
];
export function tile({ title, lead, tags }, i = 0) {
  const leadId = uid('case-lead');
  const tagsId = uid('case-tags');
  const titleId = uid('case-title');
  const a = el('a', { class: 'card-gallery', href: `/case-study/${i + 1}`, 'aria-labelledby': `${leadId} ${tagsId} ${titleId}` });
  a.append(el('img', { class: 'card-gallery-media', src: PICTURE, alt: PICTURE_ALT, width: '400', height: '300' }));
  const text = el('div', { class: 'card-gallery-text' });
  const l = el('p', { class: 'card-gallery-lead' });
  l.append(el('span', { id: leadId }, lead), el('br'), el('strong', { id: tagsId }, tags));
  text.append(l, el('p', { class: 'card-gallery-title', id: titleId }, title));
  a.append(text);
  return a;
}
export const galleryGrid = (list = TILES) => {
  const g = el('div', { class: 'card-gallery-grid' });
  list.forEach((t, i) => g.append(tile(t, i)));
  return g;
};

/** A card variant that is a heading and a line: timeline, numerals, stacked, article (DESIGN.md / skill/HTML.md). */
export function plainCard(extra, title, body, lead) {
  const a = el('article', { class: ['card', extra].filter(Boolean).join(' ') });
  if (lead) a.append(lead);
  a.append(el('h3', { class: 'h3' }, title), el('p', { class: 'text-small' }, body));
  return a;
}
export const grid = (children) => { const g = el('div', { class: 'card-grid' }); g.append(...children); return g; };
