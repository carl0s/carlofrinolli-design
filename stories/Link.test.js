// Componenti/Link: DS markup (skill/HTML.md § Link) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Link.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const { mount } = componentSuite({
  title: 'Componenti/Link', stories, names: ['Default', 'Disabled', 'Focus'], rows: ['Link'],
  probe: { args: { label: PROBE }, selector: '.link' },
});

describe('Componenti/Link', () => {
  it('Default is an <a class="link"> with an href, inside a text paragraph', () => {
    const a = mount('Default').canvas.querySelector('p.text a.link');
    expect(a.getAttribute('href')).toBeTruthy();
    expect(a.textContent).toBe('the source');
  });

  it('Focus moves focus to the link', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.link'));
  });
});
