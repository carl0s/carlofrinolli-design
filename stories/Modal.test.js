// Componenti/Modal: DS markup (DESIGN.md § Modal) and its wiring to the native <dialog>, shared DS gates.
// The focus trap, Escape and the return of focus are the browser's: jsdom has no <dialog> methods, so these
// tests check what the story does (showModal, close) and not what a browser does with it.
import { describe, it, expect, vi, beforeAll } from 'vitest';
import * as stories from './Modal.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';
import { installBrowserStubs } from './_stubs.js';

beforeAll(installBrowserStubs);

const names = ['Closed', 'Open'];
const { mount } = componentSuite({
  title: 'Componenti/Modal', stories, names, rows: ['Modal', 'Button'],
  probe: { args: { title: PROBE }, selector: '.modal-title' },
});

const parts = (canvas) => ({
  opener: canvas.querySelector('button[data-opens]'),
  dlg: canvas.querySelector('dialog.modal'),
});

describe('Componenti/Modal', () => {
  it('is a <dialog class="modal"> named by its title, closed, with head, body and foot', () => {
    const { dlg } = parts(mount('Closed').canvas);
    expect(dlg.tagName).toBe('DIALOG');
    expect(dlg.hasAttribute('open')).toBe(false);
    const title = dlg.querySelector('.modal-head > .modal-title');
    expect(dlg.getAttribute('aria-labelledby')).toBe(title.id);
    expect(dlg.querySelector('.modal-body')).not.toBeNull();
    expect(dlg.querySelectorAll('.modal-foot > button').length).toBe(2);
  });

  it('the close button is named "Close"', () => {
    const { dlg } = parts(mount('Closed').canvas);
    expect(dlg.querySelector('button.modal-close').getAttribute('aria-label')).toBe('Close');
  });

  it('the opener points at the dialog and opens it with showModal() (not the open attribute)', () => {
    const { opener, dlg } = parts(mount('Closed').canvas);
    expect(opener.getAttribute('data-opens')).toBe(dlg.id);
    const spy = vi.spyOn(dlg, 'showModal');
    opener.click();
    expect(spy).toHaveBeenCalledTimes(1);
    expect(dlg.hasAttribute('open')).toBe(true);
  });

  it.each([['.modal-close'], ['.modal-foot .btn-ghost'], ['.modal-foot .btn-primary']])('%s closes the dialog', (sel) => {
    const { opener, dlg } = parts(mount('Closed').canvas);
    opener.click();
    dlg.querySelector(sel).click();
    expect(dlg.hasAttribute('open')).toBe(false);
  });

  it('the dialog can be opened again after closing', () => {
    const { opener, dlg } = parts(mount('Closed').canvas);
    opener.click(); dlg.querySelector('.modal-close').click(); opener.click();
    expect(dlg.hasAttribute('open')).toBe(true);
  });

  it('Open: the play opens the dialog', async () => {
    const { story, canvas } = mount('Open');
    await story.play({ canvasElement: canvas });
    expect(parts(canvas).dlg.hasAttribute('open')).toBe(true);
  });
});
