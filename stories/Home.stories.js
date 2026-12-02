// Pattern/Home — the home page of carlofrinolli.it built only from DS components, classes and tokens, with the fixes of the audit of 2026-12-02.
// One story per section (hero, strip, case studies, about me, footer, cookie notice) and the full page. The real site is not touched.
// Copy: the live home (screenshots and audit of 2026-12-02) or the DS examples; the Loquis lines are left out. No year is invented.
// Audit items: C1 the strip links are the h3 role (large text, light on the accent) · C2 the case-study text is ink on the raised
// surface · C3 the button is the DS button (its focus inverts the fill) · I1 the links are .crawler-link · I2/I3 .btn-primary .btn-lg
// untouched · I4 no element sets its own ring · I5 .h2 · I6 .kicker · I7 .eyebrow · I8 .lead · I9 no carousel, no pause button of
// its own · I10 .btn-round.is-filled as the DS has it · I11 every line height is the role's.
// The pause controls (L12) are the page's: pauseControl() in _behaviours.js, the DS rule reads data-paused.
import { el, svg } from './_dom.js';
import { pauseControl } from './_behaviours.js';
import { PICTURE, PICTURE_ALT, TILES, note, uid, withNote } from './_fixtures.js';
import footerStories from './Footer.stories.js';
import noticeStories from './NoticeBar.stories.js';

const MAIL = 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z';
const ARROW = 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z';
const WORDS = ['builds', 'hacks', 'ships', 'mentors', 'foresees'];

const p = (cls, text, tag = 'p') => el(tag, { class: cls }, text);
const strong = (parent, text) => { parent.append(el('strong', {}, text)); return parent; };
const section = (cls, ...children) => { const s = el('section', { class: cls }); s.append(...children); return s; };
const mark = () => { const w = el('div', { class: 'media-well' }); w.append(el('img', { src: PICTURE, alt: PICTURE_ALT })); return w; };

/** A paragraph from parts: a string is text, [text] is bold. */
const lead = (...parts) => {
  const l = el('p', { class: 'lead' });
  for (const part of parts) l.append(Array.isArray(part) ? el('strong', {}, part[0]) : document.createTextNode(part));
  return l;
};

const rotator = () => {
  const list = el('span', { class: `rotator-list is-${WORDS.length}` });
  for (const w of WORDS) list.append(el('span', {}, w));
  list.append(el('span', { 'aria-hidden': 'true' }, WORDS[0]));
  const r = el('span', { class: 'rotator' });
  r.append(list);
  return { r, list };
};

const pause = (target) => { const b = el('button', { class: 'btn btn-ghost', type: 'button' }); pauseControl(b, target); return b; };

const hero = () => {
  const { r, list } = rotator();
  const kicker = p('kicker', 'Design leader who ');
  kicker.append(r);
  return section('section section-hero is-centered',
    p('eyebrow', 'Hey, I\'m'),
    p('h1', 'Carlo Frinolli', 'h1'),
    kicker,
    lead('Founder & CDO of Ekitai · WUDRome since 2014 · ex Mozilla Rep. I lead design teams, and I build the products myself, with AI.'),
    pause(list),
    mark(),
  );
};

const strip = () => {
  const track = el('div', { class: 'crawler-track' });
  const line = 'Forging Digital Excellence & Design Magic';
  track.append(p('crawler-text', line), el('p', { class: 'crawler-text', 'aria-hidden': 'true' }, line));
  // the links take the h3 role: 20.16px bold at 700px and up is large text (24.19px and more from 700px), light on the accent, 3:1
  const links = p('crawler-links', '');
  links.append(el('a', { class: 'crawler-link h3', href: 'https://cfp.me/portfolio' }, 'Discover my process'), document.createTextNode(' '), el('span', { class: 'h3' }, 'or'), document.createTextNode(' '), el('a', { class: 'crawler-link h3', href: '/contact' }, 'Drop me a line'));
  const mail = el('a', { class: 'crawler-social-link', href: 'mailto:scrivi@carlofrinolli.it', 'aria-label': 'Mail' });
  mail.append(svg({ viewBox: '0 0 24 24', 'aria-hidden': 'true' }, MAIL));
  const social = el('div', { class: 'crawler-social' });
  social.append(mail);
  const hover = el('div', { class: 'crawler-hover' });
  hover.append(links, social);
  const c = el('div', { class: 'crawler' });
  c.append(track, hover);
  const root = el('div');
  root.append(c, pause(c));
  return root;
};

const resultTile = ({ title, lead: result, tags }, i) => {
  const leadId = uid('case-lead');
  const clientId = uid('case-client');
  const tagsId = uid('case-tags');
  const a = el('a', { class: 'card-gallery', href: `/case-study/${i + 1}`, 'aria-labelledby': `${leadId} ${clientId} ${tagsId}` });
  a.append(el('img', { class: 'card-gallery-media', src: PICTURE, alt: PICTURE_ALT, width: '400', height: '300' }));
  const text = el('div', { class: 'card-gallery-text' });
  const strong = el('strong');
  strong.append(el('span', { id: clientId }, title.toUpperCase()), el('span', { id: tagsId }, ` · ${tags}`));
  const l = el('p', { class: 'card-gallery-lead' });
  l.append(el('span', { id: leadId }, result), el('br'), strong);
  text.append(l);
  a.append(text);
  return a;
};

const caseStudies = () => {
  const g = el('div', { class: 'card-grid' });
  TILES.slice(0, 3).forEach((t, i) => g.append(resultTile(t, i)));
  return section('section', p('h2', 'Key results for amazing clients', 'h2'), g);
};

const aboutMe = () => {
  const button = el('a', { class: 'btn btn-primary btn-lg', href: '/contact' });
  button.append(document.createTextNode('May I help?'), svg({ viewBox: '0 0 24 24', 'aria-hidden': 'true', fill: 'currentColor' }, ARROW));
  return section('section',
    mark(),
    p('eyebrow', 'A bit'),
    p('h2', 'About me', 'h2'),
    p('kicker', 'Designing to craft a more sustainable world'),
    lead('Founder & CDO of Ekitai. Before that, Head of Design at Caffeina and founder of NOIS3, the studio behind work for Airbnb, WFP and Accredia. I have run WUDRome since 2014 and was a Mozilla Rep from 2011 to 2017.'),
    button,
  );
};

const designLeader = () => section('section',
  p('h2', 'Design leader', 'h2'),
  lead('My mission is to ', ['empower organizations and individuals'], ' to elevate their design thinking culture and ', ['create extraordinary digital experiences'], '.'),
  lead('As a seasoned speaker and mentor, I share my design wisdom, fostering growth and sparking conversations in the community.'),
);

const footer = () => footerStories.render({ name: 'Carlo' }).querySelector('footer');
const cookie = () => noticeStories.render({});

const NOTES = {
  hero: 'The DS has no photograph: the live hero\'s portrait is the DS mark here. The hero is a centred section (.is-centered): the blocks stack in one column. The rotator takes the kicker, as the live hero does; the pause control is the page\'s (L12).',
  strip: 'The links show under the pointer or the keyboard from the tablet width, as the DS crawler does. They take the h3 role so the light text on the accent is large text (3.35 : 1 passes at 3 : 1); the owner chose light over dark on the accent.',
  cases: 'The live tile ends in an accent title (card-gallery-title, 3.86 : 1 on the raised surface on a phone): the tile here has no card-gallery-title and says the result in the ink lead. The DS has no carousel: the live home\'s two sliders and their pause buttons are not built, the cards sit in the DS card grid (one, two, three columns).',
  about: 'The arrow is Material arrow_forward, the site\'s own icon (DESIGN.md § Button); the DS has no icon set. The live "Powerful solutions" block is left out: its copy is not in the audit.',
};

const at = (key) => ({ globals: { viewport: { value: key, isRotated: false } } });

export default {
  title: 'Pattern/Home',
  render: () => hero(),
  parameters: { layout: 'fullscreen' },
};

export const Hero = { ...at('w1440'), render: () => withNote(hero(), NOTES.hero) };
export const Strip = { ...at('w1440'), render: () => withNote(strip(), NOTES.strip) };
// the DS shows the links under the pointer or the keyboard focus (:focus-within): the play focuses a link, no CSS of its own
export const StripLinks = { ...at('w1440'), render: () => withNote(strip(), NOTES.strip), play: ({ canvasElement }) => canvasElement.querySelector('.crawler-link').focus() };
export const CaseStudies = { ...at('w1440'), render: () => withNote(caseStudies(), NOTES.cases) };
export const AboutMe = { ...at('w1440'), render: () => withNote((() => { const d = el('div'); d.append(aboutMe(), designLeader()); return d; })(), NOTES.about) };
export const Footer = { ...at('w1440'), render: () => footerStories.render({ name: 'Carlo' }) };
export const CookieNotice = { ...at('w1440'), render: () => cookie() };
export const FullPage = {
  ...at('w1440'),
  render: () => {
    const page = el('main');
    page.append(hero(), strip(), aboutMe(), designLeader(), caseStudies(), footer(), cookie());
    return withNote(page, `${NOTES.hero} ${NOTES.cases}`);
  },
};
