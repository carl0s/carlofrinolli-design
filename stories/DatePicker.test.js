// Componenti/Date picker: the native <input type="date"> in .input, no custom calendar (DESIGN.md § Date picker).
import { describe, it, expect } from 'vitest';
import * as stories from './DatePicker.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'WithHelp', 'Invalid', 'Disabled'];
const { mount } = componentSuite({
  title: 'Componenti/Date picker', stories, names, rows: ['Input · textarea · select'],
  probe: { args: { label: PROBE }, selector: '.label' },
});

describe('Componenti/Date picker', () => {
  it('is the native date field with the input class and a persistent label', () => {
    const { canvas } = mount('Default');
    const i = canvas.querySelector('input.input');
    expect(i.getAttribute('type')).toBe('date');
    expect(canvas.querySelector(`label.label[for="${i.id}"]`)).not.toBeNull();
    expect(canvas.querySelector('.field')).not.toBeNull();
  });

  it('draws no calendar of its own: no widget role, no extra script-built list', () => {
    for (const n of names) {
      const { canvas } = mount(n);
      expect(canvas.querySelector('[role="dialog"], [role="grid"], table, dialog, [popover]'), n).toBeNull();
    }
  });

  it('WithHelp: the field is described by its help line', () => {
    const { canvas } = mount('WithHelp');
    const i = canvas.querySelector('input.input');
    expect(canvas.querySelector(`#${i.getAttribute('aria-describedby')}.help`)).not.toBeNull();
  });

  it('Invalid: aria-invalid and a .help.is-error that names the fault', () => {
    const { canvas } = mount('Invalid');
    const i = canvas.querySelector('input.input');
    expect(i.getAttribute('aria-invalid')).toBe('true');
    expect(canvas.querySelector(`#${i.getAttribute('aria-describedby')}.help.is-error`).textContent.length).toBeGreaterThan(0);
  });

  it('Disabled disables the input', () => {
    expect(mount('Disabled').canvas.querySelector('input.input').disabled).toBe(true);
  });

  it('keyboard: the field is a native focusable control', async () => {
    const { canvas } = mount('Default');
    const i = canvas.querySelector('input.input');
    i.focus();
    expect(document.activeElement).toBe(i);
    expect(i.hasAttribute('tabindex')).toBe(false);
  });
});
