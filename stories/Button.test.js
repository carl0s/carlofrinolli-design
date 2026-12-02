// Componenti/Button: the story renders the DS markup, passes axe, and the DS gates.
import { describe, it, expect, beforeEach } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import axe from 'axe-core';
import * as stories from './Button.stories.js';
import { registryClasses } from './_component-suite.js';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const core = require('../api/_mcp/core');
const compliance = require('../api/_mcp/compliance');

const meta = stories.default;
const names = ['Primary', 'Ghost', 'Filled', 'Small', 'Large', 'Focus', 'Disabled', 'Link', 'OnAccent', 'Hover', 'Pressed'];

// the DS side, read from the repo: the Button registry row and every class components.css draws
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const buttonRow = read('DESIGN.md').split('\n').find((l) => l.startsWith('| Button |') && l.split('|')[2].includes('`.btn`'));
const buttonClasses = new Set([...buttonRow.split('|')[2].matchAll(/\.([a-z0-9-]+)/g)].map((m) => m[1]));
const cssClasses = new Set([...read('styles/components.css').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.([a-z][a-z0-9-]*)/g)].map((m) => m[1]));

function mount(name) {
  const story = stories[name];
  const canvas = document.createElement('div');
  document.body.replaceChildren(canvas);
  const out = (story.render ?? meta.render)({ ...meta.args, ...story.args }, { canvasElement: canvas });
  if (typeof out === 'string') canvas.innerHTML = out; else canvas.append(out);
  return { story, canvas };
}

describe('Componenti/Button', () => {
  beforeEach(() => { document.body.replaceChildren(); });

  it('is titled Componenti/Button and exports the eleven stories', () => {
    expect(meta.title).toBe('Componenti/Button');
    for (const n of names) expect(stories[n], n).toBeTruthy();
  });

  it.each([
    ['Primary', ['btn', 'btn-primary']],
    ['Ghost', ['btn', 'btn-ghost']],
    ['Filled', ['btn', 'btn-filled']],
    ['Small', ['btn', 'btn-primary', 'btn-sm']],
    ['Large', ['btn', 'btn-primary', 'btn-lg']],
    ['Focus', ['btn', 'btn-primary']],
    ['Disabled', ['btn', 'btn-primary']],
    ['Link', ['btn', 'btn-primary']],
    ['OnAccent', ['btn', 'btn-primary', 'on-accent']],
    ['Hover', ['btn', 'btn-primary']],
    ['Pressed', ['btn', 'btn-primary']],
  ])('%s renders the DS classes', (name, classes) => {
    const { canvas } = mount(name);
    const el = canvas.querySelector('.btn');
    expect(el).not.toBeNull();
    for (const c of classes) expect(el.classList.contains(c), c).toBe(true);
  });

  it('every class in every story exists in components.css and in the Button row (or the Notice bar, Containers or Type roles rows)', () => {
    expect(buttonClasses.has('btn-primary')).toBe(true);
    const allowed = new Set([...buttonClasses, ...['Notice bar', 'Containers (rules)', 'Type roles'].flatMap((r) => [...registryClasses(r)])]);
    for (const n of names) {
      const { canvas } = mount(n);
      for (const el of canvas.querySelectorAll('[class]')) {
        for (const c of el.classList) {
          expect(cssClasses.has(c), `${n}: .${c} not in components.css`).toBe(true);
          expect(allowed.has(c), `${n}: .${c} not in the Button row`).toBe(true);
        }
      }
    }
  });

  it('every <button> has type="button"', () => {
    for (const n of names) {
      const { canvas } = mount(n);
      for (const b of canvas.querySelectorAll('button')) expect(b.getAttribute('type'), n).toBe('button');
    }
  });

  it('Disabled is a disabled button; Link is an <a class="btn"> with an href', () => {
    expect(mount('Disabled').canvas.querySelector('button.btn').disabled).toBe(true);
    const a = mount('Link').canvas.querySelector('a.btn');
    expect(a.getAttribute('href')).toBeTruthy();
  });

  it('OnAccent sits the buttons on the accent surface (.notice)', () => {
    const { canvas } = mount('OnAccent');
    expect(canvas.querySelector('.notice .btn.on-accent')).not.toBeNull();
  });

  it('a label is text, never markup', () => {
    const canvas = document.createElement('div');
    document.body.replaceChildren(canvas);
    const out = meta.render({ type: 'btn-primary', label: '<img src=x onerror=alert(1)>' });
    canvas.append(out);
    expect(canvas.querySelector('img')).toBeNull();
    expect(canvas.querySelector('.btn').textContent).toBe('<img src=x onerror=alert(1)>');
  });

  it('Focus moves focus to the button', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.btn'));
  });

  it.each(names)('%s has no axe violations', async (name) => {
    mount(name);
    // jsdom has no layout or computed colours: contrast is covered by verify-ds.py check e. A story is a fragment, not a page: no landmark rule
    const r = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
    expect(r.violations.map((v) => v.id)).toEqual([]);
  });

  it('uses no literal value: classes and tokens only', () => {
    for (const n of names) {
      const { canvas } = mount(n);
      expect(canvas.innerHTML, n).not.toMatch(/style=|#[0-9a-f]{3,8}\b|\d(px|rem|ms)\b/i);
    }
  });

  it('markup passes the DS compliance check', () => {
    const repo = core.load(ROOT);
    for (const n of names) {
      const { canvas } = mount(n);
      const res = compliance.check(repo, canvas.innerHTML);
      expect(res.findings.filter((f) => f.severity === 'error'), n).toEqual([]);
    }
  });

  it('verify-ds.py passes', () => {
    const out = execFileSync('python3', ['verify-ds.py'], { cwd: ROOT, encoding: 'utf8' });
    expect(out).toMatch(/([1-9]\d*) of \1 checks pass/);
  });
});
