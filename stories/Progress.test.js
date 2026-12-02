// Componenti/Progress: DS markup (DESIGN.md § Progress), the values, shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Progress.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Empty', 'InProgress', 'Complete'];
const { mount } = componentSuite({
  title: 'Componenti/Progress', stories, names, rows: ['Progress'],
  probe: { args: { label: PROBE }, selector: '.progress-label' },
});

describe('Componenti/Progress', () => {
  it.each([['Empty', 0], ['InProgress', 64], ['Complete', 100]])('%s is a progressbar at %i of 0 to 100, with its value printed and drawn', (name, v) => {
    const p = mount(name).canvas.querySelector('.progress');
    expect(p.getAttribute('role')).toBe('progressbar');
    expect(p.getAttribute('aria-valuenow')).toBe(String(v));
    expect(p.getAttribute('aria-valuemin')).toBe('0');
    expect(p.getAttribute('aria-valuemax')).toBe('100');
    expect(p.getAttribute('aria-label')).toBe(p.querySelector('.progress-label').textContent);
    expect(p.querySelector('.progress-value').textContent).toBe(`${v} %`);
    expect(p.querySelector('.progress-track > .progress-fill').style.width).toBe(`${v}%`);
  });
});
