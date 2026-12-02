// Componenti/Accordion: DS markup (DESIGN.md § Accordion), the native <details> behaviour, shared DS gates.
import { describe, it, expect } from 'vitest';
import * as stories from './Accordion.stories.js';
import { componentSuite, PROBE } from './_component-suite.js';

const names = ['Closed', 'Open', 'Toggle', 'Focus'];
const { mount } = componentSuite({
  title: 'Componenti/Accordion', stories, names, rows: ['Accordion', 'Card'],
  probe: { args: { question: PROBE }, selector: 'summary' },
});
const rows = (canvas) => [...canvas.querySelectorAll('details.card.card-accordion')];

describe('Componenti/Accordion', () => {
  it('Closed is two <details class="card card-accordion"> rows: a summary with the icon, then the answer', () => {
    const r = rows(mount('Closed').canvas);
    expect(r.length).toBe(2);
    for (const d of r) {
      expect(d.open).toBe(false);
      expect(d.firstElementChild.tagName).toBe('SUMMARY');
      expect(d.querySelector('summary > span.card-accordion-icon').textContent).toBe('+');
      expect(d.querySelector('p.text')).not.toBeNull();
    }
  });

  it('Open shows the first row open and the second shut', () => {
    expect(rows(mount('Open').canvas).map((d) => d.open)).toEqual([true, false]);
  });

  it('rows open independently: opening one does not shut the other (no shared name)', () => {
    const r = rows(mount('Closed').canvas);
    r[0].open = true; r[1].open = true;
    expect(r.map((d) => d.open)).toEqual([true, true]);
    for (const d of r) expect(d.hasAttribute('name')).toBe(false);
  });

  it('Toggle: the play opens the first row through its summary', async () => {
    const { story, canvas } = mount('Toggle');
    await story.play({ canvasElement: canvas });
    expect(rows(canvas).map((d) => d.open)).toEqual([true, false]);
  });

  it('Focus moves focus to the first summary', async () => {
    const { story, canvas } = mount('Focus');
    await story.play({ canvasElement: canvas });
    expect(document.activeElement).toBe(canvas.querySelector('summary'));
  });
});
