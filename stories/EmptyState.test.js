// Componenti/Empty state: a composition, no class of its own (DESIGN.md § Empty state): .section.is-centered + .h3 + .text + one button.
import { describe, it, expect } from 'vitest';
import * as stories from './EmptyState.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const { mount } = componentSuite({
  title: 'Componenti/Empty state', stories, names: ['Default', 'InList'], rows: ['Containers (rules)', 'Button', 'Card'],
  probe: { args: { title: PROBE }, selector: '.h3' },
});

describe('Componenti/Empty state', () => {
  it('is a centred section: one .h3, one .text, one button, in that order', () => {
    const s = mount('Default').canvas.querySelector('section.section.is-centered');
    expect([...s.children].map((c) => c.tagName + '.' + c.classList[0])).toEqual(['H3.h3', 'P.text', 'BUTTON.btn']);
    expect(s.querySelectorAll('button, a').length).toBe(1);
  });

  it('InList sits the same composition where the list would be, under its own heading level', () => {
    const { canvas } = mount('InList');
    expect(canvas.querySelector('section.is-centered .h3')).not.toBeNull();
    expect(canvas.querySelectorAll('h2').length).toBe(1);
  });

  it('the heading is a real heading element and the button is keyboard-reachable (no tabindex)', () => {
    const s = mount('Default').canvas.querySelector('section');
    expect(s.querySelector('h3.h3')).not.toBeNull();
    expect(s.querySelector('[tabindex]')).toBeNull();
  });
});
