// Componenti/Text input search: DS markup (skill/HTML.md § Form controls) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Search.stories.js';
import { componentSuite } from './_component-suite.js';

const { mount } = componentSuite({
  title: 'Componenti/Text input search', stories, names: ['Default', 'Focus'],
  rows: ['Text input · search'],
});

describe('Componenti/Text input search', () => {
  it('is a <label class="search-field"> holding an aria-hidden .search-icon and a type=search .search-input with an aria-label', () => {
    const f = mount('Default').canvas.querySelector('label.search-field');
    expect(f.querySelector('svg.search-icon').getAttribute('aria-hidden')).toBe('true');
    const i = f.querySelector('input.search-input');
    expect(i.type).toBe('search');
    expect(i.getAttribute('aria-label')).toBeTruthy();
  });

  it('Focus moves focus to the search input', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.search-input'));
  });
});
