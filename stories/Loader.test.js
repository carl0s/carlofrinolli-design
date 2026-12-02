// Componenti/Loader: DS markup (DESIGN.md § Loader), sizes, the <picture> that swaps the still mark under reduced motion, shared DS gates.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as stories from './Loader.stories.js';
import { componentSuite, PROBE, ROOT } from './_component-suite.js';

const names = ['Default', 'Large', 'ExtraLarge', 'NoLabel'];
const { mount } = componentSuite({ title: 'Componenti/Loader', stories, names, rows: ['Loader'] });

describe('Componenti/Loader', () => {
  // the shared probe expects no <img>, and the loader's mark is one: the same check, counting the mark
  it('a label is text, never markup', () => {
    const canvas = document.createElement('div');
    document.body.replaceChildren(canvas);
    canvas.append(stories.default.render({ ...stories.default.args, label: PROBE }));
    expect(canvas.querySelectorAll('img').length).toBe(1);
    expect(canvas.querySelector('img').className).toBe('loader-mark');
    expect(canvas.querySelector('.loader-label').textContent).toBe(PROBE);
  });

  it('Default is the DS example: role status, a <picture> with the reduced-motion source, the loader image, a label', () => {
    const l = mount('Default').canvas.querySelector('.loader');
    expect(l.getAttribute('role')).toBe('status');
    const src = l.querySelector('picture > source');
    expect(src.getAttribute('srcset')).toBe('assets/mark.svg');
    expect(src.getAttribute('media')).toBe('(prefers-reduced-motion: reduce)');
    const img = l.querySelector('picture > img.loader-mark');
    expect(img.getAttribute('src')).toBe('assets/loader.svg');
    expect(img.getAttribute('alt')).toBe('');
    expect(l.querySelector('.loader-label').textContent).not.toBe('');
  });

  it('the two files exist in assets/', () => {
    for (const f of ['loader.svg', 'mark.svg']) expect(fs.existsSync(path.join(ROOT, 'assets', f)), f).toBe(true);
  });

  it('Large and ExtraLarge add .loader-lg and .loader-xl on the .loader', () => {
    expect(mount('Large').canvas.querySelector('.loader.loader-lg')).not.toBeNull();
    expect(mount('ExtraLarge').canvas.querySelector('.loader.loader-xl')).not.toBeNull();
  });

  it('without a label the .loader carries an aria-label (DS)', () => {
    const l = mount('NoLabel').canvas.querySelector('.loader');
    expect(l.querySelector('.loader-label')).toBeNull();
    expect(l.getAttribute('aria-label')).toBeTruthy();
  });
});
