// Componenti/Type roles: DS markup (DESIGN.md § Typography · Roles in markup), one story per role group, shared DS gates.
// Roles have no anatomy and no states: a story is text carrying the class. The DS has no markup for .caption-mono, .kpi-comparison,
// .stats-value, .stats-label (class lists only): they sit on a <p> like their siblings. .stats-icon is a glyph slot with no markup: not shown.
import { describe, it, expect } from 'vitest';
import * as stories from './TypeRoles.stories.js';
import { componentSuite, registryClasses, PROBE } from './_component-suite.js';

const names = ['Headings', 'EyebrowKickerLead', 'Text', 'Captions', 'Quotes', 'Figures'];
const { mount } = componentSuite({
  title: 'Componenti/Type roles', stories, names, rows: ['Type roles'],
  probe: { args: { title: PROBE }, selector: '.h1' },
});
const SKIPPED = ['stats-icon'];
const classesIn = (n) => new Set([...mount(n).canvas.querySelectorAll('[class]')].flatMap((e) => [...e.classList]));
const text = (n, sel) => [...mount(n).canvas.querySelectorAll(sel)].map((e) => e.tagName.toLowerCase());

describe('Componenti/Type roles', () => {
  it('Headings: one h1, then h2 and h3, each with its class', () => {
    expect(text('Headings', '.h1, .h2, .h3')).toEqual(['h1', 'h2', 'h3']);
  });

  it('EyebrowKickerLead: the eyebrow before a title, the mono eyebrow, the kicker after it, the lede in ink and in the accent', () => {
    const c = classesIn('EyebrowKickerLead');
    for (const k of ['eyebrow', 'eyebrow-mono', 'kicker', 'lead', 'is-accent']) expect(c.has(k), k).toBe(true);
    const { canvas } = mount('EyebrowKickerLead');
    expect(canvas.querySelector('.lead:not(.is-accent)')).not.toBeNull();
    expect(canvas.querySelector('.lead.is-accent')).not.toBeNull();
    const order = [...canvas.querySelectorAll('.eyebrow, .h2, .kicker')].map((e) => e.className);
    expect(order).toEqual(['eyebrow', 'h2', 'kicker']);
  });

  it('Text: running text, small text, muted metadata', () => {
    const c = classesIn('Text');
    for (const k of ['text', 'text-small', 'text-muted']) expect(c.has(k), k).toBe(true);
  });

  it('Captions: a figure with its caption, and the mono caption', () => {
    const { canvas } = mount('Captions');
    const f = canvas.querySelector('figure');
    expect(f.querySelector('img').getAttribute('alt').length).toBeGreaterThan(8);
    expect(f.querySelector('figcaption.caption')).not.toBeNull();
    expect(canvas.querySelector('.caption-mono')).not.toBeNull();
  });

  it('Quotes: a blockquote for .quote, and the pull quote and the serif paragraph on paragraphs', () => {
    const { canvas } = mount('Quotes');
    expect(canvas.querySelector('blockquote.quote')).not.toBeNull();
    expect(canvas.querySelector('p.pull-quote')).not.toBeNull();
    expect(canvas.querySelector('p.serif')).not.toBeNull();
  });

  it('Figures: the figures sit in their titled blocks (.kpi and .stats), the DS example first', () => {
    const { canvas } = mount('Figures');
    expect(canvas.querySelector('section.kpi > h3.kpi-title + .kpi-grid > div > p.kpi-value + p.kpi-trend')).not.toBeNull();
    expect(canvas.querySelector('section.stats > h3.stats-title + .stats-grid .stats-value')).not.toBeNull();
    const c = classesIn('Figures');
    for (const k of ['kpi-value', 'kpi-trend', 'kpi-comparison', 'stats-value', 'stats-label']) expect(c.has(k), k).toBe(true);
  });

  it('every role class of the registry row is shown by a story, but the ones listed as skipped', () => {
    const shown = new Set(names.flatMap((n) => [...classesIn(n)]));
    const missing = [...registryClasses('Type roles')].filter((k) => !shown.has(k) && !SKIPPED.includes(k));
    expect(missing).toEqual([]);
  });

  it('the copy is real: no placeholder text', () => {
    for (const n of names) expect(mount(n).canvas.textContent, n).not.toMatch(/lorem|ipsum|\(esempio\)|placeholder/i);
  });
});
