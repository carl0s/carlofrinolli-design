// Componenti/Slider: DS markup (DESIGN.md § Slider), the fill and value behaviour and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Slider.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'Disabled', 'Focus', 'Drag'];
const { mount } = componentSuite({
  title: 'Componenti/Slider', stories, names, rows: ['Slider', 'Input · textarea · select'],
  probe: { args: { label: PROBE }, selector: '.label' },
});

const fill = (input) => input.style.getPropertyValue('--slider-fill') || /--slider-fill:\s*([^;]+)/.exec(input.getAttribute('style') ?? '')?.[1];

describe('Componenti/Slider', () => {
  it('has the DS parts: label, printed value, range input, scale of the two ends', () => {
    const s = mount('Default').canvas.querySelector('.slider');
    const head = s.querySelector('.slider-head');
    const label = head.querySelector('label.label.label-sm');
    const out = head.querySelector('output.slider-value');
    const input = s.querySelector('input.slider-input[type="range"]');
    expect(label.getAttribute('for')).toBe(input.id);
    expect(out.getAttribute('for')).toBe(input.id);
    expect(out.textContent).toBe(input.value);
    expect(s.querySelector('.slider-scale').getAttribute('aria-hidden')).toBe('true');
    expect([...s.querySelectorAll('.slider-scale span')].map((x) => x.textContent)).toEqual([input.min, input.max]);
  });

  it('the fill starts at the value\'s share of the scale', () => {
    const input = mount('Default').canvas.querySelector('.slider-input');
    expect(fill(input)).toBe('40%');
  });

  it('on input the script sets --slider-fill and prints the value', () => {
    const { canvas } = mount('Default');
    const input = canvas.querySelector('.slider-input');
    input.value = '75';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(fill(input)).toBe('75%');
    expect(canvas.querySelector('.slider-value').textContent).toBe('75');
  });

  it('Drag: the play moves the thumb and the fill and the value follow', async () => {
    const { story, canvas } = mount('Drag');
    const input = canvas.querySelector('.slider-input');
    const before = input.value;
    await story.play({ canvasElement: canvas });
    expect(input.value).not.toBe(before);
    expect(fill(input)).toBe(`${input.value}%`);
    expect(canvas.querySelector('.slider-value').textContent).toBe(input.value);
  });

  it('Disabled disables the input', () => {
    expect(mount('Disabled').canvas.querySelector('.slider-input').disabled).toBe(true);
  });

  it('Focus moves focus to the range input', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.slider-input'));
  });
});
