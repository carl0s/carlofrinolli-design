// Componenti/Input textarea select: DS markup (DESIGN.md § Input · textarea · select), the textarea count and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Field.stories.js';
import fs from 'node:fs';
import path from 'node:path';
import { componentSuite, PROBE, ROOT } from './_component-suite.js';

const names = ['Input', 'InputStrong', 'Textarea', 'TextareaCount', 'TextareaLimit', 'Invalid', 'TextareaInvalid', 'SelectInvalid', 'Disabled', 'NativeSelect', 'Focus'];
const { mount } = componentSuite({
  title: 'Componenti/Input textarea select', stories, names,
  rows: ['Input · textarea · select'],
  probe: { args: { label: PROBE }, selector: '.label', fixed: ['InputStrong', 'Textarea', 'TextareaCount', 'TextareaLimit', 'Invalid', 'TextareaInvalid', 'SelectInvalid', 'Disabled'] },
});

const input = (el, text) => { el.value = text; el.dispatchEvent(new Event('input', { bubbles: true })); };

describe('Componenti/Input textarea select', () => {
  it('every control has a persistent label tied by for/id', () => {
    for (const n of names) {
      for (const c of mount(n).canvas.querySelectorAll('input, textarea, select')) {
        expect(document.querySelector(`label[for="${c.id}"], [id="${c.getAttribute('aria-labelledby')}"]`), `${n}: ${c.id}`).not.toBeNull();
      }
    }
  });

  it('Input has a label, a help line and the field described by it', () => {
    const f = mount('Input').canvas.querySelector('.field');
    expect(f.querySelector('label.label')).not.toBeNull();
    const help = f.querySelector('p.help');
    expect(f.querySelector('input.input').getAttribute('aria-describedby')).toBe(help.id);
  });

  it('InputStrong is .input.input-strong; Textarea is .textarea with rows', () => {
    expect(mount('InputStrong').canvas.querySelector('input.input.input-strong')).not.toBeNull();
    expect(mount('Textarea').canvas.querySelector('textarea.textarea').getAttribute('rows')).toBeTruthy();
  });

  it('Invalid: aria-invalid on the control and a .help.is-error that names the fault', () => {
    const f = mount('Invalid').canvas.querySelector('.field');
    const c = f.querySelector('.input');
    expect(c.getAttribute('aria-invalid')).toBe('true');
    const help = f.querySelector('.help.is-error');
    expect(help.textContent.length).toBeGreaterThan(0);
    expect(c.getAttribute('aria-describedby')).toBe(help.id);
  });

  it.each([['TextareaInvalid', 'textarea.textarea'], ['SelectInvalid', 'select.select']])('%s: aria-invalid on the control, described by a .help.is-error: the input\'s error, same tokens', (name, sel) => {
    const f = mount(name).canvas.querySelector('.field');
    const c = f.querySelector(sel);
    expect(c.getAttribute('aria-invalid')).toBe('true');
    const help = f.querySelector('.help.is-error');
    expect(help.textContent.length).toBeGreaterThan(0);
    expect(c.getAttribute('aria-describedby')).toBe(help.id);
  });

  it('the CSS gives the textarea and the select the input\'s error edge (--bw-2 --danger), one rule', () => {
    const css = fs.readFileSync(path.join(ROOT, 'styles/components.css'), 'utf8');
    expect(css).toMatch(/\.input\[aria-invalid="true"\], \.textarea\[aria-invalid="true"\], \.select\[aria-invalid="true"\] \{ border-width: var\(--bw-2\); border-color: var\(--danger\); \}/);
  });

  it('Disabled disables the input, the textarea and the select', () => {
    const { canvas } = mount('Disabled');
    expect(canvas.querySelector('input.input').disabled).toBe(true);
    expect(canvas.querySelector('textarea.textarea').disabled).toBe(true);
    expect(canvas.querySelector('select.select').disabled).toBe(true);
  });

  it('NativeSelect is a native <select class="select"> with .select-label and .select-help', () => {
    const f = mount('NativeSelect').canvas.querySelector('.field');
    expect(f.querySelector('label.select-label')).not.toBeNull();
    expect(f.querySelector('p.select-help')).not.toBeNull();
    expect(f.querySelectorAll('select.select > option').length).toBeGreaterThan(1);
  });

  it('Focus moves focus to the input', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.input'));
  });

  describe('the textarea count', () => {
    it('is in .textarea-wrap with maxlength, a count that is not live, starting at 0 / max', () => {
      const w = mount('TextareaCount').canvas.querySelector('.textarea-wrap');
      const t = w.querySelector('textarea.textarea');
      const c = w.querySelector('.textarea-count');
      expect(t.getAttribute('maxlength')).toBe('280');
      expect(c.hasAttribute('aria-live')).toBe(false);
      expect(t.getAttribute('aria-describedby')).toBe(c.id);
      expect(c.textContent).toBe('0 / 280');
    });

    it('writes "n / max" on input and adds .is-full only at the limit', () => {
      const w = mount('TextareaCount').canvas.querySelector('.textarea-wrap');
      const t = w.querySelector('textarea');
      const c = w.querySelector('.textarea-count');
      input(t, 'Hello');
      expect(c.textContent).toBe('5 / 280');
      expect(c.classList.contains('is-full')).toBe(false);
      input(t, 'x'.repeat(280));
      expect(c.textContent).toBe('280 / 280');
      expect(c.classList.contains('is-full')).toBe(true);
      input(t, 'x'.repeat(279));
      expect(c.classList.contains('is-full')).toBe(false);
    });

    it('a separate polite status says the count only at the limit: empty on every keystroke before it', () => {
      const w = mount('TextareaCount').canvas.querySelector('.textarea-wrap');
      const t = w.querySelector('textarea');
      const s = w.querySelector('.textarea-status');
      expect(s.getAttribute('aria-live')).toBe('polite');
      expect(s.textContent).toBe('');
      input(t, 'Hello');
      input(t, 'x'.repeat(279));
      expect(s.textContent).toBe('');
      input(t, 'x'.repeat(280));
      expect(s.textContent).toBe('280 / 280');
      input(t, 'x'.repeat(279));
      expect(s.textContent).toBe('');
    });

    it('the TextareaCount play types into the field and the count follows', async () => {
      const { story, canvas } = mount('TextareaCount');
      await story.play({ canvasElement: canvas });
      const t = canvas.querySelector('textarea');
      expect(t.value.length).toBeGreaterThan(0);
      expect(canvas.querySelector('.textarea-count').textContent).toBe(`${t.value.length} / 280`);
    });

    it('the TextareaLimit play fills the field to its limit: .is-full', async () => {
      const { story, canvas } = mount('TextareaLimit');
      await story.play({ canvasElement: canvas });
      const t = canvas.querySelector('textarea');
      expect(t.value.length).toBe(+t.getAttribute('maxlength'));
      expect(canvas.querySelector('.textarea-count').classList.contains('is-full')).toBe(true);
    });
  });
});
