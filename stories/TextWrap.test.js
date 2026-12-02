// No single-word last line in laid-out text (the owner's standing rule; DS rule approved 2026-12-02):
// headings, kickers and the rotator balance their lines, ledes avoid a one-word last line.
import { describe, it, expect } from 'vitest';
import designMd from '../DESIGN.md?raw';
import { atWidth } from './_media.js';

const BALANCE = ['h1', 'h2', 'h3', 'kicker', 'rotator'];
const PRETTY = ['lead', 'text'];

const wrapOf = (cls) => {
  const off = atWidth(1440);
  try {
    document.body.innerHTML = `<p class="${cls}">x</p>`;
    const cs = getComputedStyle(document.body.firstChild);
    return cs.getPropertyValue('text-wrap') || cs.getPropertyValue('text-wrap-style');
  } finally { off(); }
};

describe('text-wrap in the type layer', () => {
  it.each(BALANCE)('.%s balances its lines', (cls) => expect(wrapOf(cls)).toBe('balance'));
  it.each(PRETTY)('.%s avoids a one-word last line', (cls) => expect(wrapOf(cls)).toBe('pretty'));

  it('DESIGN.md says so in the typography section: headings balance, ledes avoid a one-word last line', () => {
    const typo = designMd.split('### Type roles')[1].split('\n## ')[0];
    expect(typo).toMatch(/text-wrap: balance/);
    expect(typo).toMatch(/text-wrap: pretty/);
  });
});
