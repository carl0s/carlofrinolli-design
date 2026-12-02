// Fondamenta/Focus: the three focus tokens, and the ring on real focusable elements.
import { focusTokens, section, hydrate } from './_foundations.js';

const token = (n) =>
  `<div class="swatch-tile is-row"><div class="swatch-tile-meta"><span class="swatch-tile-name">${n}</span>` +
  `<code>var(${n})</code><span class="swatch-tile-hex" data-read="${n}"></span></div></div>`;

const elements =
  `<div class="field"><label class="label" for="focus-input">Email</label>` +
  `<input class="input" id="focus-input" type="email"></div>` +
  `<p><button class="btn btn-primary" type="button">Get in touch</button> <a href="#focus">Link</a></p>`;

export default {
  title: 'Fondamenta/Focus',
};

export const Token = {
  render: () => section('focus-tokens', 'Token del focus', `<div class="card-grid">${focusTokens().map(token).join('')}</div>`),
  play: ({ canvasElement }) => hydrate(canvasElement),
};

export const Anello = {
  render: () => section('focus-ring', 'L’anello su un elemento focalizzabile', elements),
  play: ({ canvasElement }) => canvasElement.querySelector('.input').focus(),
};
