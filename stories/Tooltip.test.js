// Componenti/Tooltip: DS markup (DESIGN.md § Tooltip), hover and focus in the stylesheet, Escape dismiss, shared DS gates.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as stories from './Tooltip.stories.js';
import { componentSuite, PROBE, ROOT } from './_component-suite.js';

const names = ['Default', 'Focus', 'Dismissed'];
const { mount } = componentSuite({
  title: 'Componenti/Tooltip', stories, names, rows: ['Tooltip', 'Button'],
  probe: { args: { text: PROBE }, selector: '.tooltip' },
});
const css = fs.readFileSync(path.join(ROOT, 'styles/components.css'), 'utf8');

const parts = (canvas) => ({
  wrap: canvas.querySelector('.tooltip-wrap'),
  trigger: canvas.querySelector('.tooltip-wrap button'),
  tip: canvas.querySelector('.tooltip'),
});
const esc = (node) => node.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

describe('Componenti/Tooltip', () => {
  it('the trigger carries aria-describedby to a role="tooltip" note, inside .tooltip-wrap', () => {
    const { trigger, tip } = parts(mount('Default').canvas);
    expect(tip.getAttribute('role')).toBe('tooltip');
    expect(trigger.getAttribute('aria-describedby')).toBe(tip.id);
  });

  it('the tooltip holds text only, never an action', () => {
    const { tip } = parts(mount('Default').canvas);
    expect(tip.querySelector('button, a, input')).toBeNull();
  });

  it('the stylesheet shows it on hover AND on focus-within of the wrap, and hides it otherwise', () => {
    expect(css).toMatch(/\.tooltip-wrap:hover \.tooltip,\s*\.tooltip-wrap:focus-within \.tooltip\s*\{[^}]*opacity:\s*1/);
    expect(css).toMatch(/\.tooltip\s*\{[^}]*opacity:\s*0;[^}]*visibility:\s*hidden/);
  });

  it('Focus: the play focuses the trigger (which is what shows the note)', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(parts(canvas).trigger);
  });

  it('Escape hides the note while the trigger keeps focus', () => {
    const { trigger, tip } = parts(mount('Default').canvas);
    trigger.focus();
    expect(tip.hidden).toBe(false);
    esc(trigger);
    expect(tip.hidden).toBe(true);
    expect(document.activeElement).toBe(trigger);
  });

  it('the note is back on the next hover or focus', () => {
    const { wrap, trigger, tip } = parts(mount('Default').canvas);
    trigger.focus(); esc(trigger);
    wrap.dispatchEvent(new MouseEvent('mouseenter'));
    expect(tip.hidden).toBe(false);
    esc(trigger);
    trigger.blur(); trigger.focus();
    expect(tip.hidden).toBe(false);
  });

  it('Escape on the document hides a hovered note even when focus is elsewhere (WCAG 1.4.13)', () => {
    const { canvas, } = mount('Default');
    const { wrap, tip } = parts(canvas);
    const other = document.createElement('button');
    canvas.append(other);
    other.focus();
    wrap.dispatchEvent(new MouseEvent('mouseenter'));
    expect(tip.hidden).toBe(false);
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(tip.hidden).toBe(true);
    expect(document.activeElement).toBe(other);
  });

  it('the Escape listener leaves with the story', () => {
    const { canvas } = mount('Default');
    const { tip } = parts(canvas);
    canvas.remove();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(tip.hidden).toBe(false);
  });

  it('Dismissed: the play focuses the trigger and presses Escape', async () => {
    const { story, canvas } = mount('Dismissed');
    await story.play({ canvasElement: canvas });
    expect(parts(canvas).tip.hidden).toBe(true);
  });
});
