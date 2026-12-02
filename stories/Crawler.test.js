// Componenti/Crawler: DS markup (DESIGN.md § Crawler), the pause under pointer and keyboard (L12), the stop under reduced motion,
// the a11y warning as the DS states it, shared DS gates.
// DS a11y warning (registry "specified · a11y warning", § Flagged warnings): the crawler runs forever (2.2.2 asks a pause for motion over 5s);
// it pauses under the pointer and the keyboard, not under touch; the system ships no control, the page adds one.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as stories from './Crawler.stories.js';
import { componentSuite, ROOT, PROBE } from './_component-suite.js';

const names = ['Default', 'FocusPaused', 'WithPauseControl'];
const { mount } = componentSuite({
  title: 'Componenti/Crawler', stories, names, rows: ['Crawler', 'Button'],
  probe: { args: { line: PROBE }, selector: '.crawler-text' },
});
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

describe('Componenti/Crawler', () => {
  it('Default is the DS markup: the track holds the line twice, the hover layer holds links and social', () => {
    const c = mount('Default').canvas.querySelector('div.crawler');
    expect([...c.children].map((x) => x.className)).toEqual(['crawler-track', 'crawler-hover']);
    const [a, b] = c.querySelectorAll('.crawler-track > p.crawler-text');
    expect(a.hasAttribute('aria-hidden')).toBe(false);
    expect(b.getAttribute('aria-hidden')).toBe('true');
    expect(b.textContent).toBe(a.textContent);
  });

  it('the links are a sentence: link, a connective of its own, link; the social row has named icon links', () => {
    const c = mount('Default').canvas;
    const p = c.querySelector('p.crawler-links');
    expect([...p.children].map((x) => x.tagName + (x.className ? '.' + x.className : ''))).toEqual(['A.crawler-link', 'SPAN', 'A.crawler-link']);
    expect(p.children[1].textContent).toBe('or');
    for (const a of c.querySelectorAll('.crawler-social > a.crawler-social-link')) {
      expect(a.getAttribute('aria-label')).toBeTruthy();
      expect(a.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
    }
  });

  it('the loop pauses under the pointer and under the keyboard (:hover and :focus-within), both in the sheet', () => {
    expect(read('styles/components.css')).toMatch(/\.crawler:hover \.crawler-track, \.crawler:focus-within \.crawler-track \{ animation-play-state: paused; \}/);
  });

  it('the loop is forever and linear on --d-marquee, sliding the track by half its width', () => {
    const css = read('styles/components.css');
    expect(css).toMatch(/\.crawler-track \{[^}]*animation: crawler var\(--d-marquee\) var\(--ease-linear\) infinite/);
    expect(css).toMatch(/@keyframes crawler \{ to \{ transform: translateX\(-50%\); \} \}/);
  });

  it('under reduced motion the loop stops: theme.css runs every animation once, in --d-reduced; the crawler is not exempt', () => {
    const theme = read('styles/theme.css');
    expect(theme).toMatch(/\*:not\(\.rotator-list\), \*::before, \*::after \{[^}]*animation-duration: var\(--d-reduced\) !important;[^}]*animation-iteration-count: 1 !important/);
    expect(theme).not.toMatch(/crawler/);
    expect(read('styles/tokens.css')).toMatch(/--d-reduced:\s*0s/);
  });

  it('the hover layer exists from 700px, shows under the pointer and on focus-within, and does not exist on the phone', () => {
    const css = read('styles/components.css');
    expect(css).toMatch(/\.crawler-hover \{[^}]*display: none/);
    expect(css).toMatch(/@media \(min-width: 700px\) \{\s*\.crawler-hover \{ display: flex; \}[^\n]*\n\s*\.crawler:hover \.crawler-hover, \.crawler:focus-within \.crawler-hover \{ opacity: 1; \}/);
  });

  it('FocusPaused: the play focuses the first link, which :focus-within turns into a pause', async () => {
    const { story, canvas } = mount('FocusPaused');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.crawler-link'));
    expect(canvas.querySelector('.crawler').contains(document.activeElement)).toBe(true);
  });

  describe('the pause control the DS asks the page to add (WCAG 2.2.2)', () => {
    const fakeAnimations = (canvas) => {
      const state = { paused: 0, played: 0 };
      canvas.querySelector('.crawler').getAnimations = () => [{ pause: () => { state.paused++; }, play: () => { state.played++; } }];
      return state;
    };

    it('WithPauseControl is the strip and a ghost button that says what it does', () => {
      const b = mount('WithPauseControl').canvas.querySelector('button.btn.btn-ghost');
      expect(b.textContent).toBe('Pause motion');
      expect(b.getAttribute('type')).toBe('button');
    });

    it('the button pauses and plays the strip and swaps its label', () => {
      const { canvas } = mount('WithPauseControl');
      const state = fakeAnimations(canvas);
      const b = canvas.querySelector('button.btn');
      b.click();
      expect(state).toEqual({ paused: 1, played: 0 });
      expect(b.textContent).toBe('Play motion');
      b.click();
      expect(state).toEqual({ paused: 1, played: 1 });
    });

    it('a pause chosen on the button survives the pointer or focus leaving the strip', () => {
      const { canvas } = mount('WithPauseControl');
      const state = fakeAnimations(canvas);
      canvas.querySelector('button.btn').click();
      const before = state.paused;
      canvas.querySelector('.crawler').dispatchEvent(new MouseEvent('mouseout', { bubbles: true }));
      canvas.querySelector('.crawler').dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
      expect(state.paused).toBeGreaterThan(before);
      expect(state.played).toBe(0);
    });

    it('the other stories ship no control: the system ships none (DS)', () => {
      for (const n of ['Default', 'FocusPaused']) expect(mount(n).canvas.querySelector('button'), n).toBeNull();
    });
  });
});
