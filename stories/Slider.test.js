// Componenti/Slider: DS markup (DESIGN.md § Slider), the fill and value behaviour and the shared DS gates.
import { describe, it, expect } from 'vitest';
import { slider } from './_behaviours.js';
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

  const build = (min, max, step, value) => {
    const root = document.createElement('div');
    root.innerHTML = `<input class="slider-input" type="range" min="${min}" max="${max}" step="${step}" value="${value}"><output class="slider-value"></output>`;
    slider(root);
    return root;
  };
  const move = (root, v) => {
    const i = root.querySelector('input');
    i.value = v;
    i.dispatchEvent(new Event('input', { bubbles: true }));
    return fill(i);
  };

  it('handles decimal scales: the share of 0.25 on 0 to 1 is 25%, of 0.3 on 0 to 0.5 is 60%', () => {
    expect(fill(build(0, 1, 0.05, 0.25).querySelector('input'))).toBe('25%');
    expect(fill(build(0, 0.5, 0.1, 0.3).querySelector('input'))).toBe('60%');
  });

  it('rounds the share to a clean percentage', () => {
    expect(fill(build(0, 3, 1, 1).querySelector('input'))).toMatch(/^33(\.\d{1,2})?%$/);
  });

  it('min equal to max never writes NaN: the fill is 0%', () => {
    const root = build(5, 5, 1, 5);
    expect(fill(root.querySelector('input'))).toBe('0%');
    expect(move(root, '5')).toBe('0%');
    expect(root.querySelector('output').textContent).toBe('5');
  });

  it('a negative scale: -10 on -20 to 20 is 25%', () => {
    expect(fill(build(-20, 20, 5, -10).querySelector('input'))).toBe('25%');
  });
});
