// Componenti/Skeleton: DS markup (DESIGN.md § Skeleton), the pulse and its reduced-motion stop in the stylesheets, shared DS gates.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as stories from './Skeleton.stories.js';
import { componentSuite, ROOT } from './_component-suite.js';

const names = ['Stack', 'Circle'];
// The DS markup puts aria-label on a role-less <div> (aria-prohibited-attr in axe). The stories keep the DS markup
// and do not invent a role: the rule is switched off here for this page only, and reported.
const { mount } = componentSuite({
  title: 'Componenti/Skeleton', stories, names, rows: ['Skeleton'],
  axeRules: { 'aria-prohibited-attr': { enabled: false } },
});
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

describe('Componenti/Skeleton', () => {
  it('Stack is the DS example: aria-busy, a label, two lines (the second short) and a block', () => {
    const s = mount('Stack').canvas.querySelector('.skeleton-stack');
    expect(s.getAttribute('aria-busy')).toBe('true');
    expect(s.getAttribute('aria-label')).toBe('Loading');
    const kids = [...s.children].map((c) => c.className);
    expect(kids).toEqual(['skeleton-line', 'skeleton-line is-short', 'skeleton-block']);
  });

  it('Circle is a .skeleton-circle in a busy stack', () => {
    const s = mount('Circle').canvas.querySelector('.skeleton-stack');
    expect(s.getAttribute('aria-busy')).toBe('true');
    expect(s.querySelector('.skeleton-circle')).not.toBeNull();
  });

  it('the shapes pulse on the pulse tokens, forever', () => {
    expect(read('styles/components.css')).toMatch(/animation:\s*skeleton-pulse var\(--d-pulse\) var\(--ease-pulse\) infinite/);
  });

  it('under reduced motion theme.css takes every animation to --d-reduced', () => {
    expect(read('styles/theme.css')).toMatch(/prefers-reduced-motion:\s*reduce\)[\s\S]*animation-duration:\s*var\(--d-reduced\)/);
  });
});
