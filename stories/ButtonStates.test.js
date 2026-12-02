// Button hover and pressed, held still for Storybook only. The DS has no class for them: the rules are the DS's own
// :hover and :active, cloned onto [data-force] by stories/_force.js. Nothing in styles/*.css changes.
import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as stories from './Button.stories.js';
import { forcePseudoStates } from './_force.js';
import { mounter, ROOT } from './_component-suite.js';

const mount = mounter(stories);
const components = fs.readFileSync(path.join(ROOT, 'styles/components.css'), 'utf8');
const forced = () => document.head.querySelector('style[data-force-style]')?.textContent ?? '';
const useSheet = (css) => { const s = document.createElement('style'); s.textContent = css; document.head.append(s); return s; };

beforeEach(() => { document.head.replaceChildren(); document.body.replaceChildren(); });

describe('forcePseudoStates', () => {
  it('clones a :hover rule onto [data-force~="hover"] and an :active rule onto "active"', () => {
    useSheet('.x:hover { color: red; } .x:active { color: blue; } .x { color: green; }');
    forcePseudoStates();
    expect(forced()).toMatch(/\.x\[data-force~="hover"\]\s*\{[^}]*color: red/);
    expect(forced()).toMatch(/\.x\[data-force~="active"\]\s*\{[^}]*color: blue/);
  });

  it('leaves the plain rules and the other selectors of a list out of the clone', () => {
    useSheet('.a, .b:hover { color: red; } .plain { color: green; }');
    forcePseudoStates();
    expect(forced()).toContain('.b[data-force~="hover"]');
    expect(forced()).not.toMatch(/\.plain/);
    expect(forced()).not.toMatch(/\.a[\s,{]/);
  });

  it('keeps a rule inside @media inside the same @media', () => {
    useSheet('@media (min-width: 700px) { .m:hover { color: red; } }');
    forcePseudoStates();
    expect(forced()).toMatch(/@media[^{]*700px[^{]*\{[^]*\.m\[data-force~="hover"\]/);
  });

  it('keeps a rule inside @supports inside the same @supports', () => {
    useSheet('@supports (display: grid) { .s:hover { color: red; } }');
    forcePseudoStates();
    expect(forced()).toMatch(/@supports[^{]*display:\s*grid[^{]*\{[^]*\.s\[data-force~="hover"\]/);
  });

  it('keeps a rule inside @layer inside the same @layer, and one nested in @media inside @supports', () => {
    useSheet('@layer ds { .l:hover { color: red; } } @supports (display: grid) { @media (min-width: 700px) { .n:active { color: blue; } } }');
    forcePseudoStates();
    expect(forced()).toMatch(/@layer\s+ds\s*\{[^]*\.l\[data-force~="hover"\]/);
    expect(forced()).toMatch(/@supports[^{]*\{[^]*@media[^{]*700px[^{]*\{[^]*\.n\[data-force~="active"\]/);
  });

  it('does not split a selector at a comma inside :is()', () => {
    useSheet('.p:is(.a, .b):hover { color: red; }');
    forcePseudoStates();
    expect(forced()).toContain('.p:is(.a, .b)[data-force~="hover"]');
  });

  it('is idempotent: a second call replaces the clone, it does not stack', () => {
    useSheet('.x:hover { color: red; }');
    forcePseudoStates(); forcePseudoStates();
    expect(document.head.querySelectorAll('style[data-force-style]').length).toBe(1);
  });

  it('does not clone its own output and survives a sheet it cannot read', () => {
    useSheet('.x:hover { color: red; }');
    forcePseudoStates();
    forcePseudoStates();
    expect(forced().match(/\.x\[data-force/g).length).toBe(1);
  });

  it('on the DS stylesheet it finds the button hover and active rules', () => {
    useSheet(components);
    forcePseudoStates();
    expect(forced()).toMatch(/\.btn-primary\[data-force~="hover"\]/);
    expect(forced()).toMatch(/\.btn-primary\[data-force~="active"\]/);
    expect(forced()).toMatch(/\.btn-ghost\[data-force~="hover"\]/);
  });
});

describe('Componenti/Button: Hover and Pressed', () => {
  it.each([['Hover', 'hover'], ['Pressed', 'hover active']])('%s shows the three variants held in the %s state', (name, state) => {
    const { canvas } = mount(name);
    const btns = [...canvas.querySelectorAll('.btn')];
    expect(btns.map((b) => [...b.classList].find((c) => /^btn-(primary|filled|ghost)$/.test(c)))).toEqual(['btn-primary', 'btn-filled', 'btn-ghost']);
    for (const b of btns) { expect(b.getAttribute('data-force')).toBe(state); expect(b.tagName).toBe('BUTTON'); expect(b.getAttribute('type')).toBe('button'); }
  });

  it('the play forces the states; the story needs no class and no style of its own', async () => {
    useSheet(components);
    const { story, canvas } = mount('Hover');
    await story.play({ canvasElement: canvas });
    expect(forced()).toMatch(/\[data-force~="hover"\]/);
    expect(canvas.innerHTML).not.toMatch(/style=/);
  });

  it('the DS stylesheet is untouched: no [data-force] in it', () => {
    expect(components).not.toMatch(/data-force/);
  });
});
