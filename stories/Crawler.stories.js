// Componenti/Crawler — markup from DESIGN.md § Crawler and skill/HTML.md. Styles come from styles/*.css, unchanged.
// The home's moving strip: the line twice (the second aria-hidden) sliding left by half its width, forever. From 700px a hover layer
// with links and social icons fades in under the pointer; :focus-within shows it too, and the loop pauses under the pointer and the keyboard (L12).
// Under reduced motion theme.css runs every animation once in --d-reduced: the strip stops.
// A11Y WARNING, as the DS states it (registry, DESIGN.md § Flagged warnings): the crawler runs forever (WCAG 2.2.2 asks a pause for motion over 5s);
// it pauses under the pointer and the keyboard, not under touch; the system ships no control, the page adds one. WithPauseControl is that control.
import { el, svg } from './_dom.js';
import { pauseControl } from './_behaviours.js';
import { note } from './_fixtures.js';

const WARNING = 'A11y warning, as the DS states it: the crawler runs forever; it pauses under the pointer and the keyboard, not under touch, and stops under reduced motion. The system ships no pause control, the page adds one.';

const MAIL = 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z';

const strip = ({ line = '`#^ Strategy, service design, accessible by design' } = {}) => {
  const track = el('div', { class: 'crawler-track' });
  track.append(el('p', { class: 'crawler-text' }, line), el('p', { class: 'crawler-text', 'aria-hidden': 'true' }, line));
  const links = el('p', { class: 'crawler-links' });
  // the h3 role is part of the component: bold large text, so the bone on the accent passes 1.4.3 (owner approval 2026-12-02)
  links.append(el('a', { class: 'crawler-link h3', href: '/process' }, 'See the process'), document.createTextNode(' '), el('span', { class: 'h3' }, 'or'), document.createTextNode(' '), el('a', { class: 'crawler-link h3', href: '/contact' }, 'write me a line'));
  const mail = el('a', { class: 'crawler-social-link', href: 'mailto:scrivi@carlofrinolli.it', 'aria-label': 'Mail' });
  mail.append(svg({ viewBox: '0 0 24 24', 'aria-hidden': 'true' }, MAIL));
  const social = el('div', { class: 'crawler-social' });
  social.append(mail);
  const hover = el('div', { class: 'crawler-hover' });
  hover.append(links, social);
  const crawler = el('div', { class: 'crawler' });
  crawler.append(track, hover);
  return crawler;
};

export default {
  title: 'Componenti/Crawler',
  render: (args) => { const d = el('div'); d.append(strip(args), note(WARNING)); return d; },
  args: { line: '`#^ Strategy, service design, accessible by design' },
};

export const Default = {};
// focus on a link: :focus-within shows the hover layer and pauses the loop
export const FocusPaused = { play: ({ canvasElement }) => canvasElement.querySelector('.crawler-link').focus() };
export const WithPauseControl = {
  render: (args) => {
    const root = el('div');
    const s = strip(args);
    const button = el('button', { class: 'btn btn-ghost', type: 'button' });
    root.append(s, button, note(`${WARNING} The button sets data-paused on the strip and the DS rule stops the motion.`));
    pauseControl(button, s);
    return root;
  },
};
