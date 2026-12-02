// Hover and pressed, held still, for Storybook only. The DS draws them with :hover and :active, which a story cannot hold.
// This clones each of those rules in the loaded stylesheets onto an attribute, [data-force~="hover"] / [data-force~="active"],
// into one <style data-force-style> in the head. Nothing in styles/*.css changes; the attribute is set by the story.
// Not a story file and not a test file.
// Cascade-order caveat: the clones are unlayered and appended last. An @layer rule is cloned inside its @layer block, but a
// layered original loses to unlayered styles, so a clone of a layered rule can win where the original would not. The DS
// sheets use no @layer today; if they do, check a held state against the real :hover in a browser.
const PSEUDOS = { hover: ':hover', active: ':active' };

/** Split a selector list at its top-level commas (a comma inside :is() or [] stays). */
const splitList = (text) => {
  const out = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (c === '(' || c === '[') depth += 1;
    else if (c === ')' || c === ']') depth -= 1;
    else if (c === ',' && depth === 0) { out.push(text.slice(from, i).trim()); from = i + 1; }
  }
  out.push(text.slice(from).trim());
  return out;
};

const forceSelector = (sel) => {
  let changed = sel;
  for (const [name, pseudo] of Object.entries(PSEUDOS)) changed = changed.split(pseudo).join(`[data-force~="${name}"]`);
  return changed === sel ? null : changed;
};

const cloneRules = (rules) => {
  let css = '';
  for (const rule of rules) {
    if (rule.selectorText !== undefined) {
      const forced = splitList(rule.selectorText).map(forceSelector).filter(Boolean);
      if (forced.length) css += `${forced.join(', ')} { ${rule.style.cssText} }\n`;
    } else if (rule.cssRules) {
      // @media, @supports, @layer, any grouping rule: clone what is inside it, wrapped in the same prelude
      const inner = cloneRules(rule.cssRules);
      if (inner) css += `${rule.cssText.slice(0, rule.cssText.indexOf('{')).trim()} {\n${inner}}\n`;
    }
  }
  return css;
};

export function forcePseudoStates(doc = document) {
  doc.head.querySelectorAll('style[data-force-style]').forEach((n) => n.remove());
  let css = '';
  for (const sheet of doc.styleSheets) {
    // a cross-origin sheet (the web fonts) can't be read: it holds no :hover rule of the DS anyway
    try { css += cloneRules(sheet.cssRules); } catch { /* skip */ }
  }
  const style = doc.createElement('style');
  style.setAttribute('data-force-style', '');
  style.textContent = css;
  doc.head.append(style);
}
