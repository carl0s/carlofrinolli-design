// Componenti/Notice bar: DS markup (DESIGN.md § Notice bar), actions and reopen, shared DS gates.
// Rendered without the fixed full-screen .notice-layer and its scrim (they would cover the canvas).
import { describe, it, expect, vi, afterEach } from 'vitest';
import * as stories from './NoticeBar.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Open', 'Closed', 'Reopened'];
const { mount } = componentSuite({
  title: 'Componenti/Notice bar', stories, names, rows: ['Notice bar', 'Button', 'Button · round (Icon only)'],
  probe: { args: { title: PROBE }, selector: '.notice-title' },
});
const bar = (c) => c.querySelector('section.notice');
const reopen = (c) => c.querySelector('.notice-reopen');

describe('Componenti/Notice bar', () => {
  it('Open: a section named by its title, with text and the three actions, primary first, all on-accent', () => {
    const { canvas } = mount('Open');
    const b = bar(canvas);
    expect(b.getAttribute('aria-labelledby')).toBe(b.querySelector('.notice-title').id);
    expect(b.querySelector('.notice-text > h2.notice-title')).not.toBeNull();
    expect(b.querySelector('.notice-text > p.notice-body')).not.toBeNull();
    const actions = [...b.querySelectorAll('.notice-actions > button')];
    expect(actions.map((a) => a.className)).toEqual([
      'btn btn-primary on-accent', 'btn btn-ghost on-accent', 'btn btn-ghost on-accent',
    ]);
    expect(reopen(canvas)).toBeNull();
  });

  it('is rendered without the fixed layer', () => {
    for (const n of names) expect(mount(n).canvas.querySelector('.notice-layer')).toBeNull();
  });

  it.each([0, 1, 2])('action %i closes the bar and puts the reopen button in its place', (i) => {
    const { canvas } = mount('Open');
    bar(canvas).querySelectorAll('.notice-actions button')[i].click();
    expect(bar(canvas)).toBeNull();
    const r = reopen(canvas);
    expect(r.classList.contains('btn-round')).toBe(true);
    expect(r.classList.contains('is-filled')).toBe(true);
    expect(r.getAttribute('aria-label')).toBeTruthy();
    expect(document.activeElement).toBe(r);
  });

  describe('focus after a choice', () => {
    afterEach(() => vi.restoreAllMocks());
    const hideReopen = (hidden) => {
      const real = window.getComputedStyle.bind(window);
      vi.spyOn(window, 'getComputedStyle').mockImplementation((n, ...r) => (
        n.classList?.contains('notice-reopen') ? { display: hidden ? 'none' : 'inline-flex' } : real(n, ...r)
      ));
    };

    it('the reopen button is displayed: it takes focus', () => {
      hideReopen(false);
      const { canvas } = mount('Open');
      bar(canvas).querySelector('.btn-primary').click();
      expect(document.activeElement).toBe(reopen(canvas));
    });

    it('the reopen button is not displayed (under 700px): focus goes to the story container, not to body', () => {
      hideReopen(true);
      const { canvas } = mount('Open');
      bar(canvas).querySelector('.btn-primary').click();
      expect(document.activeElement).not.toBe(document.body);
      expect(document.activeElement).toBe(canvas.firstElementChild);
      expect(document.activeElement.getAttribute('tabindex')).toBe('-1');
    });
  });

  it('the reopen button brings the bar back, takes itself away and puts focus on the first action', () => {
    const { canvas } = mount('Open');
    bar(canvas).querySelector('.btn-primary').click();
    reopen(canvas).click();
    expect(reopen(canvas)).toBeNull();
    expect(document.activeElement).toBe(bar(canvas).querySelector('.btn-primary'));
  });

  it('Closed: the play chooses, leaving the reopen button; Reopened: the play ends with the bar open again', async () => {
    const closed = mount('Closed');
    await closed.story.play({ canvasElement: closed.canvas });
    expect(bar(closed.canvas)).toBeNull();
    expect(reopen(closed.canvas)).not.toBeNull();
    const again = mount('Reopened');
    await again.story.play({ canvasElement: again.canvas });
    expect(bar(again.canvas)).not.toBeNull();
    expect(reopen(again.canvas)).toBeNull();
  });
});
