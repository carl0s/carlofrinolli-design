// Componenti/Divider: DS markup (DESIGN.md § Divider) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Divider.stories.js';
import { componentSuite } from './_component-suite.js';

const { mount } = componentSuite({
  title: 'Componenti/Divider', stories, names: ['Horizontal', 'Vertical', 'Label'], rows: ['Divider'],
});

describe('Componenti/Divider', () => {
  it('Horizontal is an <hr class="divider"> between two paragraphs', () => {
    const hr = mount('Horizontal').canvas.querySelector('hr.divider');
    expect(hr.previousElementSibling).not.toBeNull();
    expect(hr.nextElementSibling).not.toBeNull();
  });

  it('Vertical is a .divider-vertical between two inline items', () => {
    const v = mount('Vertical').canvas.querySelector('.divider-vertical');
    expect(v.previousElementSibling).not.toBeNull();
    expect(v.nextElementSibling).not.toBeNull();
  });

  it('Label is a .divider-label with its text, between two items', () => {
    const l = mount('Label').canvas.querySelector('.divider-label');
    expect(l.textContent).toBe('Earlier');
    expect(l.previousElementSibling).not.toBeNull();
    expect(l.nextElementSibling).not.toBeNull();
  });
});
