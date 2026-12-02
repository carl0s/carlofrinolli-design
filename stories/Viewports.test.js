// The project's reference widths in Storybook's own viewport tool (core in Storybook 11: no addon, no dependency).
import { describe, it, expect } from 'vitest';
import preview from '../.storybook/preview.js';

const options = preview.parameters.viewport.options;

describe('the viewport options', () => {
  it.each([['w375', 375, 'mobile'], ['w768', 768, 'tablet'], ['w1440', 1440, 'desktop']])('%s is %i wide, a %s', (key, width, type) => {
    expect(options[key].styles.width).toBe(`${width}px`);
    expect(options[key].type).toBe(type);
    expect(options[key].name).toContain(String(width));
  });

  it('keeps the padded layout the other pages rely on', () => {
    expect(preview.parameters.layout).toBe('padded');
  });
});
