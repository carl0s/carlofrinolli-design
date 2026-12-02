// Componenti/Toast: DS markup (DESIGN.md § Toast), dismiss behaviour, live region, shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Toast.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'Success', 'Danger', 'Region'];
const { mount } = componentSuite({
  title: 'Componenti/Toast', stories, names, rows: ['Toast', 'Alert'],
  probe: { args: { title: PROBE }, selector: '.alert-title' },
});

describe('Componenti/Toast', () => {
  it.each([
    ['Default', null, 'status'],
    ['Success', 'toast-success', 'status'],
    ['Danger', 'toast-danger', 'alert'],
  ])('%s: variant %s, role %s', (name, variant, role) => {
    const t = mount(name).canvas.querySelector('.toast');
    if (variant) expect(t.classList.contains(variant)).toBe(true);
    expect(t.getAttribute('role')).toBe(role);
  });

  it('a toast has a body with an .alert-title and a dismiss button named "Dismiss"', () => {
    const t = mount('Success').canvas.querySelector('.toast');
    expect(t.querySelector('.toast-body .alert-title')).not.toBeNull();
    const d = t.querySelector('button.toast-dismiss');
    expect(d.getAttribute('aria-label')).toBe('Dismiss');
  });

  it('there is no warning toast: the DS has success and danger only', () => {
    for (const n of names) expect(mount(n).canvas.querySelector('.toast-warning')).toBeNull();
  });

  it('Region is the live region: .toast-region aria-live polite, a success and a danger toast in it', () => {
    const r = mount('Region').canvas.querySelector('.toast-region');
    expect(r.getAttribute('aria-live')).toBe('polite');
    expect(r.querySelectorAll(':scope > .toast').length).toBe(2);
    expect(r.querySelector('.toast-success')).not.toBeNull();
    expect(r.querySelector('.toast-danger')).not.toBeNull();
  });

  it('the dismiss button removes its own toast and only that one', () => {
    const { canvas } = mount('Region');
    const toasts = canvas.querySelectorAll('.toast');
    toasts[0].querySelector('.toast-dismiss').click();
    expect(canvas.querySelectorAll('.toast').length).toBe(1);
    expect(canvas.querySelector('.toast-danger')).not.toBeNull();
    expect(canvas.querySelector('.toast-region')).not.toBeNull();
  });

  describe('focus after a dismiss', () => {
    it('goes to the next toast\'s dismiss button, then to the region when none is left', () => {
      const { canvas } = mount('Region');
      const region = canvas.querySelector('.toast-region');
      const [first, second] = [...canvas.querySelectorAll('.toast-dismiss')];
      first.focus();
      first.click();
      expect(document.activeElement).toBe(second);
      second.click();
      expect(document.activeElement).toBe(region);
      expect(region.getAttribute('tabindex')).toBe('-1');
    });

    it('does not steal focus when the focus was elsewhere', () => {
      const { canvas } = mount('Region');
      const other = document.createElement('button');
      canvas.append(other);
      other.focus();
      canvas.querySelector('.toast-dismiss').click();
      expect(document.activeElement).toBe(other);
    });
  });

  it('a toast is not dismissed on a timer (DS: floor 6)', async () => {
    const { canvas } = mount('Success');
    await new Promise((r) => setTimeout(r, 50));
    expect(canvas.querySelector('.toast')).not.toBeNull();
  });

  it('the Region play dismisses the first toast', async () => {
    const { story, canvas } = mount('Region');
    await story.play({ canvasElement: canvas });
    expect(canvas.querySelectorAll('.toast').length).toBe(1);
  });
});
