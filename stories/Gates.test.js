// The shared gates themselves: what they accept and what they reject.
import { describe, it, expect } from 'vitest';
import { STYLE_OK, styleAllowed } from './_component-suite.js';

describe('the style-attribute gate', () => {
  it.each(['--sw:var(--accent)', '--slider-fill:40%', '--slider-fill: 12.5%;', 'width:60%', 'width: 33.3%'])('accepts %s', (s) => {
    expect(STYLE_OK.test(s)).toBe(true);
  });

  it.each([
    '--accent:var(--danger)', '--sw:red', '--sw:var(--accent);--accent:var(--danger)', '--slider-fill:40px',
    '--other:40%', 'width:60px', 'color:var(--accent)', '--slider-fill:NaN%',
  ])('rejects %s', (s) => {
    expect(STYLE_OK.test(s)).toBe(false);
  });
});

describe('the style-attribute gate, by element', () => {
  const node = (cls, style) => { const n = document.createElement('div'); n.className = cls; n.setAttribute('style', style); return n; };
  it('a component custom property is allowed on any element', () => {
    expect(styleAllowed(node('swatch', '--sw: var(--ink)'))).toBe(true);
  });
  it('width:N% is allowed on .progress-fill and on no other element', () => {
    expect(styleAllowed(node('progress-fill', 'width:64%'))).toBe(true);
    expect(styleAllowed(node('card', 'width:64%'))).toBe(false);
    expect(styleAllowed(node('progress-track', 'width:64%'))).toBe(false);
  });
  it('a literal value stays refused on .progress-fill', () => {
    expect(styleAllowed(node('progress-fill', 'width:64px'))).toBe(false);
  });
});
