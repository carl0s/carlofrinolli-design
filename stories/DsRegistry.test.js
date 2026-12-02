// PB-14 (owner approval 2026-12-02): the registry, the docs and the stylesheet say the same about the drawer,
// the date picker, the empty state, .is-ink, the disabled controls and the help lines of the checks.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { registryClasses, cssClasses, ROOT } from './_component-suite.js';

const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const design = read('DESIGN.md');
const html = read('skill/HTML.md');
const row = (name) => design.split('\n').find((l) => l.startsWith(`| ${name} |`));
const section = (heading) => design.match(new RegExp(`\\n### ${heading}[^\\n]*\\n([\\s\\S]*?)(?=\\n### )`))?.[1] ?? '';
const htmlSection = (heading) => html.match(new RegExp(`\\n### ${heading}[^\\n]*\\n([\\s\\S]*?)(?=\\n### |$)`))?.[1] ?? '';

describe('the off-system row', () => {
  it('keeps the Stepper and the File upload, and no longer the drawer, the date picker or the empty state', () => {
    const off = design.split('\n').find((l) => /\|\s*off-system\s*\|/.test(l) && l.includes('—'));
    expect(off).toMatch(/^\| Stepper · File upload \|/);
    expect(off).not.toMatch(/Drawer|Date picker|Empty state/);
  });
  it('SKILL.md and MCP.md name the same remaining list', () => {
    expect(read('skill/SKILL.md')).toMatch(/\*\*Not listed\*\* \(stepper, file upload\)/);
    expect(read('MCP.md')).toMatch(/Is there a stepper\?/);
  });
  it('the gap list of DESIGN.md says what is left', () => {
    expect(design).toMatch(/\| Components · stepper, file upload \| off-system \|/);
    expect(design).not.toMatch(/Components · drawer, stepper, date picker/);
  });
});

describe('Drawer', () => {
  it('has its registry row, one class, in components.css, with a section and an HTML example', () => {
    expect(row('Drawer')).toMatch(/^\| Drawer \| `\.drawer` \| specified \| derived/);
    expect([...registryClasses('Drawer')]).toEqual(['drawer']);
    expect(cssClasses.has('drawer')).toBe(true);
    expect(section('Drawer')).toMatch(/<dialog class="modal drawer"/);
    expect(htmlSection('Drawer')).toMatch(/<dialog class="modal drawer"/);
    expect(html).toMatch(/\| Drawer \| derived \| `\.drawer`/);
  });
});

describe('Empty state and Date picker are compositions, with a row, a section and an example, and no class of their own', () => {
  it.each([['Empty state', /<section class="section is-centered">[\s\S]*<h3 class="h3">[\s\S]*<p class="text">[\s\S]*<button class="btn btn-primary"/], ['Date picker', /<input class="input" id="[a-z-]+" type="date"/]])('%s', (name, re) => {
    expect(row(name)).toMatch(new RegExp(`^\\| ${name} \\| — \\| specified \\| derived`));
    expect(section(name)).toMatch(re);
    expect(htmlSection(name)).toMatch(re);
  });
});

describe('.is-ink belongs to .stats-title (the CSS wins)', () => {
  it('the CSS has .stats-title.is-ink and no .lead.is-ink', () => {
    const css = read('styles/components.css');
    expect(css).toMatch(/\.stats-title\.is-ink \{/);
    expect(css).not.toMatch(/\.lead\.is-ink/);
  });
  it('the Type roles row no longer lists .is-ink; the Containers row does, with .stats-title', () => {
    expect(registryClasses('Type roles').has('is-ink')).toBe(false);
    expect(registryClasses('Containers (rules)').has('is-ink')).toBe(true);
    expect(row('Containers (rules)')).toMatch(/`\.stats-title` `\.is-ink`/);
  });
  it('no doc puts .is-ink on .lead; the lede is ink by default and .is-accent is its variant', () => {
    expect(design).not.toMatch(/\.lead\.is-ink|class="lead is-ink"/);
    expect(html).not.toMatch(/\.lead\.is-ink|class="lead is-ink"/);
    expect(design).toMatch(/\.stats-title\.is-ink/);
  });
});

describe('the help lines of checkbox and radio have an example', () => {
  it('skill/HTML.md shows .check-help and .radio-help under the legend', () => {
    const form = htmlSection('Form controls');
    expect(form).toMatch(/<legend class="label">[^<]*<\/legend>\s*<p class="check-help" id="[a-z-]+">/);
    expect(form).toMatch(/<legend class="label">[^<]*<\/legend>\s*<p class="radio-help" id="[a-z-]+">/);
  });
  it('and no style is new: the two classes keep their one rule', () => {
    const css = read('styles/components.css');
    expect(css.match(/\.check-help, \.radio-help \{/g).length).toBe(1);
  });
});
