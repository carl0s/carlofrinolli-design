// Componenti/Select listbox: DS markup and keyboard contract (DESIGN.md § Select · listbox) and the shared DS gates.
import { describe, it, expect, beforeEach } from 'vitest';
import * as stories from './SelectListbox.stories.js';
import { componentSuite } from './_component-suite.js';

const names = ['Closed', 'Open', 'Keyboard', 'Focus', 'Disabled'];
const { mount } = componentSuite({
  title: 'Componenti/Select listbox', stories, names, rows: ['Select · listbox', 'Input · textarea · select'],
});

const key = (el, k) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
const parts = (canvas) => ({
  trigger: canvas.querySelector('.select-trigger'),
  menu: canvas.querySelector('.select-menu'),
  options: [...canvas.querySelectorAll('.select-option')],
  value: canvas.querySelector('.select-value'),
});

describe('Componenti/Select listbox', () => {
  beforeEach(() => { document.body.replaceChildren(); });

  it('Closed: a button trigger (haspopup listbox, expanded false) and a hidden listbox of options', () => {
    const { trigger, menu, options } = parts(mount('Closed').canvas);
    expect(trigger.tagName).toBe('BUTTON');
    expect(trigger.getAttribute('role')).toBe('combobox'); // WAI-ARIA select-only combobox: the trigger keeps focus
    expect(trigger.getAttribute('aria-haspopup')).toBe('listbox');
    expect(trigger.hasAttribute('aria-activedescendant')).toBe(false);
    expect(menu.hasAttribute('aria-activedescendant')).toBe(false);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('aria-controls')).toBe(menu.id);
    expect(menu.getAttribute('role')).toBe('listbox');
    expect(menu.hidden).toBe(true);
    expect(options.length).toBeGreaterThan(2);
    for (const o of options) {
      expect(o.getAttribute('role')).toBe('option');
      expect(o.querySelector('svg.select-check')).not.toBeNull();
    }
    expect(options.filter((o) => o.getAttribute('aria-selected') === 'true').length).toBe(1);
  });

  it('the trigger is named by the label and the value', () => {
    const { canvas } = mount('Closed');
    const { trigger } = parts(canvas);
    const ids = trigger.getAttribute('aria-labelledby').split(' ');
    expect(ids.length).toBe(2);
    for (const id of ids) expect(canvas.querySelector(`#${id}`)).not.toBeNull();
  });

  it('a click opens it, the selected option is active; a second click closes', () => {
    const { canvas } = mount('Closed');
    const { trigger, menu, options } = parts(canvas);
    trigger.click();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(menu.hidden).toBe(false);
    expect(options[0].classList.contains('is-active')).toBe(true);
    expect(trigger.getAttribute('aria-activedescendant')).toBe(options[0].id);
    trigger.click();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(menu.hidden).toBe(true);
  });

  it.each(['Enter', ' ', 'ArrowDown'])('%j opens it from the closed trigger', (k) => {
    const { trigger, menu } = parts(mount('Closed').canvas);
    key(trigger, k);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(menu.hidden).toBe(false);
  });

  it('Up, Down, Home, End move the active option and stop at the ends', () => {
    const { trigger, options } = parts(mount('Closed').canvas);
    const active = () => options.findIndex((o) => o.classList.contains('is-active'));
    key(trigger, 'ArrowDown');
    expect(active()).toBe(0);
    key(trigger, 'ArrowDown'); expect(active()).toBe(1);
    key(trigger, 'ArrowUp'); expect(active()).toBe(0);
    key(trigger, 'ArrowUp'); expect(active()).toBe(0);
    key(trigger, 'End'); expect(active()).toBe(options.length - 1);
    key(trigger, 'ArrowDown'); expect(active()).toBe(options.length - 1);
    key(trigger, 'Home'); expect(active()).toBe(0);
  });

  it.each(['Enter', ' '])('%j commits the active option: selected, value updated, closed, focus back on the trigger', (k) => {
    const { canvas } = mount('Closed');
    const { trigger, menu, options, value } = parts(canvas);
    key(trigger, 'ArrowDown');
    key(trigger, 'ArrowDown');
    key(trigger, k);
    expect(options.map((o) => o.getAttribute('aria-selected'))).toEqual(['false', 'true', ...options.slice(2).map(() => 'false')]);
    expect(value.textContent).toBe(options[1].textContent);
    expect(menu.hidden).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(trigger);
  });

  it('Escape closes without committing and returns focus to the trigger', () => {
    const { canvas } = mount('Closed');
    const { trigger, menu, options, value } = parts(canvas);
    const before = value.textContent;
    key(trigger, 'ArrowDown');
    key(trigger, 'ArrowDown');
    key(trigger, 'Escape');
    expect(menu.hidden).toBe(true);
    expect(value.textContent).toBe(before);
    expect(options[0].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(trigger);
  });

  it('Tab closes it', () => {
    const { trigger, menu } = parts(mount('Closed').canvas);
    key(trigger, 'ArrowDown');
    key(trigger, 'Tab');
    expect(menu.hidden).toBe(true);
  });

  it('clicking an option commits it; clicking outside closes', () => {
    const { canvas } = mount('Closed');
    const { trigger, menu, options, value } = parts(canvas);
    trigger.click();
    options[2].click();
    expect(options[2].getAttribute('aria-selected')).toBe('true');
    expect(value.textContent).toBe(options[2].textContent);
    expect(menu.hidden).toBe(true);
    trigger.click();
    expect(menu.hidden).toBe(false);
    document.body.click();
    expect(menu.hidden).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('one menu open at a time', () => {
    const { canvas } = mount('Closed');
    const second = mount('Closed').canvas; // replaces the body: put both on one page
    document.body.replaceChildren(canvas, second);
    const a = canvas.querySelector('.select-trigger');
    const b = second.querySelector('.select-trigger');
    a.click();
    b.click();
    expect(a.getAttribute('aria-expanded')).toBe('false');
    expect(b.getAttribute('aria-expanded')).toBe('true');
  });

  it('Open: the play opens the menu with the selected option active', async () => {
    const { story, canvas } = mount('Open');
    await story.play({ canvasElement: canvas });
    const { trigger, menu } = parts(canvas);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(menu.hidden).toBe(false);
    expect(canvas.querySelector('.select-option.is-active')).not.toBeNull();
  });

  it('Keyboard: the play opens, moves and commits the second option', async () => {
    const { story, canvas } = mount('Keyboard');
    await story.play({ canvasElement: canvas });
    const { trigger, menu, options, value } = parts(canvas);
    expect(options[1].getAttribute('aria-selected')).toBe('true');
    expect(value.textContent).toBe(options[1].textContent);
    expect(menu.hidden).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('Focus moves focus to the trigger', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.select-trigger'));
  });

  it('Disabled: the trigger is disabled and the script ignores every path that would open it', () => {
    const { trigger, menu } = parts(mount('Disabled').canvas);
    expect(trigger.disabled).toBe(true);
    trigger.click();
    trigger.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    for (const k of ['Enter', ' ', 'ArrowDown']) key(trigger, k);
    expect(menu.hidden).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('the active option is named on the combobox, never on the listbox, and focus stays on the trigger', () => {
    const { trigger, menu, options } = parts(mount('Closed').canvas);
    trigger.focus();
    key(trigger, 'ArrowDown'); key(trigger, 'ArrowDown');
    expect(trigger.getAttribute('aria-activedescendant')).toBe(options[1].id);
    expect(menu.hasAttribute('aria-activedescendant')).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('closing clears aria-activedescendant (Escape, commit, outside click, trigger click)', () => {
    const { canvas } = mount('Closed');
    const { trigger, menu } = parts(canvas);
    const open = () => { key(trigger, 'ArrowDown'); expect(trigger.getAttribute('aria-activedescendant')).toBeTruthy(); };
    open(); key(trigger, 'Escape'); expect(trigger.hasAttribute('aria-activedescendant')).toBe(false);
    open(); key(trigger, 'Enter'); expect(trigger.hasAttribute('aria-activedescendant')).toBe(false);
    open(); document.body.click(); expect(trigger.hasAttribute('aria-activedescendant')).toBe(false);
    open(); trigger.click(); expect(trigger.hasAttribute('aria-activedescendant')).toBe(false);
  });

  it('every render gets its own ids: two selects share no id, aria-controls or aria-labelledby', () => {
    const a = mount('Closed').canvas;
    const b = mount('Closed').canvas;
    const ids = (c) => [...c.querySelectorAll('[id]')].map((n) => n.id);
    expect(ids(a).filter((i) => ids(b).includes(i))).toEqual([]);
    const ta = parts(a).trigger; const tb = parts(b).trigger;
    expect(ta.getAttribute('aria-controls')).not.toBe(tb.getAttribute('aria-controls'));
    expect(ta.getAttribute('aria-labelledby')).not.toBe(tb.getAttribute('aria-labelledby'));
    expect(parts(a).menu.getAttribute('aria-labelledby')).not.toBe(parts(b).menu.getAttribute('aria-labelledby'));
  });
});
