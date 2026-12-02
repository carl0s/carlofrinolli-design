// Componenti/Switch: DS markup (DESIGN.md § Switch), the toggle behaviour and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Switch.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Off', 'On', 'Disabled', 'DisabledOn', 'Focus', 'Toggle'];
const { mount } = componentSuite({
  title: 'Componenti/Switch', stories, names, rows: ['Switch'],
  probe: { args: { label: PROBE }, selector: '.switch' },
});

describe('Componenti/Switch', () => {
  it('is a <label class="switch"> wrapping a checkbox input with role="switch": the whole label is the target', () => {
    for (const n of names) {
      const l = mount(n).canvas.querySelector('label.switch');
      const i = l.querySelector('input[type="checkbox"][role="switch"]');
      expect(i, n).not.toBeNull();
      expect(l.textContent.trim().length, n).toBeGreaterThan(0);
    }
  });

  it('Off is unchecked, On is checked', () => {
    expect(mount('Off').canvas.querySelector('input').checked).toBe(false);
    expect(mount('On').canvas.querySelector('input').checked).toBe(true);
  });

  it('Disabled and DisabledOn are disabled, off and on', () => {
    const d = mount('Disabled').canvas.querySelector('input');
    expect([d.disabled, d.checked]).toEqual([true, false]);
    const o = mount('DisabledOn').canvas.querySelector('input');
    expect([o.disabled, o.checked]).toEqual([true, true]);
  });

  it('clicking the label toggles it, on every click, and fires change', () => {
    const { canvas } = mount('Off');
    const i = canvas.querySelector('input');
    let changes = 0;
    i.addEventListener('change', () => { changes += 1; });
    canvas.querySelector('label').click();
    expect(i.checked).toBe(true);
    canvas.querySelector('label').click();
    expect(i.checked).toBe(false);
    expect(changes).toBe(2);
  });

  it('a disabled switch does not toggle', () => {
    const { canvas } = mount('Disabled');
    canvas.querySelector('label').click();
    expect(canvas.querySelector('input').checked).toBe(false);
  });

  it('the Toggle play turns it on', async () => {
    const { story, canvas } = mount('Toggle');
    expect(canvas.querySelector('input').checked).toBe(false);
    await story.play({ canvasElement: canvas });
    expect(canvas.querySelector('input').checked).toBe(true);
  });

  it('Focus moves focus to the input', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('input'));
  });
});
