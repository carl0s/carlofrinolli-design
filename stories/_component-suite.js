// Shared by the Componenti/*.test.js files. Not a story file and not a test file: Storybook loads
// *.stories.js only, vitest *.test.js only. The checks are the ones Button.test.js runs, kept in one place:
// DS classes read from components.css and the registry row of DESIGN.md, type="button", axe,
// no literal value, the compliance check, verify-ds.py.
import { describe, it, expect, beforeEach } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import axe from 'axe-core';

const require = createRequire(import.meta.url);
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const core = require('../api/_mcp/core');
const compliance = require('../api/_mcp/compliance');

const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const designLines = read('DESIGN.md').split('\n');
export const cssClasses = new Set([...read('styles/components.css').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.([a-z][a-z0-9-]*)/g)].map((m) => m[1]));

/** The classes of a registry row of DESIGN.md (§ 3.0 table): the row whose first cell is `name`. */
export const registryClasses = (name) => {
  const row = designLines.find((l) => l.startsWith(`| ${name} |`) && l.split('|')[2]?.includes('`.'));
  if (!row) throw new Error(`no registry row "${name}" in DESIGN.md`);
  return new Set([...row.split('|')[2].matchAll(/\.([a-z0-9-]+)/g)].map((m) => m[1]));
};

/** Render a story the way Storybook does: meta.render(args), or the story's own render. */
export const mounter = (stories) => (name) => {
  const story = stories[name];
  const canvas = document.createElement('div');
  document.body.replaceChildren(canvas);
  const out = (story.render ?? stories.default.render)({ ...stories.default.args, ...story.args }, { canvasElement: canvas });
  if (typeof out === 'string') canvas.innerHTML = out; else canvas.append(out);
  return { story, canvas };
};

// a style attribute may only set a component's own custom property, from a token or a share: --sw, --slider-fill;
// or the width of a progress fill, a share as the DS example writes it: width:64%, on .progress-fill only (styleAllowed)
export const STYLE_OK = /^(--sw:\s*var\(--[a-z0-9-]+\)|--slider-fill:\s*\d+(\.\d+)?%|width:\s*\d+(\.\d+)?%);?$/;

const WIDTH_ONLY = /^width:/;
/** A style attribute passes STYLE_OK, and a width only on .progress-fill. */
export const styleAllowed = (node) => {
  const s = node.getAttribute('style');
  return STYLE_OK.test(s) && (!WIDTH_ONLY.test(s) || node.classList.contains('progress-fill'));
};

/**
 * The checks every Componenti/* page passes.
 * rows: the registry rows (DESIGN.md first cell) whose classes the stories may use; the containers and
 * type-role rows are always allowed (a story sits a component in a container or in a paragraph).
 * probe: { args, selector } renders with a label that looks like markup and expects it as text.
 * axeRules: axe rule overrides for a story whose DS markup trips a rule; the story keeps the DS markup and the test says why.
 */
export function componentSuite({ title, stories, names, rows, probe, axeRules = {} }) {
  const meta = stories.default;
  const mount = mounter(stories);
  const allowed = new Set([...rows, 'Containers (rules)', 'Type roles'].flatMap((r) => [...registryClasses(r)]));

  describe(`${title}: the DS gates`, () => {
    beforeEach(() => { document.body.replaceChildren(); });

    it(`is titled ${title} and exports its stories`, () => {
      expect(meta.title).toBe(title);
      for (const n of names) expect(stories[n], n).toBeTruthy();
    });

    it('every class in every story exists in components.css and in the component registry row', () => {
      for (const n of names) {
        const { canvas } = mount(n);
        for (const el of canvas.querySelectorAll('[class]')) {
          for (const c of el.classList) {
            expect(cssClasses.has(c), `${n}: .${c} not in components.css`).toBe(true);
            expect(allowed.has(c), `${n}: .${c} not in the registry rows ${rows.join(', ')}`).toBe(true);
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

    it.each(names)('%s has no axe violations', async (name) => {
      mount(name);
      // jsdom has no layout or computed colours: contrast is covered by verify-ds.py check e. A story is a fragment, not a page: no landmark rule
      const r = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false }, ...axeRules } });
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });

    it('uses no literal value: classes and tokens only', () => {
      for (const n of names) {
        const { canvas } = mount(n);
        for (const el of canvas.querySelectorAll('[style]')) expect(styleAllowed(el), `${n}: .${el.className} style="${el.getAttribute('style')}"`).toBe(true);
        const bare = canvas.innerHTML.replace(/ style="[^"]*"/g, '');
        expect(bare, n).not.toMatch(/style=|#[0-9a-f]{3,8}\b|\d(px|rem|ms)\b/i);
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

    if (probe) {
      // every story is probed, the ones with their own render too (a grid, a list, a page): the label that looks like markup is text
      // wherever the story shows the probed part, and it never comes alive. The probe args win over the story's.
      it.each(names)('%s: a label is text, never markup', (name) => {
        const story = stories[name];
        const canvas = document.createElement('div');
        document.body.replaceChildren(canvas);
        const out = (story.render ?? meta.render)({ ...meta.args, ...story.args, ...probe.args }, { canvasElement: canvas });
        if (typeof out === 'string') canvas.innerHTML = out; else canvas.append(out);
        // the injected markup is the one that must not come alive: a story may carry its own pictures (cards, gallery)
        expect(canvas.querySelector('img[src="x"], [onerror]')).toBeNull();
        // probe.fixed: stories whose copy is fixed, no argument reaches the DOM: only the injection check applies
        const hit = canvas.querySelector(probe.selector);
        if (hit && !(probe.fixed ?? []).includes(name)) expect(hit.textContent).toContain(PROBE);
      });
      it('the probe reaches the page: at least the default story shows the probed part', () => {
        const canvas = document.createElement('div');
        document.body.replaceChildren(canvas);
        canvas.append(meta.render({ ...meta.args, ...probe.args }));
        expect(canvas.querySelector(probe.selector).textContent).toContain(PROBE);
      });
    }

    it('verify-ds.py passes', () => {
      const out = execFileSync('python3', ['verify-ds.py'], { cwd: ROOT, encoding: 'utf8' });
      expect(out).toMatch(/([1-9]\d*) of \1 checks pass/);
    });
  });

  return { mount, meta };
}

export const PROBE = '<img src=x onerror=alert(1)>';
