// Componenti/Breadcrumb: DS markup (DESIGN.md § Breadcrumb), shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Breadcrumb.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Default', 'TwoLevels'];
const { mount } = componentSuite({
  title: 'Componenti/Breadcrumb', stories, names, rows: ['Breadcrumb'],
  probe: { args: { current: PROBE }, selector: '[aria-current="page"]' },
});

describe('Componenti/Breadcrumb', () => {
  it('Default is an <ol class="breadcrumb"> in <nav aria-label="Breadcrumb">: links, then the current page', () => {
    const { canvas } = mount('Default');
    const ol = canvas.querySelector('nav[aria-label="Breadcrumb"] > ol.breadcrumb');
    const items = [...ol.children].map((li) => li.className || (li.querySelector('a') ? 'link' : 'current'));
    expect(items).toEqual(['link', 'breadcrumb-sep', 'link', 'breadcrumb-sep', 'current']);
  });

  it('separators are hidden from assistive technology', () => {
    for (const n of names) for (const s of mount(n).canvas.querySelectorAll('.breadcrumb-sep')) expect(s.getAttribute('aria-hidden')).toBe('true');
  });

  it('the current page is the last item, plain text with aria-current="page", not a link', () => {
    for (const n of names) {
      const { canvas } = mount(n);
      const last = canvas.querySelector('ol').lastElementChild;
      expect(last.getAttribute('aria-current')).toBe('page');
      expect(last.querySelector('a')).toBeNull();
      expect(canvas.querySelectorAll('[aria-current]').length).toBe(1);
    }
  });

  it('a separator sits between every two items', () => {
    const { canvas } = mount('TwoLevels');
    const kids = [...canvas.querySelector('ol').children];
    kids.forEach((li, i) => expect(li.classList.contains('breadcrumb-sep')).toBe(i % 2 === 1));
  });
});
