// Fondamenta/Spazi: one row per space atom, the bar drawn at the token's own width.
import { spaceTokens, section, play } from './_foundations.js';

const row = (n) =>
  `<div class="swatch-tile is-row"><div class="swatch-tile-meta">` +
  `<span class="swatch-tile-name">${n}</span><code>var(${n})</code>` +
  `<span class="swatch-tile-hex" data-read="${n}"></span></div>` +
  (n.includes('neg') ? '' : `<div class="swatch-tile-fill" style="--sw: var(--accent); width: var(${n})"></div>`) +
  `</div>`;

export default {
  title: 'Fondamenta/Spazi',
  play,
};

export const Scala = {
  render: () => section('space', 'Scala degli spazi', `<div class="card-gallery-grid">${spaceTokens().map(row).join('')}</div>`),
};
