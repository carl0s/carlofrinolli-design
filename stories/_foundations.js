// Shared by the Fondamenta/* stories. Not a story file: Storybook only loads *.stories.js.
// Every name comes from styles/tokens.css and DESIGN.md (read as text); every value is read
// from the computed style at runtime. Nothing is typed here.
import tokensCss from '../styles/tokens.css?raw';
import designMd from '../DESIGN.md?raw';
import componentsCss from '../styles/components.css?raw';

const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/** name -> declared value, in source order (tokens.css, outside comments). */
export const declared = (() => {
  const out = new Map();
  for (const m of strip(tokensCss).matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    if (!out.has(m[1])) out.set(m[1], m[2].trim());
  }
  return out;
})();

const names = () => [...declared.keys()];
const HEX = /^#[0-9a-f]{3,8}$/i;
const ALPHA = /^rgb\(var\(--[a-z0-9-]+-rgb\)/;
const GRADIENT = /^linear-gradient\(/;

/** Follows var() aliases down to the literal declared in tokens.css. */
export function resolveDeclared(name, seen = new Set()) {
  const v = declared.get(name);
  if (v === undefined || seen.has(name)) return undefined;
  seen.add(name);
  const alias = v.match(/^var\(\s*(--[a-z0-9-]+)\s*\)$/);
  return alias ? resolveDeclared(alias[1], seen) : v;
}

// Shown on the Focus page, not on Colori.
const NOT_COLOUR = new Set(['--focus-ring']);

export const colourTokens = () =>
  names().filter((n) => {
    if (n.endsWith('-rgb') || NOT_COLOUR.has(n)) return false;
    const v = resolveDeclared(n);
    return v !== undefined && (HEX.test(v) || ALPHA.test(declared.get(n)) || GRADIENT.test(v) || v === 'transparent');
  });
export const spaceTokens = () => names().filter((n) => /^--s-/.test(n));
export const radiusTokens = () => names().filter((n) => /^--r-/.test(n));
export const focusTokens = () => names().filter((n) => /^--focus-/.test(n));

// A ramp step is a colour declared as a literal hex under a name ending in a 3-digit step.
export const ramps = () => colourTokens().filter((n) => /^--[a-z]+-\d{3}$/.test(n) && HEX.test(declared.get(n)));
export const rampFamily = (n) => n.match(/^--([a-z]+)-\d{3}$/)?.[1];
export const roles = () => {
  const r = new Set(ramps());
  return colourTokens().filter((n) => !r.has(n));
};

/** The type roles of the registry row "Type roles" in DESIGN.md: class names without the dot. */
export function typeRoleClasses() {
  const row = designMd.split('\n').find((l) => l.startsWith('| Type roles |'));
  const cell = row.split('|')[2];
  return [...cell.matchAll(/`\.([a-zA-Z][\w-]*)`/g)].map((m) => m[1]);
}

/** The role a modifier class (`is-*`) rides on, read from the compound selectors of components.css. */
export function baseOfModifier(cls) {
  const m = strip(componentsCss).match(new RegExp(`\\.([a-z][\\w-]*)\\.${cls}(?![\\w-])`));
  return m ? m[1] : null;
}

/** The contrast pairs of DESIGN.md § Accessibility · Contrast pairs. */
export function contrastPairs() {
  const sec = designMd.split('### Contrast pairs')[1].split('\n### ')[0];
  const out = [];
  for (const ln of sec.split('\n')) {
    const c = ln.split('|').map((s) => s.trim());
    if (c.length < 6 || !/^`--/.test(c[1])) continue;
    const [fg, bg] = [...c[1].matchAll(/`(--[a-z0-9-]+)`/g)].map((m) => m[1]);
    out.push({
      fg, bg,
      nonText: /non-text/.test(c[1]),
      ratio: parseFloat(c[2]),
      where: c[3].replace(/`/g, ''),
      aa: c[4].replace(/\*\*/g, ''),
    });
  }
  return out;
}

/** WCAG 2.x relative luminance and contrast ratio on #rgb / #rrggbb strings. */
export function luminance(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((x) => x + x).join('');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const s = parseInt(h.slice(i, i + 2), 16) / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** What the DS documents as passing for a pair: normal text 4.5, large text and UI 3, or no claim. */
export function claimedFloor({ aa, nonText }) {
  if (/^pass/.test(aa)) return nonText ? 3 : 4.5;
  if (/pass \([^)]*(large|edges)/.test(aa)) return 3;
  return null;
}

// ---- runtime: the browser resolves the tokens, the page only reads them ----
export const readToken = (name, root = document.documentElement) =>
  getComputedStyle(root).getPropertyValue(name).trim();

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const swatchTile = (name, { row = false } = {}) =>
  `<div class="swatch-tile${row ? ' is-row' : ''}">` +
  `<div class="swatch-tile-fill" style="--sw: var(${name})"></div>` +
  `<div class="swatch-tile-meta"><span class="swatch-tile-name">${name}</span>` +
  `<code>var(${name})</code><span class="swatch-tile-hex" data-read="${name}"></span></div></div>`;

export const tileGrid = (tiles) => `<div class="card-grid">${tiles.join('')}</div>`;

export const section = (id, title, body) =>
  `<section aria-labelledby="${id}"><h2 class="h3" id="${id}">${title}</h2>${body}</section>`;

/** Fills every [data-read] with the computed value of its token, and every [data-measure] with its box. */
export function hydrate(canvas) {
  for (const el of canvas.querySelectorAll('[data-read]')) el.textContent = readToken(el.dataset.read);
  for (const el of canvas.querySelectorAll('[data-measure]')) {
    const role = el.closest('[data-sample]')?.querySelector('[data-role]') ?? el;
    const cs = getComputedStyle(role);
    el.textContent = el.dataset.measure.split(' ').map((p) => `${p} ${cs.getPropertyValue(p) || '–'}`).join(' · ');
  }
  for (const el of canvas.querySelectorAll('[data-ratio]')) {
    const [fg, bg] = el.dataset.ratio.split(' ').map((n) => readToken(n));
    if (HEX.test(fg) && HEX.test(bg)) el.textContent = `${contrast(fg, bg).toFixed(2)} : 1`;
  }
  for (const el of canvas.querySelectorAll('[data-verdict]')) {
    const [fg, bg, floor] = el.dataset.verdict.split(' ');
    const [a, b] = [readToken(fg), readToken(bg)];
    if (!HEX.test(a) || !HEX.test(b)) continue;
    const r = contrast(a, b);
    el.textContent = `normal ${r >= 4.5 ? 'pass' : 'fail'} · large and UI ${r >= 3 ? 'pass' : 'fail'}`;
    const ok = floor === 'none' ? '' : String(r >= Number(floor));
    el.dataset.ok = ok;
    if (ok === 'false') el.textContent += ' · contraddice il dichiarato';
  }
}

// The size ramp is redeclared at the breakpoints: read again whenever the viewport changes.
const watchers = new WeakMap();
export function watch(canvas) {
  hydrate(canvas);
  if (watchers.has(canvas)) return;
  const again = () => (canvas.isConnected ? hydrate(canvas) : window.removeEventListener('resize', again));
  watchers.set(canvas, again);
  window.addEventListener('resize', again);
}

export const play = ({ canvasElement }) => watch(canvasElement);
export { esc, designMd, tokensCss };
