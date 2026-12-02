// Fondamenta/Tipografia: one sample per type role of the DESIGN.md registry row; size, leading,
// tracking and weight are read from the class at runtime.
import { typeRoleClasses, baseOfModifier, section, play } from './_foundations.js';

// A modifier (is-*) is shown on the role components.css puts it on; the rest stand alone.
const sample = (cls) => {
  const base = cls.startsWith('is-') ? baseOfModifier(cls) : null;
  const classes = base ? `${base} ${cls}` : cls;
  return `<div class="swatch-tile is-row" data-sample>` +
    `<div class="swatch-tile-meta"><code class="swatch-tile-name">.${classes.replace(' ', '.')}</code>` +
    `<span data-measure="font-size line-height letter-spacing font-weight"></span></div>` +
    `<p class="${classes}" data-role>Un tema, smontato e rimontato</p></div>`;
};

export default {
  title: 'Fondamenta/Tipografia',
  play,
};

export const Ruoli = {
  render: () => section('type-roles', 'Ruoli tipografici', `<div class="card-gallery-grid">${typeRoleClasses().map(sample).join('')}</div>`),
};
