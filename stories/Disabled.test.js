// Disabled round button, icon button and link: the one treatment of § 12, no new look (DESIGN.md § Accessibility, known issue 4).
import { describe, it, expect, beforeAll } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as round from './ButtonRound.stories.js';
import * as icon from './ButtonIcon.stories.js';
import * as link from './Link.stories.js';
import { mounter, ROOT } from './_component-suite.js';

const css = fs.readFileSync(path.join(ROOT, 'styles/components.css'), 'utf8');
const design = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf8');
// the § 12 block: the selector list that carries --opacity-disabled
const block = css.match(/12 · DISABLED[\s\S]*?\{\s*opacity: var\(--opacity-disabled\)/)?.[0] ?? '';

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
  it('§ 12 names the round button, the icon button and the link beside the button', () => {
    expect(block).toContain('.btn:disabled');
    for (const s of ['.btn-round:disabled', '.btn-round[aria-disabled="true"]', '.btn-icon:disabled', '.btn-icon[aria-disabled="true"]', '.link[aria-disabled="true"]']) expect(block, s).toContain(s);
  });
  it('DESIGN.md says it in the state index, one line each, and in the disabled rule', () => {
    expect(design).toMatch(/\| `\.btn-round` `\.btn-icon` `\.link` \| disabled \|[^\n]*`opacity --opacity-disabled`[^\n]*`cursor: not-allowed`/);
  });
});
