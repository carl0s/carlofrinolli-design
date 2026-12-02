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
    // the h3 role is part of the component: bold large text, so the bone on the accent passes 1.4.3 (owner approval 2026-12-02)
    expect([...p.children].map((x) => x.tagName + (x.className ? '.' + x.className.split(' ').join('.') : ''))).toEqual(['A.crawler-link.h3', 'SPAN.h3', 'A.crawler-link.h3']);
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
    // Same contract as the rotator: data-paused on the strip, no Web Animations pause() (it would switch off the CSS :hover and
    // :focus-within pause for good). The sheet's .crawler[data-paused] .crawler-track rule stops the motion.
    it('WithPauseControl is the strip and a ghost button that says what it does', () => {
      const b = mount('WithPauseControl').canvas.querySelector('button.btn.btn-ghost');
      expect(b.textContent).toBe('Pause motion');
      expect(b.getAttribute('type')).toBe('button');
    });

    it('the button records the pause on the strip and swaps its label', () => {
      const { canvas } = mount('WithPauseControl');
      const strip = canvas.querySelector('.crawler');
      const b = canvas.querySelector('button.btn');
      expect(strip.hasAttribute('data-paused')).toBe(false);
      b.click();
      expect(strip.hasAttribute('data-paused')).toBe(true);
      expect(b.textContent).toBe('Play motion');
      b.click();
      expect(strip.hasAttribute('data-paused')).toBe(false);
    });

    it('it never touches the animation itself, so the CSS pause under pointer and keyboard keeps working', () => {
      const { canvas } = mount('WithPauseControl');
      const strip = canvas.querySelector('.crawler');
      let called = 0;
      strip.getAnimations = () => { called++; return []; };
      canvas.querySelector('button.btn').click();
      expect(called).toBe(0);
      expect(strip.getAttribute('style')).toBeNull();
    });

    it('the DS has the paused-state rule (owner approval 2026-12-02): data-paused on the strip computes animation-play-state paused on the track', () => {
      expect(read('styles/components.css')).toMatch(/\.crawler\[data-paused\] \.crawler-track/);
      const { canvas } = mount('WithPauseControl');
      const strip = canvas.querySelector('.crawler');
      const track = strip.querySelector('.crawler-track');
      const style = document.createElement('style');
      style.textContent = read('styles/components.css');
      document.head.append(style);
      try {
        expect(getComputedStyle(track).animationPlayState).not.toBe('paused');
        strip.setAttribute('data-paused', '');
        expect(getComputedStyle(track).animationPlayState).toBe('paused');
      } finally { style.remove(); }
    });

    it('the other stories ship no control: the system ships none (DS)', () => {
      for (const n of ['Default', 'FocusPaused']) expect(mount(n).canvas.querySelector('button'), n).toBeNull();
    });
  });
});
