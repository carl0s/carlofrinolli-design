// Componenti/Tabs — markup from DESIGN.md § Tabs and skill/HTML.md. Styles come from styles/*.css, unchanged.
// The DS leaves the script to the host: arrows move between tabs. The behaviour is in _behaviours.js.
import { el } from './_dom.js';
import { tabs } from './_behaviours.js';

const TABS = [['Anatomy', 'The parts of the component, named.'], ['Code', 'The markup, ready to copy.'], ['Usage', 'Where it belongs and where it does not.']];

const view = ({ label = 'Views', first = TABS[0][0] } = {}) => {
  const root = el('div');
  const list = el('div', { class: 'tabs', role: 'tablist', 'aria-label': label });
  TABS.forEach(([name0], i) => {
    const name = i === 0 ? first : name0;
    const t = el('button', { class: 'tab', role: 'tab', type: 'button', id: `t${i + 1}`, 'aria-selected': String(i === 0), 'aria-controls': `p${i + 1}` }, name);
    if (i > 0) t.setAttribute('tabindex', '-1');
    list.append(t);
  });
  root.append(list);
  TABS.forEach(([, text], i) => {
    const p = el('div', { class: 'tab-panel', role: 'tabpanel', id: `p${i + 1}`, 'aria-labelledby': `t${i + 1}` }, text);
    p.hidden = i > 0;
    root.append(p);
  });
  tabs(root);
  return root;
};

const key = (node, k) => node.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

export default {
  title: 'Componenti/Tabs',
  render: (args) => view(args),
  args: { label: 'Views', first: 'Anatomy' },
};

export const Default = {};
// ArrowRight moves to the second tab, End to the last
export const Keyboard = {
  play: ({ canvasElement }) => {
    const first = canvasElement.querySelector('.tab');
    first.focus();
    key(first, 'ArrowRight');
    key(document.activeElement, 'End');
  },
};
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('.tab').focus() };
