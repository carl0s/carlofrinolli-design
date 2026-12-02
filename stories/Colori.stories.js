// Fondamenta/Colori: the colour tokens of styles/tokens.css, the hex read at runtime,
// and the text/ground pairs of DESIGN.md § Accessibility with their WCAG ratio.
import { ramps, roles, contrastPairs, claimedFloor, swatchTile, tileGrid, section, play } from './_foundations.js';

const family = (n) => n.match(/^--([a-z]+)-\d+$/)?.[1];

const rampsPage = () =>
  [...new Set(ramps().map(family))]
    .map((f) => section(`ramp-${f}`, f, tileGrid(ramps().filter((n) => family(n) === f).map((n) => swatchTile(n)))))
    .join('');

const rolesPage = () => section('roles', 'Ruoli e alias', tileGrid(roles().map((n) => swatchTile(n))));

const pairRow = (p) => {
  const floor = claimedFloor(p);
  return `<tr data-fg="${p.fg}" data-bg="${p.bg}">` +
    `<td><span class="swatch" style="--sw: var(${p.fg})"></span> <code>var(${p.fg})</code></td>` +
    `<td><span class="swatch" style="--sw: var(${p.bg})"></span> <code>var(${p.bg})</code></td>` +
    `<td class="is-num" data-ratio="${p.fg} ${p.bg}"></td>` +
    `<td>${p.aa}${p.nonText ? ' (non-text)' : ''}</td>` +
    `<td data-verdict="${p.fg} ${p.bg} ${floor ?? 'none'}"></td>` +
    `<td>${p.where}</td></tr>`;
};

const pairsPage = () => section('pairs', 'Coppie di contrasto documentate',
  '<div class="table-scroll"><table class="table"><thead><tr><th scope="col">Testo</th><th scope="col">Fondo</th>' +
  '<th scope="col" class="is-num">Rapporto</th><th scope="col">Dichiarato</th><th scope="col">Calcolato</th>' +
  `<th scope="col">Dove</th></tr></thead><tbody>${contrastPairs().map(pairRow).join('')}</tbody></table></div>`);

export default {
  title: 'Fondamenta/Colori',
  play,
};

export const Rampe = { render: rampsPage };
export const Ruoli = { render: rolesPage };
export const Contrasto = { render: pairsPage };
