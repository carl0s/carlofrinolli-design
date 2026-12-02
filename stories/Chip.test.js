// Componenti/Chip: DS markup (DESIGN.md § Chip), the dismiss behaviour and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Chip.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Pressable', 'Selected', 'Link', 'Dismissible', 'Focus', 'Disabled'];
const { mount } = componentSuite({
  title: 'Componenti/Chip', stories, names, rows: ['Chip'],
  probe: { args: { label: PROBE }, selector: '.chip', fixed: ['Dismissible'] },
});

describe('Componenti/Chip', () => {
  it('Pressable is a button with aria-pressed false; Selected has aria-pressed true', () => {
    expect(mount('Pressable').canvas.querySelector('button.chip').getAttribute('aria-pressed')).toBe('false');
    expect(mount('Selected').canvas.querySelector('button.chip').getAttribute('aria-pressed')).toBe('true');
  });

  it('Link is an <a class="chip"> with an href', () => {
    expect(mount('Link').canvas.querySelector('a.chip').getAttribute('href')).toBeTruthy();
  });

  it('Disabled is a disabled button chip', () => {
    expect(mount('Disabled').canvas.querySelector('button.chip').disabled).toBe(true);
  });

  it('Dismissible puts a .chip-dismiss with an aria-label inside a <span class="chip">', () => {
    const d = mount('Dismissible').canvas.querySelector('span.chip .chip-dismiss');
    expect(d.getAttribute('aria-label')).toMatch(/^Remove /);
  });

  it('clicking the dismiss button removes its chip and only that one', () => {
    const { canvas } = mount('Dismissible');
    const chips = canvas.querySelectorAll('.chip');
    expect(chips.length).toBe(2);
    chips[0].querySelector('.chip-dismiss').click();
    expect(canvas.querySelectorAll('.chip').length).toBe(1);
    expect(canvas.querySelector('.chip').textContent).toContain('Motion');
  });

  it('dismiss moves focus to the next chip\'s dismiss button, else the previous, else the container', () => {
    const { canvas } = mount('Dismissible');
    const dismiss = () => [...canvas.querySelectorAll('.chip-dismiss')];
    const [first, second] = dismiss();
    first.focus();
    first.click();
    expect(document.activeElement).toBe(second);
    second.click();
    expect(document.activeElement).toBe(canvas.firstElementChild);
  });

  it('dismissing the last chip of several focuses the previous one\'s dismiss button', () => {
    const { canvas } = mount('Dismissible');
    const [first, second] = [...canvas.querySelectorAll('.chip-dismiss')];
    second.focus();
    second.click();
    expect(document.activeElement).toBe(first);
  });

  it('the Dismissible play dismisses the first chip', async () => {
    const { story, canvas } = mount('Dismissible');
    await story.play({ canvasElement: canvas });
    expect(canvas.querySelectorAll('.chip').length).toBe(1);
  });

  it('Focus moves focus to the chip', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.chip'));
  });
});
