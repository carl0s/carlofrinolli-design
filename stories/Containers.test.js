// Componenti/Containers: the layout rules of DESIGN.md § Layout · Containers, each with real DS children, shared DS gates.
// A container draws nothing and has no states. Rules shown on their component's page are not repeated here (ELSEWHERE);
// .notice-layer is fixed over the whole viewport with a scrim and is not shown (its page renders the bar without it).
import { describe, it, expect } from 'vitest';
import * as stories from './Containers.stories.js';
import { componentSuite, registryClasses, PROBE } from './_component-suite.js';

const names = ['Section', 'SectionGround', 'SectionTall', 'SectionHero', 'SectionCentered', 'MediaWell', 'CardGrid', 'CardGalleryGrid', 'CardActions', 'KpiGrid', 'StatsGrid', 'ProgressBlock'];
const { mount } = componentSuite({
  title: 'Componenti/Containers', stories, names,
  rows: ['Card', 'Card · gallery', 'Button', 'Progress'],
  probe: { args: { title: PROBE }, selector: '.h2, .card-title, .card-gallery-title, .kpi-title, .stats-title, .progress-title' },
});
const ELSEWHERE = { 'btn-round-row': 'ButtonRound', 'avatar-group': 'Avatar', 'toast-region': 'Toast', 'skeleton-stack': 'Skeleton', 'table-scroll': 'Table' };
const NOT_SHOWN = ['notice-layer'];
const used = (n) => new Set([...mount(n).canvas.querySelectorAll('[class]')].flatMap((e) => [...e.classList]));

describe('Componenti/Containers', () => {
  it.each([
    ['Section', 'section.section'], ['SectionGround', 'section.section.section-ground'], ['SectionTall', 'section.section.section-tall'],
    ['SectionHero', 'section.section.section-hero'], ['SectionCentered', 'section.section.is-centered'], ['MediaWell', 'div.media-well > img'], ['CardGrid', 'div.card-grid > article.card'],
    ['CardGalleryGrid', 'div.card-gallery-grid > a.card-gallery'], ['CardActions', 'div.card-actions > a.btn'],
    ['KpiGrid', 'section.kpi > h3.kpi-title + div.kpi-grid > div > p.kpi-value'], ['StatsGrid', 'section.stats > h3.stats-title.is-ink + div.stats-grid > div > p.stats-value'],
    ['ProgressBlock', 'section.progress-block > h3.progress-title + div.progress[role="progressbar"]'],
  ])('%s places real DS components in its container: %s', (n, sel) => {
    expect(mount(n).canvas.querySelector(sel)).not.toBeNull();
  });

  it('the section family holds a heading and a lede, not an empty box', () => {
    for (const n of ['Section', 'SectionGround', 'SectionTall', 'SectionHero', 'SectionCentered']) {
      const s = mount(n).canvas.querySelector('section');
      expect(s.querySelector('h2.h2').textContent.length, n).toBeGreaterThan(6);
      expect(s.querySelector('p.lead, p.text'), n).not.toBeNull();
    }
  });

  it('the grids hold at least three children, so the columns have something to place', () => {
    expect(mount('CardGrid').canvas.querySelector('.card-grid').children.length).toBeGreaterThanOrEqual(3);
    expect(mount('KpiGrid').canvas.querySelector('.kpi-grid').children.length).toBeGreaterThanOrEqual(3);
    expect(mount('StatsGrid').canvas.querySelector('.stats-grid').children.length).toBeGreaterThanOrEqual(4);
  });

  it('CardActions puts the primary first', () => {
    expect(mount('CardActions').canvas.querySelector('.card-actions > a.btn').className).toBe('btn btn-primary');
  });

  it('the progress in ProgressBlock is the DS progress with its value printed and drawn', () => {
    const p = mount('ProgressBlock').canvas.querySelector('.progress');
    expect(p.getAttribute('aria-valuenow')).toBe('64');
    expect(p.querySelector('.progress-fill').getAttribute('style')).toBe('width:64%');
    expect(p.querySelector('.progress-value').textContent).toBe('64 %');
  });

  it('every container class of the registry row is shown here, shown on its own page, or listed as not shown', async () => {
    const shown = new Set(names.flatMap((n) => [...used(n)]));
    const files = import.meta.glob('./*.stories.js', { query: '?raw', import: 'default' });
    const containers = [...registryClasses('Containers (rules)')];
    const rest = [];
    for (const k of containers) {
      if (shown.has(k) || NOT_SHOWN.includes(k)) continue;
      const page = ELSEWHERE[k];
      if (!page) { rest.push(k); continue; }
      const src = await files[`./${page}.stories.js`]();
      if (!src.includes(`'${k}'`)) rest.push(`${k} (not in ${page})`);
    }
    expect(rest).toEqual([]);
  });

  it('the copy is real: no placeholder text', () => {
    for (const n of names) expect(mount(n).canvas.textContent, n).not.toMatch(/lorem|ipsum|\(esempio\)|placeholder/i);
  });
});

describe('the centred section modifier (owner approval 2026-12-02)', () => {
  it('is in the sheet, the registry row, the section entry of DESIGN.md and the HTML reference, with no new value', async () => {
    const { default: css } = await import('../styles/components.css?raw');
    expect(css).toMatch(/\.section\.is-centered, \.section\.is-centered > \* \{ text-align: center; \}/);
    expect(registryClasses('Containers (rules)').has('is-centered')).toBe(true);
    const { default: design } = await import('../DESIGN.md?raw');
    expect(design).toMatch(/\| `\.section` · [^\n]*`\.is-centered`/);
    const { default: html } = await import('../skill/HTML.md?raw');
    expect(html).toMatch(/<section class="section is-centered">/);
  });
});
