// Componenti/Header nav: DS markup (DESIGN.md § Header / Nav, skill/HTML.md), the menu toggle, the language list
// (click, click outside, Escape), the three reference widths, shared DS gates.
// DESIGN.md: the toggle shows and hides the menu with `hidden`; the language list closes on a click outside or Escape.
// Arrow keys in the language list are not in the DS: the items are links, Tab walks them.
import { describe, it, expect } from 'vitest';
import * as stories from './HeaderNav.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Mobile', 'Tablet', 'Desktop', 'MenuOpen', 'LanguageOpen', 'LanguageKeyboard'];
const { mount } = componentSuite({
  title: 'Componenti/Header nav', stories, names, rows: ['Header / Nav'],
  probe: { args: { brand: PROBE }, selector: '.nav-brand' },
});
const parts = (canvas) => ({
  bar: canvas.querySelector('header.navbar-mobile-top'),
  toggle: canvas.querySelector('.nav-toggle'),
  menu: canvas.querySelector('nav.navbar'),
  lang: canvas.querySelector('.nav-lang'),
  list: canvas.querySelector('.nav-lang-menu'),
  items: [...canvas.querySelectorAll('.nav-lang-item')],
});
const key = (node, k) => node.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

describe('Componenti/Header nav', () => {
  it('the bar is the DS markup: end group with the language and the toggle, then the brand', () => {
    const { bar, toggle, lang, list } = parts(mount('Desktop').canvas);
    expect(bar.children[0].matches('div.nav-end')).toBe(true);
    expect(bar.children[1].matches('a.nav-brand[href]')).toBe(true);
    expect(bar.querySelector('.nav-brand img').getAttribute('alt')).toBe('');
    expect(bar.querySelector('.nav-end').children[0].matches('div.nav-lang-group')).toBe(true);
    expect(toggle.parentElement.matches('.nav-end')).toBe(true);
    // the CSS opens the list through the sibling selector: the list follows its button
    expect(lang.nextElementSibling).toBe(list);
  });

  it('the language button is wired: a disclosure of links (no aria-haspopup), collapsed, controlling the list, named', () => {
    const { lang, list, items } = parts(mount('Desktop').canvas);
    expect(lang.hasAttribute('aria-haspopup')).toBe(false);
    expect(lang.getAttribute('aria-expanded')).toBe('false');
    expect(lang.getAttribute('aria-controls')).toBe(list.id);
    expect(lang.getAttribute('aria-label')).toBe('IT, language');
    expect(lang.querySelector('svg.nav-lang-chevron')).not.toBeNull();
    expect(list.getAttribute('aria-label')).toBe('Language');
    expect(items.length).toBe(2);
    for (const a of items) { expect(a.getAttribute('lang')).toBe(a.getAttribute('hreflang')); expect(a.getAttribute('href')).toBeTruthy(); }
    expect(items.filter((a) => a.getAttribute('aria-current') === 'true').length).toBe(1);
  });

  it('the toggle is two bars, collapsed, controlling the hidden menu of three links', () => {
    const { toggle, menu } = parts(mount('Desktop').canvas);
    expect(toggle.querySelectorAll('span').length).toBe(2);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.getAttribute('aria-label')).toBeTruthy();
    expect(toggle.getAttribute('aria-controls')).toBe(menu.id);
    expect(menu.hidden).toBe(true);
    expect(menu.getAttribute('aria-label')).toBe('Main');
    expect([...menu.querySelectorAll('a.nav-link')].map((a) => a.textContent)).toEqual(['Home', 'About me', 'Contact']);
  });

  it('the toggle shows the menu and turns the bars; a second press hides it', () => {
    const { toggle, menu } = parts(mount('Desktop').canvas);
    toggle.click();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(menu.hidden).toBe(false);
    toggle.click();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(menu.hidden).toBe(true);
  });

  it('the language button opens and closes its list', () => {
    const { lang } = parts(mount('Desktop').canvas);
    lang.click();
    expect(lang.getAttribute('aria-expanded')).toBe('true');
    lang.click();
    expect(lang.getAttribute('aria-expanded')).toBe('false');
  });

  it('a click outside closes the list; a click inside it does not', () => {
    const { canvas } = mount('Desktop');
    const { lang, list } = parts(canvas);
    lang.click();
    list.click();
    expect(lang.getAttribute('aria-expanded')).toBe('true');
    document.body.click();
    expect(lang.getAttribute('aria-expanded')).toBe('false');
  });

  it('Escape closes the list and puts focus back on the button; it does nothing when closed', () => {
    const { lang, items } = parts(mount('Desktop').canvas);
    lang.click();
    items[0].focus();
    key(items[0], 'Escape');
    expect(lang.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(lang);
    const ev = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    lang.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(false);
  });

  it('Escape closes the menu overlay and puts focus back on the toggle; it does nothing when the menu is closed', () => {
    const { toggle, menu, items } = parts(mount('Desktop').canvas);
    const ev0 = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    toggle.dispatchEvent(ev0);
    expect(ev0.defaultPrevented).toBe(false);
    toggle.click();
    const link = menu.querySelector('.nav-link');
    link.focus();
    key(link, 'Escape');
    expect(menu.hidden).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(toggle);
    expect(items.length).toBe(2);
  });

  it('with both open, Escape from inside the language list closes the list first and the menu stays', () => {
    const { toggle, menu, lang, items } = parts(mount('Desktop').canvas);
    toggle.click();
    lang.click();
    items[0].focus();
    key(items[0], 'Escape');
    expect(lang.getAttribute('aria-expanded')).toBe('false');
    expect(menu.hidden).toBe(false);
    expect(document.activeElement).toBe(lang);
  });

  it('Escape that belonged to another widget leaves the open list and menu alone', () => {
    const { canvas } = mount('Desktop');
    const { toggle, menu, lang } = parts(canvas);
    toggle.click();
    lang.click();
    const other = document.createElement('input');
    document.body.append(other);
    other.focus();
    other.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    expect(lang.getAttribute('aria-expanded')).toBe('true');
    expect(menu.hidden).toBe(false);
    // already handled by another listener (defaultPrevented), focus still inside the nav
    lang.focus();
    const ev = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    lang.addEventListener('keydown', (e) => e.preventDefault(), { once: true });
    lang.dispatchEvent(ev);
    expect(lang.getAttribute('aria-expanded')).toBe('true');
  });

  it('the list closes when focus leaves the language group, and stays open while focus moves inside it', () => {
    const { canvas } = mount('Desktop');
    const { lang, items, toggle } = parts(canvas);
    lang.click();
    items[0].focus();
    items[0].dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: items[1] }));
    expect(lang.getAttribute('aria-expanded')).toBe('true');
    items[1].dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: toggle }));
    expect(lang.getAttribute('aria-expanded')).toBe('false');
  });

  it('a focusout to nowhere (the window loses focus) leaves the list as it is', () => {
    const { lang, items } = parts(mount('Desktop').canvas);
    lang.click();
    items[0].dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }));
    expect(lang.getAttribute('aria-expanded')).toBe('true');
  });

  it('the menu and the language list work independently', () => {
    const { toggle, menu, lang } = parts(mount('Desktop').canvas);
    lang.click(); toggle.click();
    expect(menu.hidden).toBe(false);
    expect(lang.getAttribute('aria-expanded')).toBe('false'); // the click on the toggle is a click outside the list
    lang.click();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
  });

  it('ids are unique across renders, so two headers on a page do not share a target', () => {
    const a = parts(mount('Desktop').canvas);
    const ids = [a.menu.id, a.list.id];
    const b = parts(mount('Desktop').canvas);
    expect(ids.includes(b.menu.id) || ids.includes(b.list.id)).toBe(false);
  });

  it('the three reference widths are stories with the viewport set: 375, 768, 1440', () => {
    expect(stories.Mobile.globals.viewport.value).toBe('w375');
    expect(stories.Tablet.globals.viewport.value).toBe('w768');
    expect(stories.Desktop.globals.viewport.value).toBe('w1440');
  });

  it('MenuOpen: the play presses the toggle', async () => {
    const { story, canvas } = mount('MenuOpen');
    await story.play({ canvasElement: canvas });
    expect(parts(canvas).menu.hidden).toBe(false);
  });

  it('LanguageOpen: the play opens the list', async () => {
    const { story, canvas } = mount('LanguageOpen');
    await story.play({ canvasElement: canvas });
    expect(parts(canvas).lang.getAttribute('aria-expanded')).toBe('true');
  });

  it('LanguageKeyboard: the play opens the list and puts focus on the current language', async () => {
    const { story, canvas } = mount('LanguageKeyboard');
    await story.play({ canvasElement: canvas });
    const { lang, items } = parts(canvas);
    expect(lang.getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(items.find((a) => a.getAttribute('aria-current') === 'true'));
  });

  it('the sheet opens the list by aria-expanded and hides the closed list from the keyboard', async () => {
    const { default: css } = await import('../styles/components.css?raw');
    expect(css).toMatch(/\.nav-lang\[aria-expanded="true"\] \+ \.nav-lang-menu \{[^}]*visibility: visible/);
    expect(css).toMatch(/\.nav-lang-menu \{[^}]*visibility: hidden/);
    expect(css).toMatch(/\.navbar\[hidden\] \{ display: none/);
  });
});
