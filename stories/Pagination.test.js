// Componenti/Pagination: DS markup and the seven-box window (DESIGN.md § Pagination), shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Pagination.stories.js';
import { componentSuite } from './_component-suite.js';

const names = ['First', 'Second', 'Middle', 'Last', 'Short'];
const { mount } = componentSuite({ title: 'Componenti/Pagination', stories, names, rows: ['Pagination'] });

// the DS window on nine pages: "<" and ">" are the arrows, [n] the current page
const shape = (canvas) => [...canvas.querySelectorAll('.pagination-link')].map((a) => {
  if (a.getAttribute('rel') === 'prev') return '<';
  if (a.getAttribute('rel') === 'next') return '>';
  return a.getAttribute('aria-current') === 'page' ? `[${a.textContent}]` : a.textContent;
}).join(' ');

describe('Componenti/Pagination', () => {
  it.each([
    ['First', '[1] 2 3 4 5 >'],
    ['Second', '< 1 [2] 3 4 5 >'],
    ['Middle', '< 3 4 [5] 6 7 >'],
    ['Last', '< 5 6 7 8 [9]'],
    ['Short', '< 1 [2] 3 >'],
  ])('%s draws the window %s', (name, expected) => {
    expect(shape(mount(name).canvas)).toBe(expected);
  });

  it('is a <nav aria-label="Pages"> with a list of links', () => {
    const { canvas } = mount('Middle');
    const nav = canvas.querySelector('nav.pagination');
    expect(nav.getAttribute('aria-label')).toBe('Pages');
    expect(nav.querySelectorAll('ul.pagination-list > li > a.pagination-link').length).toBe(7);
  });

  it('exactly one link is the current page, and it carries aria-current="page"', () => {
    for (const n of names) expect(mount(n).canvas.querySelectorAll('[aria-current]').length).toBe(1);
  });

  it('the arrows have rel, an aria-label, an icon hidden from AT, and point at the neighbouring page', () => {
    const { canvas } = mount('Middle');
    const prev = canvas.querySelector('[rel="prev"]');
    const next = canvas.querySelector('[rel="next"]');
    expect(prev.getAttribute('aria-label')).toBe('Previous page');
    expect(next.getAttribute('aria-label')).toBe('Next page');
    expect(prev.getAttribute('href')).toBe('?p=4');
    expect(next.getAttribute('href')).toBe('?p=6');
    for (const a of [prev, next]) expect(a.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
  });

  it('the arrows are removed at the ends, never disabled', () => {
    expect(mount('First').canvas.querySelector('[rel="prev"]')).toBeNull();
    expect(mount('Last').canvas.querySelector('[rel="next"]')).toBeNull();
    for (const n of names) expect(mount(n).canvas.querySelector('[aria-disabled]')).toBeNull();
  });

  it('page links point at ?p=n', () => {
    const { canvas } = mount('First');
    expect([...canvas.querySelectorAll('.pagination-link:not([rel])')].map((a) => a.getAttribute('href'))).toEqual(['?p=1', '?p=2', '?p=3', '?p=4', '?p=5']);
  });
});
