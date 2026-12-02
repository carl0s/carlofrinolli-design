// Componenti/Button: the story renders the DS markup, passes axe, and the DS gates.
import { describe, it, expect, beforeEach } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import axe from 'axe-core';
import * as stories from './Button.stories.js';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const core = require('../api/_mcp/core');
const compliance = require('../api/_mcp/compliance');

const meta = stories.default;
const names = ['Primary', 'Ghost', 'Filled', 'Small', 'Large', 'Focus'];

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

  it('is titled Componenti/Button and exports the six stories', () => {
    expect(meta.title).toBe('Componenti/Button');
    for (const n of names) expect(stories[n], n).toBeTruthy();
  });

  it.each([
    ['Primary', ['btn', 'btn-primary']],
    ['Ghost', ['btn', 'btn-ghost']],
    ['Filled', ['btn', 'btn-filled']],
    ['Small', ['btn', 'btn-primary', 'btn-sm']],
    ['Large', ['btn', 'btn-primary', 'btn-lg']],
    ['Focus', ['btn']],
  ])('%s renders the DS classes', (name, classes) => {
    const { canvas } = mount(name);
    const el = canvas.querySelector('.btn');
    expect(el).not.toBeNull();
    for (const c of classes) expect(el.classList.contains(c), c).toBe(true);
  });

  it('Focus moves focus to the button', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.btn'));
  });

  it.each(names)('%s has no axe violations', async (name) => {
    mount(name);
    // jsdom has no layout or computed colours: contrast is covered by verify-ds.py check e
    const r = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } });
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
    expect(out).toMatch(/6 of 6 checks pass/);
  });
});
