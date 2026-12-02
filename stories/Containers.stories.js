// Componenti/Containers — the layout rules of DESIGN.md § Layout · Containers, shown with real DS children. A container places components and
// draws nothing: no specimen, no states. The class is used as written.
// Shown on their own pages, not repeated here: .btn-round-row (Button round, Row), .avatar-group (Avatar, Group), .toast-region (Toast),
// .skeleton-stack (Skeleton), .table-scroll (Table). Not shown: .notice-layer, fixed over the whole viewport with a scrim (Notice bar renders the bar without it).
// The page's own width decides the columns: the viewport tool (375, 768, 1440) shows one, two and three columns of .card-grid.
import { el } from './_dom.js';
import { cards, galleryGrid, grid, CASES, TILES, withNote, PICTURE, PICTURE_ALT } from './_fixtures.js';

const p = (cls, text, tag = 'p') => el(tag, { class: cls }, text);
const section = (cls, title, ...extra) => {
  const s = el('section', { class: cls });
  s.append(
    p('eyebrow', 'Method'),
    p('h2', title, 'h2'),
    p('lead', 'A stylesheet says what a page could look like. The rendered page says what it does.'),
    p('text', 'Every value in the system has a measure behind it, written next to the rule it explains.'),
    ...extra,
  );
  return s;
};
const figure = (valueCls, value, ...rest) => { const d = el('div'); d.append(p(valueCls, value), ...rest); return d; };

export default {
  title: 'Componenti/Containers',
  render: ({ title }) => section('section', title),
  args: { title: 'Read the page before the stylesheet' },
};

// .section: a centred column, padding --s-6 --s-4, --s-20 --s-16 from 1024px
export const Section = {};
// .section-ground fills the block with the ground
export const SectionGround = { render: ({ title }) => section('section section-ground', title) };
// .section-tall takes the deeper paddings
export const SectionTall = { render: ({ title }) => section('section section-tall', title) };
export const SectionHero = { render: ({ title }) => section('section section-hero', title) };
// .is-centered centres the section's text and its direct children (the roles set their own start alignment)
export const SectionCentered = { render: ({ title }) => section('section is-centered', title) };
// the ink wash at 5 % behind a content image; the corners soften under the pointer
export const MediaWell = {
  render: () => {
    const w = el('div', { class: 'media-well' });
    w.append(el('img', { src: PICTURE, alt: PICTURE_ALT }));
    return w;
  },
};
// one column, two from 700px, three from 1024px
export const CardGrid = { render: ({ title }) => grid(cards({ title })), args: { title: CASES[0].title } };
// work tiles: one column, two from 700px, still two at desktop
export const CardGalleryGrid = { render: ({ title }) => galleryGrid(TILES.map((t, i) => (i === 0 ? { ...t, title } : t))), args: { title: TILES[0].title } };
// a card's actions in one wrapping row, the primary first
export const CardActions = {
  render: () => {
    const a = el('div', { class: 'card-actions' });
    a.append(el('a', { class: 'btn btn-primary', href: '/work/accredia' }, 'Open the case study'), el('a', { class: 'btn btn-ghost btn-lg', href: '/work/accredia#details' }, 'Details'), el('a', { class: 'btn btn-ghost', href: '/work' }, 'All work'));
    return a;
  },
};
// KPIs stack in one column on the accent title
export const KpiGrid = {
  args: { title: 'Reach' },
  render: ({ title }) => {
    const s = el('section', { class: 'kpi' });
    const g = el('div', { class: 'kpi-grid' });
    g.append(
      figure('kpi-value', '12 400', p('kpi-trend', '+8 % this month')),
      figure('kpi-value', '9 600', p('kpi-trend', 'minutes a month, before the rebuild')),
      figure('kpi-value', '10', p('kpi-trend', 'minutes a month, after it')),
    );
    s.append(p('kpi-title', title, 'h3'), g);
    return s;
  },
};
// statistics sit two across; .stats-title.is-ink is the ink title
export const StatsGrid = {
  args: { title: 'In numbers' },
  render: ({ title }) => {
    const s = el('section', { class: 'stats' });
    const g = el('div', { class: 'stats-grid' });
    g.append(
      figure('stats-value', '2 000+', p('stats-label', 'professionals in the community')),
      figure('stats-value', '14', p('stats-label', 'people in the Caffeina design team')),
      figure('stats-value', '5', p('stats-label', 'products accessible by design')),
      figure('stats-value', '2014', p('stats-label', 'the first meetup')),
    );
    s.append(p('stats-title is-ink', title, 'h3'), g);
    return withNote(s, 'No markup example in the DS for .stats and .stats-grid: built like the .kpi block of the DS example (title, grid, one div per figure).');
  },
};
// a progress bar under its own section title
export const ProgressBlock = {
  args: { title: 'Progress' },
  render: ({ title }) => {
    const s = el('section', { class: 'progress-block' });
    const bar = el('div', { class: 'progress', role: 'progressbar', 'aria-valuenow': '64', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Case study draft' });
    const track = el('div', { class: 'progress-track' });
    track.append(el('div', { class: 'progress-fill', style: 'width:64%' }));
    bar.append(el('span', { class: 'progress-label' }, 'Case study draft'), track, el('span', { class: 'progress-value' }, '64 %'));
    s.append(p('progress-title', title, 'h3'), bar);
    return s;
  },
};
