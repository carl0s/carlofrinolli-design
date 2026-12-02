// Componenti/Drawer: the Modal's <dialog> anchored to one side (DESIGN.md § Drawer), shared DS gates.
// The focus trap, Escape and the return of focus are the browser's, as for the Modal: jsdom has no <dialog>
// methods, so these tests check what the story does (showModal, close, no blocked Escape) and not what a browser does.
import { describe, it, expect, vi, beforeAll } from 'vitest';
import * as stories from './Drawer.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';
import { installBrowserStubs } from './_stubs.js';
import { atWidth } from './_media.js';

beforeAll(installBrowserStubs);

const names = ['Closed', 'Open'];
const { mount } = componentSuite({
  title: 'Componenti/Drawer', stories, names, rows: ['Drawer', 'Modal', 'Button', 'Input · textarea · select', 'Checkbox · Radio'],
  probe: { args: { title: PROBE }, selector: '.modal-title' },
});

const parts = (canvas) => ({ opener: canvas.querySelector('button[data-opens]'), dlg: canvas.querySelector('dialog.modal.drawer') });

describe('Componenti/Drawer', () => {
  it('is the Modal\'s <dialog> with .drawer: named by its title, closed, with head, body and foot', () => {
    const { dlg } = parts(mount('Closed').canvas);
    expect(dlg.tagName).toBe('DIALOG');
    expect(dlg.hasAttribute('open')).toBe(false);
    const title = dlg.querySelector('.modal-head > .modal-title');
    expect(dlg.getAttribute('aria-labelledby')).toBe(title.id);
    expect(dlg.querySelector('.modal-body')).not.toBeNull();
    expect(dlg.querySelector('.modal-foot')).not.toBeNull();
    expect(dlg.querySelector('button.modal-close').getAttribute('aria-label')).toBe('Close');
  });

  it('the opener is a <button> that points at the dialog and opens it with showModal()', () => {
    const { opener, dlg } = parts(mount('Closed').canvas);
    expect(opener.tagName).toBe('BUTTON');
    expect(opener.getAttribute('data-opens')).toBe(dlg.id);
    const spy = vi.spyOn(dlg, 'showModal');
    opener.click();
    expect(spy).toHaveBeenCalledTimes(1);
    expect(dlg.hasAttribute('open')).toBe(true);
  });

  it.each([['.modal-close'], ['.modal-foot .btn-ghost'], ['.modal-foot .btn-primary']])('%s closes the drawer', (sel) => {
    const { opener, dlg } = parts(mount('Closed').canvas);
    opener.click();
    dlg.querySelector(sel).click();
    expect(dlg.hasAttribute('open')).toBe(false);
  });

  it('keyboard: the first control inside is the close button, nothing sets a tabindex, and Escape (the cancel event) is not blocked', () => {
    const { dlg } = parts(mount('Closed').canvas);
    const focusable = [...dlg.querySelectorAll('button, input, select, textarea, a[href]')];
    expect(focusable[0]).toBe(dlg.querySelector('.modal-close'));
    expect(dlg.querySelectorAll('[tabindex]').length).toBe(0);
    const cancel = new Event('cancel', { cancelable: true });
    dlg.dispatchEvent(cancel);
    expect(cancel.defaultPrevented).toBe(false);
  });

  it('every control inside has a persistent label', () => {
    const { dlg } = parts(mount('Closed').canvas);
    for (const c of dlg.querySelectorAll('select, input')) {
      const named = dlg.querySelector(`label[for="${c.id}"]`) || c.closest('label') || c.closest('fieldset')?.querySelector('legend');
      expect(named, c.outerHTML).toBeTruthy();
    }
  });

  it('Open: the play opens the drawer', async () => {
    const { story, canvas } = mount('Open');
    await story.play({ canvasElement: canvas });
    expect(parts(canvas).dlg.hasAttribute('open')).toBe(true);
  });

  it('the CSS anchors .drawer to the end side, full height, and builds on .modal (computed on the mounted drawer)', () => {
    const off = atWidth(1440);
    try {
      const { dlg } = parts(mount('Closed').canvas);
      dlg.setAttribute('open', '');
      const cs = getComputedStyle(dlg);
      expect(cs.marginInline).toMatch(/^auto 0(px)?$/);
      expect(cs.height).toBe(`${window.innerHeight}px`); // 100dvh
      // wide enough for the Modal's foot (Cancel + Proceed) on one row: --s-72 alone wraps them, tokens only
      const px = (token) => { const probe = document.createElement('div'); probe.style.width = `var(${token})`; document.body.append(probe); const v = parseFloat(getComputedStyle(probe).width); probe.remove(); return v; };
      expect(cs.width).toBe(`min(100%, ${px('--s-72') + px('--s-16')}px)`);
      expect(cs.display).toBe('flex');
      expect(cs.flexDirection).toBe('column');
      expect(getComputedStyle(dlg.querySelector('.modal-body')).overflowY).toBe('auto');
    } finally { off(); }
  });
});
