// Componenti/Checkbox radio: DS markup (skill/HTML.md § Form controls) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './CheckRadio.stories.js';
import { componentSuite } from './_component-suite.js';
import { atWidth } from './_media.js';

const names = ['Checkbox', 'Radio', 'Checked', 'Disabled', 'WithHelp', 'Focus'];
const { mount } = componentSuite({
  title: 'Componenti/Checkbox radio', stories, names, rows: ['Checkbox · Radio', 'Input · textarea · select'],
});

describe('Componenti/Checkbox radio', () => {
  it('the group draws no browser fieldset edge: the legend must not sit on a border (computed on the mounted groups)', () => {
    const off = atWidth(1440);
    try {
      const { canvas } = mount('WithHelp');
      for (const kind of ['check', 'radio']) {
        const cs = getComputedStyle(canvas.querySelector(`fieldset.${kind}`));
        expect(cs.borderStyle, kind).toBe('none');
        expect(parseFloat(cs.minWidth), kind).toBe(0);
      }
    } finally { off(); }
  });

  it('WithHelp: .check-help and .radio-help sit under their legend and describe the group', () => {
    const { canvas } = mount('WithHelp');
    for (const [kind, help] of [['check', 'check-help'], ['radio', 'radio-help']]) {
      const f = canvas.querySelector(`fieldset.${kind}`);
      const p = f.querySelector(`legend.label + p.${help}`);
      expect(p, help).not.toBeNull();
      expect(p.textContent.length).toBeGreaterThan(0);
      expect(f.getAttribute('aria-describedby')).toBe(p.id);
    }
  });

  it('Checkbox is a fieldset.check with a legend.label and checkbox options', () => {
    const f = mount('Checkbox').canvas.querySelector('fieldset.check');
    expect(f.querySelector('legend.label')).not.toBeNull();
    const boxes = f.querySelectorAll('label.check-option > input[type="checkbox"]');
    expect(boxes.length).toBeGreaterThan(1);
    for (const b of boxes) expect(b.checked).toBe(false);
  });

  it('Radio is a fieldset.radio whose options share a name, one checked', () => {
    const f = mount('Radio').canvas.querySelector('fieldset.radio');
    expect(f.querySelector('legend.label')).not.toBeNull();
    const radios = [...f.querySelectorAll('label.radio-option > input[type="radio"]')];
    expect(radios.length).toBeGreaterThan(1);
    expect(new Set(radios.map((r) => r.name)).size).toBe(1);
    expect(radios.filter((r) => r.checked).length).toBe(1);
  });

  it('Checked has a checked checkbox', () => {
    expect(mount('Checked').canvas.querySelector('.check-option input:checked')).not.toBeNull();
  });

  it('Disabled has a disabled unchecked and a disabled checked option in both groups', () => {
    const { canvas } = mount('Disabled');
    for (const group of ['.check', '.radio']) {
      const inputs = [...canvas.querySelectorAll(`${group} input`)];
      expect(inputs.every((i) => i.disabled), group).toBe(true);
      expect(inputs.some((i) => i.checked), group).toBe(true);
      expect(inputs.some((i) => !i.checked), group).toBe(true);
    }
  });

  it('Focus moves focus to the first checkbox', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('input'));
  });

  it('a click on a radio option selects it and clears the other', () => {
    const radios = [...mount('Radio').canvas.querySelectorAll('input[type="radio"]')];
    radios[1].click();
    expect(radios.map((r) => r.checked)).toEqual([false, true]);
  });
});
