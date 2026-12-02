// Componenti/Badge: DS variants (DESIGN.md § Badge) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Badge.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const { mount } = componentSuite({
  title: 'Componenti/Badge', stories, names: ['Default', 'Filled', 'Accent', 'Muted'], rows: ['Badge'],
  probe: { args: { label: PROBE }, selector: '.badge' },
});

describe('Componenti/Badge', () => {
  it.each([
    ['Default', ['badge'], 'Live'],
    ['Filled', ['badge', 'badge-filled'], 'Featured'],
    ['Accent', ['badge', 'badge-accent'], 'Shipped'],
    ['Muted', ['badge', 'badge-muted'], 'Archive'],
  ])('%s renders the DS classes and label', (name, classes, label) => {
    const el = mount(name).canvas.querySelector('.badge');
    for (const c of classes) expect(el.classList.contains(c), c).toBe(true);
    expect(el.tagName).toBe('SPAN');
    expect(el.textContent).toBe(label);
  });

  it('a badge is static: no button, no link', () => {
    for (const n of ['Default', 'Filled', 'Accent', 'Muted']) {
      expect(mount(n).canvas.querySelector('button, a')).toBeNull();
    }
  });
});
