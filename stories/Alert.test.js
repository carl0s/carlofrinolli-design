// Componenti/Alert: DS markup (DESIGN.md § Alert) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Alert.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'Success', 'Danger', 'Warning'];
const { mount } = componentSuite({
  title: 'Componenti/Alert', stories, names, rows: ['Alert'],
  probe: { args: { title: PROBE }, selector: '.alert-title' },
});

describe('Componenti/Alert', () => {
  it.each([
    ['Default', 'alert', null],
    ['Success', 'alert-success', 'status'],
    ['Danger', 'alert-danger', 'alert'],
    ['Warning', 'alert-warning', null],
  ])('%s is .alert with %s and role %s, as the DS example', (name, variant, role) => {
    const a = mount(name).canvas.querySelector('.alert');
    expect(a.classList.contains(variant)).toBe(true);
    expect(a.getAttribute('role')).toBe(role);
  });

  it('every alert has a title and a body', () => {
    for (const n of names) {
      const { canvas } = mount(n);
      expect(canvas.querySelector('p.alert-title').textContent).not.toBe('');
      expect(canvas.querySelector('p.alert-body').textContent).not.toBe('');
    }
  });

  it('there is no info variant (the DS removed it)', () => {
    for (const n of names) expect(mount(n).canvas.querySelector('.alert-info')).toBeNull();
  });
});
