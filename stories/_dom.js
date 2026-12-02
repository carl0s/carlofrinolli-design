// Shared by the Componenti/* stories. Not a story file: Storybook only loads *.stories.js.
// DOM is built with createElement and textContent: text, never markup.
export const el = (tag, attrs = {}, text) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  return node;
};

const SVG_NS = 'http://www.w3.org/2000/svg';
/** An <svg> from the DS markup: attributes, then the paths (each a `d`). */
export const svg = (attrs = {}, ...paths) => {
  const node = document.createElementNS(SVG_NS, 'svg');
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  for (const d of paths) {
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', d);
    node.append(p);
  }
  return node;
};

/** The one icon the stories borrow: Material expand_more, as in DESIGN.md § Header / Nav. The icon is the page's; the DS has no icon set. */
export const ICON = 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z';
export const icon = () => svg({ viewBox: '0 0 24 24', 'aria-hidden': 'true' }, ICON);
