// Componenti/Rotator — markup from skill/HTML.md § Rotator. Styles come from styles/*.css, unchanged.
// A word rotates inside a heading: a window one em high, N words and the first again, aria-hidden. The words are authored in lowercase and
// .rotator sets them in capitals (rule L9). The class is-N is the number of words, 2 to 8.
// A11Y WARNING, as the DS states it (registry, DESIGN.md § Flagged warnings): the rotator keeps playing under prefers-reduced-motion
// (theme.css exempts .rotator-list, the author's decision of 2026-10-20) and runs forever; the system ships no pause control, the page that
// uses it adds one (rule L12, WCAG 2.2.2). WithPauseControl is that page-side control, built from the DS button; the other stories ship none.
import { el } from './_dom.js';
import { pauseControl } from './_behaviours.js';
import { note } from './_fixtures.js';

const WARNING = 'A11y warning, as the DS states it: the rotator keeps playing under reduced motion and runs forever; the system ships no pause control, the page adds one.';

const WORDS = ['builds', 'hacks', 'ships', 'mentors', 'foresees'];

const heading = ({ words = WORDS } = {}) => {
  const list = el('span', { class: `rotator-list is-${words.length}` });
  for (const w of words) list.append(el('span', {}, w));
  list.append(el('span', { 'aria-hidden': 'true' }, words[0]));
  const rotator = el('span', { class: 'rotator' });
  rotator.append(list);
  const h1 = el('h1', { class: 'h1' });
  h1.append(document.createTextNode('Carlo '), rotator);
  return h1;
};

export default {
  title: 'Componenti/Rotator',
  render: (args) => { const d = el('div'); d.append(heading(args), note(WARNING)); return d; },
  args: { words: WORDS },
};

export const Default = {};
export const TwoWords = { args: { words: ['designs', 'listens'] } };
export const EightWords = { args: { words: [...WORDS, 'listens', 'maps', 'teaches'] } };
export const WithPauseControl = {
  render: (args) => {
    const root = el('div');
    const h = heading(args);
    const button = el('button', { class: 'btn btn-ghost', type: 'button' });
    root.append(h, button, note(`${WARNING} The DS has no paused-state rule: the button records data-paused on the list and the motion does not stop until the sheet has one.`));
    pauseControl(button, h.querySelector('.rotator-list'));
    return root;
  },
};
