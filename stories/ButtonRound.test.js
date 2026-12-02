// Componenti/Button round: DS markup (DESIGN.md § Button · round) and the shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './ButtonRound.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const { mount } = componentSuite({
  title: 'Componenti/Button round', stories, names: ['Row', 'Float', 'Filled', 'Disabled', 'Focus'],
  rows: ['Button · round (Icon only)', 'Notice bar'],
});

describe('Componenti/Button round', () => {
  it('every round button carries an aria-label and an aria-hidden icon', () => {
    for (const n of ['Row', 'Float', 'Filled', 'Focus']) {
      for (const b of mount(n).canvas.querySelectorAll('.btn-round')) {
        expect(b.getAttribute('aria-label'), n).toBeTruthy();
        expect(b.querySelector('svg').getAttribute('aria-hidden'), n).toBe('true');
      }
    }
  });

  it('Row sets a link and a button in .btn-round-row', () => {
    const row = mount('Row').canvas.querySelector('.btn-round-row');
    expect(row.querySelector('a.btn-round[href]')).not.toBeNull();
    expect(row.querySelector('button.btn-round')).not.toBeNull();
  });

  it('Float is .btn-round.is-float; Filled is the cookie button (.is-filled .notice-reopen)', () => {
    expect(mount('Float').canvas.querySelector('button.btn-round.is-float')).not.toBeNull();
    expect(mount('Filled').canvas.querySelector('button.btn-round.is-filled.notice-reopen')).not.toBeNull();
  });

  it('Focus moves focus to the button', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('.btn-round'));
  });

  it('a label is an attribute value, never markup', () => {
    const canvas = document.createElement('div');
    canvas.append(stories.default.render({ ...stories.default.args, label: PROBE }));
    expect(canvas.querySelector('img')).toBeNull();
    expect(canvas.querySelector('.btn-round').getAttribute('aria-label')).toBe(PROBE);
  });
});
