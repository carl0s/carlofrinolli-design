// Disabled round button, icon button and link: the one treatment of § 12, no new look (DESIGN.md § Accessibility, known issue 4).
import { describe, it, expect, beforeAll } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as round from './ButtonRound.stories.js';
import * as icon from './ButtonIcon.stories.js';
import * as link from './Link.stories.js';
import { mounter, ROOT } from './_component-suite.js';
import { atWidth } from './_media.js';
import { resolveDeclared } from './_foundations.js';

const design = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf8');

describe('the stories', () => {
  it('Button round / Disabled is a disabled <button class="btn-round"> with its label', () => {
    const b = mounter(round)('Disabled').canvas.querySelector('button.btn-round');
    expect(b.disabled).toBe(true);
    expect(b.getAttribute('aria-label')).toBeTruthy();
  });
  it('Button icon / Disabled is a disabled <button class="btn-icon"> with its label', () => {
    const b = mounter(icon)('Disabled').canvas.querySelector('button.btn-icon');
    expect(b.disabled).toBe(true);
    expect(b.getAttribute('aria-label')).toBeTruthy();
  });
  it('Link / Disabled is an <a class="link" aria-disabled="true"> and a click on it is stopped', () => {
    const a = mounter(link)('Disabled').canvas.querySelector('a.link');
    expect(a.getAttribute('aria-disabled')).toBe('true');
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    a.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
  });
  it('an enabled link is not stopped', () => {
    const a = mounter(link)('Default').canvas.querySelector('a.link');
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    a.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(false);
  });
});

describe('the DS: one treatment', () => {
  it('§ 12 gives the button, the round button, the icon button and the link one treatment: the disabled opacity token and not-allowed (computed)', () => {
    const off = atWidth(1440);
    try {
      document.body.innerHTML = '<button class="btn btn-primary" disabled>a</button><button class="btn-round" disabled>b</button><button class="btn-round" aria-disabled="true">c</button>' +
        '<button class="btn-icon" disabled>d</button><button class="btn-icon" aria-disabled="true">e</button><a class="link" aria-disabled="true">f</a>';
      const want = resolveDeclared('--opacity-disabled');
      const nodes = [...document.body.children];
      expect(nodes.length).toBe(6);
      for (const n of nodes) {
        const cs = getComputedStyle(n);
        expect(parseFloat(cs.opacity), n.outerHTML).toBe(parseFloat(want));
        expect(cs.cursor, n.outerHTML).toBe('not-allowed');
      }
    } finally { off(); }
  });
  it('DESIGN.md says it in the state index, one line each, and in the disabled rule', () => {
    expect(design).toMatch(/\| `\.btn-round` `\.btn-icon` `\.link` \| disabled \|[^\n]*`opacity --opacity-disabled`[^\n]*`cursor: not-allowed`/);
  });
});
