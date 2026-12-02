// Componenti/Button icon: DS markup (DESIGN.md § Button · icon) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './ButtonIcon.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const { mount } = componentSuite({
  title: 'Componenti/Button icon', stories, names: ['Default', 'Disabled', 'Focus'], rows: ['Button · icon (Icon only)'],
});

describe('Componenti/Button icon', () => {
  it('is a <button class="btn-icon"> with an aria-label and an aria-hidden icon', () => {
    const b = mount('Default').canvas.querySelector('button.btn-icon');
    expect(b.getAttribute('aria-label')).toBeTruthy();
    expect(b.querySelector('svg').getAttribute('aria-hidden')).toBe('true');
  });

  it('Focus moves focus to the button', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.btn-icon'));
  });

  it('a label is an attribute value, never markup', () => {
    const canvas = document.createElement('div');
    canvas.append(stories.default.render({ ...stories.default.args, label: PROBE }));
    expect(canvas.querySelector('img')).toBeNull();
    expect(canvas.querySelector('.btn-icon').getAttribute('aria-label')).toBe(PROBE);
  });
});
