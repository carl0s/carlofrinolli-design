// The copy of the batch C stories and the notes that say how a story was built.
import { describe, it, expect } from 'vitest';
import * as card from './Card.stories.js';
import * as numerals from './CardNumerals.stories.js';
import * as header from './HeaderNav.stories.js';
import * as footer from './Footer.stories.js';
import * as bookmark from './Bookmark.stories.js';
import * as rotator from './Rotator.stories.js';
import * as crawler from './Crawler.stories.js';
import * as roles from './TypeRoles.stories.js';
import * as containers from './Containers.stories.js';
import * as home from './Home.stories.js';
import { mounter } from './_component-suite.js';

const stripComments = (src) => src.replace(/^\s*\/\/.*$/gm, ''); // whole-line comments only: a "//" inside a line is often "https://"

const files = import.meta.glob(['./_fixtures.js', './TypeRoles.stories.js', './Containers.stories.js', './Card*.stories.js', './Timeline.stories.js', './Home.stories.js', './Drawer.stories.js', './EmptyState.stories.js', './DatePicker.stories.js', './Button.stories.js'], { query: '?raw', import: 'default' });

describe('the copy', () => {
  it('scans the crawler-link copy of Home.stories.js: a line with a URL is not cut at "https://"', async () => {
    const src = stripComments(await files['./Home.stories.js']());
    expect(src).toContain('Discover my process');
    expect(src).toContain('Drop me a line');
    expect(stripComments('a // note\nb = "https://x.y"; // tail\n// whole line\nc')).toContain('"https://x.y"');
  });

  it('invents no year and names no confidential client in the fixtures and the type-role stories', async () => {
    for (const [file, load] of Object.entries(files)) {
      const src = stripComments(await load());
      expect(src, file).not.toMatch(/\b(2023|2024|2025|2026)\b/);
      expect(src, file).not.toMatch(/Loquis/i);
      expect(src, file).not.toMatch(/Feature card title|List card title/);
    }
  });

  it('Headings use real copy for h2 and h3', () => {
    const { canvas } = mounter(roles)('Headings');
    expect(canvas.querySelector('.h2').textContent).not.toMatch(/card title/i);
    expect(canvas.querySelector('.h3').textContent).not.toMatch(/card title/i);
  });
});

describe('Storybook shows how a story was built when the DS has no example', () => {
  const note = (m, n) => mounter(m)(n).canvas.querySelector('p[data-note]');
  it.each([
    [card, 'Default', /\.card-heading.*\.card-text/],
    [numerals, 'Default', /no markup example.*timeline/i],
    [numerals, 'InGrid', /no markup example.*timeline/i],
    [header, 'Desktop', /\.navbar-mobile-menu/],
    [footer, 'Desktop', /icons/i],
    [bookmark, 'Following', /beside/i],
    [rotator, 'Default', /reduced motion/i],
    [rotator, 'WithPauseControl', /data-paused.*DS rule stops/i],
    [crawler, 'Default', /touch/i],
    [crawler, 'WithPauseControl', /data-paused.*DS rule stops/i],
    [roles, 'Captions', /caption-mono/],
    [roles, 'Figures', /stats-icon/],
    [containers, 'StatsGrid', /kpi/i],
    [home, 'Hero', /no photograph/i],
    [home, 'Strip', /h3 role/i],
    [home, 'CaseStudies', /card-gallery-title/],
    [home, 'AboutMe', /arrow_forward/],
  ])('%#: the note is on the page, as a small muted paragraph', (m, name, re) => {
    const n = note(m, name);
    expect(n, name).not.toBeNull();
    expect(n.className).toBe('text-small text-muted');
    expect(n.textContent).toMatch(re);
  });
});
