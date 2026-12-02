// Componenti/Rotator: DS markup (skill/HTML.md § Rotator), the is-N word count, shared DS gates, and the a11y warning as the DS states it.
// DS a11y warning (registry "specified · a11y warning", DESIGN.md § Flagged warnings, skill/HTML.md): the rotator keeps playing under
// prefers-reduced-motion (exempted in theme.css, the author's decision of 2026-10-20) and runs forever; the page adds a pause control (L12).
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as stories from './Rotator.stories.js';
import { componentSuite, ROOT, PROBE } from './_component-suite.js';

const names = ['Default', 'TwoWords', 'EightWords', 'WithPauseControl'];
const { mount } = componentSuite({
  title: 'Componenti/Rotator', stories, names, rows: ['Rotator', 'Button'],
  probe: { args: { words: [PROBE, 'hacks'] }, selector: '.rotator-list' },
});
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const list = (canvas) => canvas.querySelector('h1 > .rotator > .rotator-list');

describe('Componenti/Rotator', () => {
  it.each([['Default', 5], ['TwoWords', 2], ['EightWords', 8]])('%s is a heading with a rotator of %i words, class is-%i', (name, n) => {
    const l = list(mount(name).canvas);
    expect(l.classList.contains(`is-${n}`)).toBe(true);
    expect(l.children.length).toBe(n + 1);
  });

  it('the list repeats the first word last, and that copy is aria-hidden', () => {
    for (const n of ['Default', 'TwoWords', 'EightWords']) {
      const kids = [...list(mount(n).canvas).children];
      const last = kids.at(-1);
      expect(last.getAttribute('aria-hidden'), n).toBe('true');
      expect(last.textContent, n).toBe(kids[0].textContent);
      for (const k of kids.slice(0, -1)) expect(k.hasAttribute('aria-hidden'), n).toBe(false);
    }
  });

  it('the words are authored in lowercase: .rotator sets the uppercase (rule L9), the story never overrides it', () => {
    for (const w of [...list(mount('Default').canvas).children]) expect(w.textContent).toBe(w.textContent.toLowerCase());
    expect(read('styles/components.css')).toMatch(/\.rotator \{[^}]*text-transform: uppercase/);
  });

  it('every word count 2 to 8 has its keyframes and its duration of N words on --d-word', () => {
    const css = read('styles/components.css');
    for (let n = 2; n <= 8; n++) {
      expect(css).toContain(`@keyframes rotator-${n}`);
      expect(css).toContain(`.rotator-list.is-${n} { animation-name: rotator-${n}; animation-duration: calc(var(--d-word) * ${n}); }`);
    }
  });

  it('the list runs forever on the overshoot curve', () => {
    expect(read('styles/components.css')).toMatch(/\.rotator-list \{[^}]*animation-timing-function: var\(--ease-overshoot\);[^}]*animation-iteration-count: infinite/);
  });

  it('under reduced motion it keeps playing: theme.css takes every element but .rotator-list to --d-reduced (the DS warning)', () => {
    const theme = read('styles/theme.css');
    expect(theme).toMatch(/prefers-reduced-motion: reduce\) \{[\s\S]*\*:not\(\.rotator-list\), \*::before, \*::after \{[^}]*animation-duration: var\(--d-reduced\) !important/);
    expect(read('DESIGN.md')).toMatch(/\| Rotator \|[^\n]*specified · a11y warning/);
  });

  describe('the pause control the DS asks the page to add (WCAG 2.2.2)', () => {
    const fakeAnimations = (canvas) => {
      const state = { paused: 0, played: 0 };
      list(canvas).getAnimations = () => [{ pause: () => { state.paused++; }, play: () => { state.played++; } }];
      return state;
    };

    it('WithPauseControl is the heading and a ghost button that says what it does', () => {
      const { canvas } = mount('WithPauseControl');
      const b = canvas.querySelector('button.btn.btn-ghost');
      expect(b.textContent).toBe('Pause motion');
      expect(b.getAttribute('type')).toBe('button');
      expect(b.hasAttribute('aria-pressed')).toBe(false);
    });

    it('the button pauses the animation and turns into "Play motion", then plays it again', () => {
      const { canvas } = mount('WithPauseControl');
      const state = fakeAnimations(canvas);
      const b = canvas.querySelector('button.btn');
      b.click();
      expect(state).toEqual({ paused: 1, played: 0 });
      expect(b.textContent).toBe('Play motion');
      b.click();
      expect(state).toEqual({ paused: 1, played: 1 });
      expect(b.textContent).toBe('Pause motion');
    });

    it('without the Web Animations API the button still toggles its label', () => {
      const { canvas } = mount('WithPauseControl');
      const b = canvas.querySelector('button.btn');
      expect(() => b.click()).not.toThrow();
      expect(b.textContent).toBe('Play motion');
    });

    it('the other stories ship none: the system ships no control (DS)', () => {
      for (const n of ['Default', 'TwoWords', 'EightWords']) expect(mount(n).canvas.querySelector('button'), n).toBeNull();
    });
  });
});
