// Componenti/Button — markup from DESIGN.md / skill/HTML.md. Styles come from styles/*.css, unchanged.
import { forcePseudoStates } from './_force.js';
const el = (tag, attrs = {}, text) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text; // text, never markup
  return node;
};
const classes = ({ type = 'btn-primary', size = '', extra = '' }) => ['btn', type, size, extra].filter(Boolean).join(' ');
const button = ({ label = 'Get in touch', disabled = false, ...rest }) => {
  const b = el('button', { class: classes(rest), type: 'button' }, label);
  b.disabled = disabled;
  return b;
};

export default {
  title: 'Componenti/Button',
  render: (args) => button(args),
  args: { label: 'Get in touch' },
};

export const Primary = { args: { type: 'btn-primary' } };
export const Ghost = { args: { type: 'btn-ghost', label: 'Read more' } };
export const Filled = { args: { type: 'btn-filled', label: 'Send' } };
export const Small = { args: { type: 'btn-primary', size: 'btn-sm', label: 'Tag' } };
export const Large = { args: { type: 'btn-primary', size: 'btn-lg' } };
export const Focus = {
  args: { type: 'btn-primary' },
  play: ({ canvasElement }) => canvasElement.querySelector('.btn').focus(),
};
export const Disabled = { args: { type: 'btn-primary', label: 'Unavailable', disabled: true } };
export const Link = {
  render: ({ label }) => el('a', { class: 'btn btn-primary', href: '/work' }, label),
  args: { label: 'See the work' },
};
// the cookie bar's pattern: the .on-accent pair on the accent surface (.notice), as in skill/HTML.md
export const OnAccent = {
  render: () => {
    const bar = el('section', { class: 'notice', 'aria-label': 'Cookies' });
    const actions = el('div', { class: 'notice-actions' });
    actions.append(
      button({ label: 'Accept all', extra: 'on-accent' }),
      button({ label: 'Reject all', type: 'btn-ghost', extra: 'on-accent' }),
    );
    bar.append(actions);
    return bar;
  },
};
// hover and pressed held still (a real press also has hover, so Pressed holds both): the DS's own :hover and :active rules, cloned onto [data-force] by _force.js; the DS has no class for them
const forced = (state) => {
  const row = el('div', { class: 'card-actions' });
  for (const [type, label] of [['btn-primary', 'Get in touch'], ['btn-filled', 'Send'], ['btn-ghost', 'Read more']]) {
    const b = button({ type, label });
    b.setAttribute('data-force', state);
    row.append(b);
  }
  return row;
};
export const Hover = { render: () => forced('hover'), play: () => forcePseudoStates() };
export const Pressed = { render: () => forced('hover active'), play: () => forcePseudoStates() };
