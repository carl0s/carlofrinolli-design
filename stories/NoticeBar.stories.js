// Componenti/Notice bar — markup from DESIGN.md § Notice bar and skill/HTML.md. Styles come from styles/*.css, unchanged.
// Rendered without the fixed full-screen .notice-layer and its scrim: the bar sits in the canvas, as in Button · OnAccent.
// .notice-reopen stays fixed at the bottom start of the viewport, as shipped (from 700px only).
import { el, icon } from './_dom.js';
import { noticeBar } from './_behaviours.js';

const bar = ({ title = 'We use cookies', body = 'This site uses technical cookies and, with your consent, profiling cookies.' } = {}) => {
  const host = el('div');
  const section = el('section', { class: 'notice', 'aria-labelledby': 'notice-title' });
  const text = el('div', { class: 'notice-text' });
  text.append(el('h2', { class: 'notice-title', id: 'notice-title' }, title), el('p', { class: 'notice-body' }, body));
  const actions = el('div', { class: 'notice-actions' });
  actions.append(
    el('button', { class: 'btn btn-primary on-accent', type: 'button' }, 'Accept all'),
    el('button', { class: 'btn btn-ghost on-accent', type: 'button' }, 'Reject all'),
    el('button', { class: 'btn btn-ghost on-accent', type: 'button' }, 'Customise'),
  );
  section.append(text, actions);
  // the DS has no cookie glyph: the stand-in icon, as in Button round · Filled
  const reopen = el('button', { class: 'btn-round is-filled notice-reopen', type: 'button', 'aria-label': 'Cookie preferences' });
  reopen.append(icon());
  host.append(section);
  noticeBar(host, section, reopen);
  return host;
};

export default {
  title: 'Componenti/Notice bar',
  render: (args) => bar(args),
  args: { title: 'We use cookies' },
};

export const Open = {};
// a choice: the bar closes and the reopen button stays
export const Closed = { play: ({ canvasElement }) => canvasElement.querySelector('.notice-actions .btn-primary').click() };
// then the reopen button brings the bar back
export const Reopened = {
  play: ({ canvasElement }) => {
    canvasElement.querySelector('.notice-actions .btn-primary').click();
    canvasElement.querySelector('.notice-reopen').click();
  },
};
