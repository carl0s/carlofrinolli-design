// Componenti/Bookmark: DS markup (DESIGN.md § Bookmark), the widening, the current rule, the scroll observer, shared DS gates.
// DESIGN.md's observer calls `.observe(...ids)`: observe takes one target, so that snippet watches the first heading only.
// The story's script observes each heading; the test pins that.
import { describe, it, expect, afterEach, vi } from 'vitest';
import * as stories from './Bookmark.stories.js';
import { bookmarkFollow } from './_behaviours.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'Widened', 'Following'];
const { mount } = componentSuite({
  title: 'Componenti/Bookmark', stories, names, rows: ['Bookmark'],
  probe: { args: { title: PROBE }, selector: '.bookmark-title' },
});
/** jsdom has onscrollend on the prototype chain; a browser without scrollend does not. Hides it until the returned function runs. */
const withoutScrollend = () => {
  let owner = window;
  while (owner && !Object.prototype.hasOwnProperty.call(owner, 'onscrollend')) owner = Object.getPrototypeOf(owner);
  const desc = Object.getOwnPropertyDescriptor(owner, 'onscrollend');
  delete owner.onscrollend;
  return () => Object.defineProperty(owner, 'onscrollend', desc);
};
const current = (canvas) => [...canvas.querySelectorAll('.bookmark-link')].map((a) => a.getAttribute('aria-current') === 'true');

describe('Componenti/Bookmark', () => {
  it('Default is the DS markup: a labelled nav, a panel with a title and a list of two levels', () => {
    const nav = mount('Default').canvas.querySelector('nav.bookmark');
    expect(nav.getAttribute('aria-label')).toBeTruthy();
    expect(nav.children.length).toBe(1);
    const panel = nav.querySelector(':scope > .bookmark-panel');
    expect(panel.children[0].matches('p.bookmark-title')).toBe(true);
    expect(panel.children[1].matches('ul.bookmark-list')).toBe(true);
    const items = [...panel.querySelectorAll('li.bookmark-item')];
    expect(items.map((i) => i.classList.contains('is-sub'))).toEqual([false, true, true, true]);
    for (const i of items) expect(i.children[0].matches('a.bookmark-link[href^="#"]')).toBe(true);
  });

  it('one entry is the current section, marked aria-current="true"', () => {
    for (const n of names) expect(current(mount(n).canvas).filter(Boolean).length, n).toBe(1);
  });

  it('the widening is CSS: pointer or focus within widens the panel to its longest title, at most --content-max-narrow, ground solid', async () => {
    const { default: css } = await import('../styles/components.css?raw');
    expect(css).toMatch(/\.bookmark:hover \.bookmark-panel, \.bookmark:focus-within \.bookmark-panel \{[^}]*width: max-content;[^}]*max-width: var\(--content-max-narrow\);[^}]*background-color: var\(--ground\)/);
    expect(css).toMatch(/\.bookmark-panel \{[^}]*transition:[^;]*var\(--d-panel\) var\(--ease-standard\)/);
  });

  it('a link in the panel accents on hover and the current one takes the mint rule on its start', async () => {
    const { default: css } = await import('../styles/components.css?raw');
    expect(css).toMatch(/\.bookmark-link:hover \{ color: var\(--accent\)/);
    expect(css).toMatch(/\.bookmark-link\[aria-current="true"\] \{[^}]*var\(--accent-2\)/);
  });

  it('Default carries a title long enough to show the widening and the ellipsis', () => {
    const longest = Math.max(...[...mount('Default').canvas.querySelectorAll('.bookmark-link')].map((a) => a.textContent.length));
    expect(longest).toBeGreaterThan(40);
  });

  it('Widened: the play puts focus on a link in the panel, which :focus-within widens', async () => {
    const { story, canvas } = mount('Widened');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement.matches('.bookmark-link')).toBe(true);
    expect(canvas.querySelector('.bookmark').contains(document.activeElement)).toBe(true);
  });

  describe('Following: the current section follows the scroll', () => {
    const real = globalThis.IntersectionObserver;
    afterEach(() => { globalThis.IntersectionObserver = real; });
    const fake = () => {
      const seen = { options: null, targets: [], callback: null };
      globalThis.IntersectionObserver = class {
        constructor(cb, options) { seen.callback = cb; seen.options = options; }
        observe(t) { seen.targets.push(t); }
        disconnect() {}
      };
      return seen;
    };

    it('the page body has a heading for every entry, and every link points at one', () => {
      fake();
      const { canvas } = mount('Following');
      const heads = [...canvas.querySelectorAll('h1[id], h2[id]')];
      const links = [...canvas.querySelectorAll('.bookmark-link')];
      expect(heads.length).toBe(links.length);
      for (const a of links) expect(canvas.querySelector(`#${a.hash.slice(1)}`)).not.toBeNull();
    });

    it('observes every heading with the DS band: the top fifth of the viewport', () => {
      const seen = fake();
      const { canvas } = mount('Following');
      expect(seen.options).toEqual({ rootMargin: '0px 0px -80% 0px' });
      expect(seen.targets).toEqual([...canvas.querySelectorAll('h1[id], h2[id]')]);
    });

    it('a heading entering the band makes its link current and clears the others, going down or up', () => {
      const seen = fake();
      const { canvas } = mount('Following');
      const heads = seen.targets;
      seen.callback([{ target: heads[2], isIntersecting: true }]);
      expect(current(canvas)).toEqual([false, false, true, false]);
      seen.callback([{ target: heads[1], isIntersecting: true }]);
      expect(current(canvas)).toEqual([false, true, false, false]);
    });

    it('a heading leaving the band changes nothing: the section stays current until another passes', () => {
      const seen = fake();
      const { canvas } = mount('Following');
      seen.callback([{ target: seen.targets[2], isIntersecting: true }]);
      seen.callback([{ target: seen.targets[2], isIntersecting: false }]);
      expect(current(canvas)).toEqual([false, false, true, false]);
    });

    it('before any heading reaches the band, the first entry is current', () => {
      fake();
      expect(current(mount('Following').canvas)).toEqual([true, false, false, false]);
    });

    it('a click on an entry makes it current at once, and the anchor stays native (no preventDefault)', () => {
      fake();
      const { canvas } = mount('Following');
      const links = [...canvas.querySelectorAll('.bookmark-link')];
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
      links[3].dispatchEvent(ev);
      expect(ev.defaultPrevented).toBe(false);
      expect(current(canvas)).toEqual([false, false, false, true]);
    });

    it('after a click the observer is ignored until the scroll ends: the last entry stays current although the previous heading is reported', () => {
      const seen = fake();
      const { canvas } = mount('Following');
      [...canvas.querySelectorAll('.bookmark-link')][3].dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      seen.callback([{ target: seen.targets[2], isIntersecting: true }]);
      expect(current(canvas)).toEqual([false, false, false, true]);
      document.dispatchEvent(new Event('scrollend'));
      seen.callback([{ target: seen.targets[2], isIntersecting: true }]);
      expect(current(canvas)).toEqual([false, false, true, false]);
    });

    it('with no scrollend in the browser a timeout lets the observer back in', () => {
      vi.useFakeTimers();
      const restore = withoutScrollend();
      try {
        const seen = fake();
        const { canvas } = mount('Following');
        [...canvas.querySelectorAll('.bookmark-link')][3].dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
        seen.callback([{ target: seen.targets[1], isIntersecting: true }]);
        expect(current(canvas)).toEqual([false, false, false, true]);
        vi.advanceTimersByTime(2000);
        seen.callback([{ target: seen.targets[1], isIntersecting: true }]);
        expect(current(canvas)).toEqual([false, true, false, false]);
      } finally { restore(); vi.useRealTimers(); }
    });

    it('in a browser with scrollend the timeout is not armed: the lock waits for the scroll to end however long it takes', () => {
      vi.useFakeTimers();
      try {
        const seen = fake();
        const { canvas } = mount('Following');
        [...canvas.querySelectorAll('.bookmark-link')][3].dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
        vi.advanceTimersByTime(5000);
        seen.callback([{ target: seen.targets[1], isIntersecting: true }]);
        expect(current(canvas)).toEqual([false, false, false, true]);
        document.dispatchEvent(new Event('scrollend'));
        seen.callback([{ target: seen.targets[1], isIntersecting: true }]);
        expect(current(canvas)).toEqual([false, true, false, false]);
      } finally { vi.useRealTimers(); }
    });

    it('when the sections scroll in a container, its scrollend lets the observer back in (scrollend does not bubble to the document)', () => {
      try {
        const seen = fake();
        const nav = document.createElement('nav');
        nav.innerHTML = '<a class="bookmark-link" href="#a">A</a><a class="bookmark-link" href="#b">B</a>';
        const box = document.createElement('div');
        box.style.overflowY = 'auto';
        box.innerHTML = '<h2 id="a">A</h2><h2 id="b">B</h2>';
        document.body.replaceChildren(nav, box);
        bookmarkFollow(nav, box);
        const at = () => [...nav.querySelectorAll('a')].map((a) => a.getAttribute('aria-current') === 'true');
        nav.querySelectorAll('a')[1].dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
        seen.callback([{ target: seen.targets[0], isIntersecting: true }]);
        expect(at()).toEqual([false, true]);
        box.dispatchEvent(new Event('scrollend'));
        seen.callback([{ target: seen.targets[0], isIntersecting: true }]);
        expect(at()).toEqual([true, false]);
      } finally { globalThis.IntersectionObserver = real; }
    });

    it('with no IntersectionObserver in the browser the markup still works', () => {
      globalThis.IntersectionObserver = undefined;
      expect(() => mount('Following')).not.toThrow();
    });
  });

  it('is absent below 700px: the sheet hides the slot and shows it from 700px', async () => {
    const { default: css } = await import('../styles/components.css?raw');
    expect(css).toMatch(/\.bookmark \{[^}]*display: none/);
    expect(css).toMatch(/@media \(min-width: 700px\) \{[^}]*\.bookmark \{ display: block; position: sticky/);
  });
});
