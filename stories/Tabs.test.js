// Componenti/Tabs: DS markup (DESIGN.md § Tabs), the keyboard pattern, shared DS gates.
// The DS says "Arrow keys move between tabs; the script is the host's". Wrap-around, Home and End are the WAI-ARIA tabs pattern.
import { describe, it, expect } from 'vitest';
import * as stories from './Tabs.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'Keyboard', 'Focus'];
const { mount } = componentSuite({
  title: 'Componenti/Tabs', stories, names, rows: ['Tabs'],
  probe: { args: { first: PROBE }, selector: '.tab' },
});

const parts = (canvas) => ({
  list: canvas.querySelector('.tabs'),
  tabs: [...canvas.querySelectorAll('.tab')],
  panels: [...canvas.querySelectorAll('.tab-panel')],
});
const key = (node, k) => node.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
const state = (canvas) => {
  const { tabs, panels } = parts(canvas);
  return { selected: tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'), shown: panels.findIndex((p) => !p.hidden), focus: tabs.indexOf(document.activeElement) };
};

describe('Componenti/Tabs', () => {
  it('Default is the DS markup: a labelled tablist of buttons, one selected, each wired to a panel', () => {
    const { list, tabs, panels } = parts(mount('Default').canvas);
    expect(list.getAttribute('role')).toBe('tablist');
    expect(list.getAttribute('aria-label')).toBeTruthy();
    expect(tabs.length).toBeGreaterThan(2);
    expect(panels.length).toBe(tabs.length);
    tabs.forEach((t, i) => {
      expect(t.tagName).toBe('BUTTON');
      expect(t.getAttribute('role')).toBe('tab');
      expect(t.getAttribute('aria-controls')).toBe(panels[i].id);
      expect(panels[i].getAttribute('role')).toBe('tabpanel');
      expect(panels[i].getAttribute('aria-labelledby')).toBe(t.id);
      expect(t.getAttribute('aria-selected')).toBe(String(i === 0));
      expect(t.getAttribute('tabindex')).toBe(i === 0 ? null : '-1');
      expect(panels[i].hidden).toBe(i !== 0);
    });
  });

  it('a click selects a tab, shows its panel and hides the others', () => {
    const { canvas } = mount('Default');
    parts(canvas).tabs[2].click();
    expect(state(canvas)).toMatchObject({ selected: 2, shown: 2 });
    const { tabs } = parts(canvas);
    expect(tabs.map((t) => t.getAttribute('tabindex'))).toEqual(['-1', '-1', null]);
  });

  it('ArrowRight and ArrowLeft move to the next and previous tab, wrapping at the ends, and take focus', () => {
    const { canvas } = mount('Default');
    const { tabs } = parts(canvas);
    tabs[0].focus();
    key(tabs[0], 'ArrowRight');
    expect(state(canvas)).toEqual({ selected: 1, shown: 1, focus: 1 });
    key(tabs[1], 'ArrowLeft'); key(tabs[0], 'ArrowLeft');
    expect(state(canvas)).toEqual({ selected: 2, shown: 2, focus: 2 });
    key(tabs[2], 'ArrowRight');
    expect(state(canvas)).toEqual({ selected: 0, shown: 0, focus: 0 });
  });

  it('Home and End go to the first and the last tab', () => {
    const { canvas } = mount('Default');
    const { tabs } = parts(canvas);
    tabs[0].focus();
    key(tabs[0], 'End');
    expect(state(canvas)).toEqual({ selected: 2, shown: 2, focus: 2 });
    key(tabs[2], 'Home');
    expect(state(canvas)).toEqual({ selected: 0, shown: 0, focus: 0 });
  });

  it('an arrow key is cancelled so the rail does not scroll; other keys are left alone', () => {
    const { tabs } = parts(mount('Default').canvas);
    tabs[0].focus();
    const arrow = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
    tabs[0].dispatchEvent(arrow);
    expect(arrow.defaultPrevented).toBe(true);
    const other = new KeyboardEvent('keydown', { key: 'a', bubbles: true, cancelable: true });
    tabs[1].dispatchEvent(other);
    expect(other.defaultPrevented).toBe(false);
  });

  it('Keyboard: the play focuses the first tab, presses ArrowRight then End', async () => {
    const { story, canvas } = mount('Keyboard');
    await story.play({ canvasElement: canvas });
    expect(state(canvas)).toEqual({ selected: 2, shown: 2, focus: 2 });
  });

  it('Focus moves focus to the selected tab', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(parts(canvas).tabs[0]);
  });
});
