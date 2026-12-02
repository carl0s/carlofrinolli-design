// Componenti/Progress — markup from DESIGN.md § Progress and skill/HTML.md. Styles come from styles/*.css, unchanged.
import { el } from './_dom.js';

const progress = ({ label = 'Draft', value = 64 } = {}) => {
  const p = el('div', {
    class: 'progress', role: 'progressbar', 'aria-valuenow': String(value), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': label,
  });
  const track = el('div', { class: 'progress-track' });
  track.append(el('div', { class: 'progress-fill', style: `width:${value}%` }));
  p.append(el('span', { class: 'progress-label' }, label), track, el('span', { class: 'progress-value' }, `${value} %`));
  return p;
};

export default {
  title: 'Componenti/Progress',
  render: (args) => progress(args),
  args: { label: 'Draft', value: 64 },
};

// the DS names three states: empty, in progress, complete
export const Empty = { args: { value: 0 } };
export const InProgress = {};
export const Complete = { args: { value: 100 } };
