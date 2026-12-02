// Fondamenta/Raggi: one tile per radius token, the corner drawn from the token.
import { radiusTokens, section, play } from './_foundations.js';

const tile = (n) =>
  `<div class="swatch-tile is-row"><div class="swatch-tile-fill" style="--sw: var(--accent); border-radius: var(${n})"></div>` +
  `<div class="swatch-tile-meta"><span class="swatch-tile-name">${n}</span><code>var(${n})</code>` +
  `<span class="swatch-tile-hex" data-read="${n}"></span></div></div>`;

export default {
  title: 'Fondamenta/Raggi',
  play,
};

export const Scala = {
  render: () => section('radius', 'Raggi', `<div class="card-grid">${radiusTokens().map(tile).join('')}</div>`),
};
