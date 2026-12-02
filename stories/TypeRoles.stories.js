// Componenti/Type roles — markup from DESIGN.md § Typography · Roles in markup and skill/HTML.md. Styles come from styles/*.css, unchanged.
// A role gives text its voice and nothing else: no anatomy, no states. One story per group of roles.
// The DS has no markup for .caption-mono, .kpi-comparison, .stats-value and .stats-label (class lists only): they sit on a <p> like their
// siblings. .stats-icon is a glyph slot with no markup in the DS: not shown. The picture in Captions is the DS mark.
import { el } from './_dom.js';
import { PICTURE, PICTURE_ALT, note } from './_fixtures.js';

const box = (...nodes) => { const d = el('div'); d.append(...nodes); return d; };
const p = (cls, text, tag = 'p') => el(tag, { class: cls }, text);

export default {
  title: 'Componenti/Type roles',
  render: ({ title }) => box(p('h1', title, 'h1'), p('h2', 'The accent is a type colour first', 'h2'), p('h3', 'Square everywhere, round only in a circle', 'h3')),
  args: { title: 'Design that ships' },
};

// h1 is the hero, h2 a feature card title, h3 a list card title
export const Headings = {};
// the eyebrow before a title, the kicker after it, the lede in ink and in the accent
export const EyebrowKickerLead = {
  render: () => box(
    p('eyebrow', 'Service design'),
    p('h2', 'A process of 9,600 minutes a month', 'h2'),
    p('kicker', 'Accredia'),
    p('eyebrow-mono', 'Case study 04'),
    p('lead', 'The process was manual, and every hand-off had a wait. The first job was to count them.'),
    p('lead is-accent', 'The second job was to remove the longest one.'),
  ),
};
export const Text = {
  render: () => box(
    p('text', 'Running text is Open Sans 300 in the ink, at the size of the page. It carries the argument; everything else on the page only points at it.'),
    p('text-small', 'Small text is for cards and metadata: Open Sans 400, a notch under the body.'),
    p('text-small text-muted', 'Service design · Case study'),
  ),
};
export const Captions = {
  render: () => {
    const fig = el('figure');
    fig.append(el('img', { src: PICTURE, alt: PICTURE_ALT, width: '120', height: '120' }), p('caption', 'The mark, as it sits in the header and on the loader.', 'figcaption'));
    return box(fig, p('caption-mono', 'Fig. 04 · The CarloFrinolli mark'), note('No markup in the DS for .caption-mono: it sits on a <p>, like .caption on a <figcaption>.'));
  },
};
export const Quotes = {
  render: () => box(
    p('quote', 'We do not solve imaginary problems.', 'blockquote'),
    p('pull-quote', 'A gap that is named can be closed later.'),
    p('serif', 'The serif paragraph of a list card sets one idea in Cormorant Garamond, light and a little larger than the body.'),
  ),
};
const figure = (valueCls, value, ...rest) => { const d = el('div'); d.append(p(valueCls, value), ...rest); return d; };
export const Figures = {
  render: () => {
    const kpi = el('section', { class: 'kpi' });
    const kpiGrid = el('div', { class: 'kpi-grid' });
    kpiGrid.append(
      figure('kpi-value', '12 400', p('kpi-trend', '+8 % this month'), p('kpi-comparison', 'against the month before')),
      figure('kpi-value', '9 600', p('kpi-trend', '−99 % of the minutes'), p('kpi-comparison', 'before the rebuild')),
    );
    kpi.append(p('kpi-title', 'Reach', 'h3'), kpiGrid);
    const stats = el('section', { class: 'stats' });
    const statsGrid = el('div', { class: 'stats-grid' });
    statsGrid.append(
      figure('stats-value', '2 000+', p('stats-label', 'professionals in the community')),
      figure('stats-value', '14', p('stats-label', 'people in the Caffeina design team')),
      figure('stats-value', '5', p('stats-label', 'products accessible by design')),
      figure('stats-value', '2014', p('stats-label', 'the first meetup')),
    );
    stats.append(p('stats-title is-ink', 'In numbers', 'h3'), statsGrid);
    return box(kpi, stats, note('No markup in the DS for .kpi-comparison, .stats-value and .stats-label: they sit on a <p>, like .kpi-value and .kpi-trend. .stats-icon has none either and is not shown.'));
  },
};
