// Fondamenta/Tipografia: one sample per type role of the DESIGN.md registry row; size, leading,
// tracking and weight are read from the class at runtime.
import { typeRoleClasses, section, play } from './_foundations.js';

const MODIFIERS = { 'is-accent': 'lead', 'is-ink': 'lead' };
const INLINE = new Set(['stats-icon', 'kpi-comparison', 'stats-label']);

const sample = (cls) => {
  const classes = MODIFIERS[cls] ? `${MODIFIERS[cls]} ${cls}` : cls;
  const tag = INLINE.has(cls) ? 'span' : cls.includes('quote') ? 'p' : 'p';
  return `<div class="swatch-tile is-row" data-sample>` +
    `<div class="swatch-tile-meta"><code class="swatch-tile-name">.${classes.replace(' ', '.')}</code>` +
    `<span data-measure="font-size line-height letter-spacing font-weight"></span></div>` +
    `<${tag} class="${classes}">Un tema, smontato e rimontato</${tag}></div>`;
};

export default {
  title: 'Fondamenta/Tipografia',
  play,
};

export const Ruoli = {
  render: () => section('type-roles', 'Ruoli tipografici', `<div class="card-gallery-grid">${typeRoleClasses().map(sample).join('')}</div>`),
};
