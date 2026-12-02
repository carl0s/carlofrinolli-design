// Test support for the Pattern/* pages: jsdom applies every @media block whatever the width, so a width-specific check needs the
// sheet cut to that width first. Not a story file and not a test file.
// cssAt(css, width): the sheet with every `@media (min-width: Npx)` block whose N <= width unwrapped and the others dropped
// (reduced motion is dropped: the pages are read in the default state; any other media query throws, it is never dropped unseen).
// contrast(): the WCAG 2.x formula on the computed colours, an element's translucent fills composed down to the ground.
import tokensCss from '../styles/tokens.css?raw';
import themeCss from '../styles/theme.css?raw';
import componentsCss from '../styles/components.css?raw';
import { resolveDeclared } from './_foundations.js';

const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

export function cssAt(css, width) {
  let out = strip(css);
  for (;;) {
    const at = out.indexOf('@media');
    if (at < 0) return out;
    const open = out.indexOf('{', at);
    const cond = out.slice(at, open);
    let depth = 1, i = open + 1;
    while (depth > 0) { const c = out[i++]; if (c === '{') depth++; else if (c === '}') depth--; }
    const body = out.slice(open + 1, i - 1);
    const min = cond.match(/^@media\s*\(\s*min-width:\s*(\d+)px\s*\)\s*$/);
    const known = min || /^@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)\s*$/.test(cond);
    if (!known) throw new Error(`cssAt: a media query it does not recognise: ${cond.trim()}`);
    out = out.slice(0, at) + (min && Number(min[1]) <= width ? body : '') + out.slice(i);
  }
}

/** Installs the DS sheets (tokens, theme, components, in the order the page loads them) cut to `width`; returns the function that removes them. */
export function atWidth(width) {
  const style = document.createElement('style');
  style.setAttribute('data-width', String(width));
  style.textContent = cssAt(tokensCss + '\n' + themeCss + '\n' + componentsCss, width);
  document.head.append(style);
  return () => style.remove();
}

const nums = (s) => (s.match(/[\d.]+/g) || []).map(Number);
/** [r, g, b, a] from a computed colour (rgb, rgba) or a #hex. */
export function rgba(value) {
  if (/^#/.test(value)) {
    const h = value.slice(1);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1);
  }
  const [r, g, b, a = 1] = nums(value);
  return [r, g, b, a];
}
const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
const lum = ([r, g, b]) => {
  const f = (v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

export const GROUND = rgba(resolveDeclared('--ground'));

/** The colour an element's text sits on: the fills of its ancestors, composed down to the page ground. */
export function backdrop(node) {
  const layers = [];
  for (let n = node; n && n.nodeType === 1; n = n.parentElement) {
    const c = rgba(getComputedStyle(n).backgroundColor || 'rgba(0, 0, 0, 0)');
    if (c[3] > 0) { layers.push(c); if (c[3] === 1) break; }
  }
  return layers.reduceRight((under, top) => over(top, under), GROUND);
}

export const contrast = (node) => {
  const fg = rgba(getComputedStyle(node).color);
  const bg = backdrop(node);
  return ratio(over(fg, bg), bg);
};

/** WCAG large text: 24px, or 18.66px and bold (700). */
export const isLarge = (node) => {
  const cs = getComputedStyle(node);
  const px = parseFloat(cs.fontSize);
  return px >= 24 || (px >= 18.66 && Number(cs.fontWeight) >= 700);
};

/** The elements that carry their own text (a text node child that is not blank) and are not display:none. */
export function textElements(root) {
  return [...root.querySelectorAll('*')].filter((n) => {
    if (![...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) return false;
    for (let a = n; a && a !== root.parentElement; a = a.parentElement) if (getComputedStyle(a).display === 'none') return false;
    return true;
  });
}
