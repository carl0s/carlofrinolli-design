// The shared gates themselves: what they accept and what they reject.
import { describe, it, expect } from 'vitest';
import { STYLE_OK } from './_component-suite.js';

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
